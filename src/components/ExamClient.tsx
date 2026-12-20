"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Clock3,
  FileCheck2,
  Flag,
  GraduationCap,
  RotateCcw,
  ShieldCheck,
  Trophy,
  XCircle,
} from "lucide-react";
import { chapters } from "@/data/chapters";
import { questions } from "@/data/questions";
import type { QuizQuestion } from "@/data/types";
import { useProgress } from "@/lib/progress";
import { formatDuration, sample } from "@/lib/utils";
import { Badge, PageHeader, ProgressBar } from "@/components/ui";

const EXAM_SECONDS = 30 * 60;
const EXAM_SIZE = 20;

const levels = ["facile", "moyen", "difficile"] as const;

function optionTone(question: QuizQuestion, index: number, chosen: number | undefined) {
  if (index === question.correctIndex) return "border-accent/50 bg-accent/10 text-ink";
  if (chosen === index) return "border-red-400/50 bg-red-400/10 text-ink";
  return "border-border bg-card-2/40 text-muted";
}

export function ExamClient() {
  const { addExamResult, recordAnswers } = useProgress();
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [session, setSession] = useState<QuizQuestion[]>([]);
  const [chosen, setChosen] = useState<Record<string, number>>({});
  const [marked, setMarked] = useState<string[]>([]);
  const [current, setCurrent] = useState(0);
  const [remaining, setRemaining] = useState(EXAM_SECONDS);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const savedResult = useRef(false);

  const startExam = () => {
    // Une répartition équilibrée : chaque couple chapitre / niveau est servi avant les répétitions.
    const combinations = [1, 2, 3].flatMap((chapter) =>
      levels.map((level) => ({ chapter, level })),
    );
    const selected: QuizQuestion[] = [];
    for (let i = 0; i < EXAM_SIZE * 6 && selected.length < EXAM_SIZE; i += 1) {
      const combination = combinations[i % combinations.length];
      const pool = questions.filter(
        (question) =>
          question.chapter === combination.chapter &&
          question.difficulty === combination.level &&
          !selected.some((item) => item.id === question.id),
      );
      const next = sample(pool, 1)[0];
      if (next) selected.push(next);
    }
    if (selected.length < EXAM_SIZE) {
      for (const question of sample(questions.filter((q) => !selected.some((item) => item.id === q.id)), EXAM_SIZE - selected.length)) {
        selected.push(question);
      }
    }
    setSession(sample(selected, selected.length));
    setChosen({});
    setMarked([]);
    setCurrent(0);
    setRemaining(EXAM_SECONDS);
    setConfirmSubmit(false);
    savedResult.current = false;
    setStarted(true);
    setFinished(false);
  };

  const finishExam = useCallback(() => {
    if (finished || session.length === 0) return;
    setFinished(true);
    setConfirmSubmit(false);
    if (savedResult.current) return;
    savedResult.current = true;
    const score = session.filter((question) => chosen[question.id] === question.correctIndex).length;
    addExamResult({
      score,
      total: session.length,
      durationSec: EXAM_SECONDS - remaining,
    });
    recordAnswers(
      session.map((question) => ({
        questionId: question.id,
        chapter: question.chapter,
        correct: chosen[question.id] === question.correctIndex,
      })),
    );
  }, [finished, session, chosen, remaining, addExamResult, recordAnswers]);

  useEffect(() => {
    if (!started || finished) return;
    const timer = window.setInterval(() => setRemaining((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [started, finished]);

  useEffect(() => {
    if (started && !finished && remaining === 0) finishExam();
  }, [remaining, started, finished, finishExam]);

  const score = useMemo(
    () => session.filter((question) => chosen[question.id] === question.correctIndex).length,
    [session, chosen],
  );

  const chapterBreakdown = useMemo(
    () =>
      chapters
        .map((chapter) => {
          const items = session.filter((question) => question.chapter === chapter.id);
          const correct = items.filter((question) => chosen[question.id] === question.correctIndex).length;
          return { chapter, total: items.length, correct };
        })
        .filter((item) => item.total > 0),
    [session, chosen],
  );

  if (!started) {
    return (
      <div>
        <PageHeader
          eyebrow="Conditions d'examen"
          title="Examen blanc — 30 minutes"
          description="Un entraînement sérieux, sans correction avant la fin : 20 questions tirées au sort dans les trois chapitres."
        />
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="panel p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-purple/10 text-purple ring-1 ring-purple/25">
                <GraduationCap size={24} aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-xl font-semibold text-ink">Simulation d&apos;interrogation</h2>
                <p className="text-sm text-muted">À réaliser dans un environnement calme.</p>
              </div>
            </div>
            <ul className="mt-7 space-y-4">
              {[
                { icon: FileCheck2, text: "20 questions choisies aléatoirement dans les trois chapitres." },
                { icon: Clock3, text: "30 minutes chronométrées ; soumission automatique à la fin du temps." },
                { icon: ShieldCheck, text: "Aucune correction ni score affiché avant la soumission." },
                { icon: Flag, text: "Vous pouvez marquer une question et revenir dessus plus tard." },
                { icon: Trophy, text: "Résultat noté sur 20 avec correction détaillée et historique conservé localement." },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.text} className="flex gap-3 text-sm leading-6 text-muted">
                    <Icon size={18} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                    {item.text}
                  </li>
                );
              })}
            </ul>
            <button type="button" className="btn-primary mt-8 w-full sm:w-auto" onClick={startExam}>
              <Clock3 size={17} aria-hidden="true" /> Démarrer l&apos;examen (30:00)
            </button>
          </div>
          <div className="panel-soft p-6">
            <p className="eyebrow">Répartition</p>
            <h3 className="mt-2 text-lg font-semibold text-ink">Un examen équilibré</h3>
            <div className="mt-5 space-y-4">
              {chapters.map((chapter) => (
                <div key={chapter.id}>
                  <ProgressBar
                    value={100 / 3}
                    color={chapter.accent}
                    label={`Chapitre ${chapter.number} · environ ${Math.round(20 / 3)} questions`}
                  />
                </div>
              ))}
            </div>
            <p className="mt-6 text-xs leading-6 text-muted">
              Les niveaux facile, moyen et difficile sont représentés. L&apos;ordre des questions varie à chaque tentative.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (finished) {
    const percent = Math.round((score / session.length) * 100);
    return (
      <div>
        <PageHeader
          eyebrow="Résultat de l'examen blanc"
          title="Examen terminé"
          description="Analysez vos réponses, identifiez les chapitres à renforcer et retentez l'examen quand vous le souhaitez."
          actions={
            <button type="button" className="btn-primary" onClick={startExam}>
              <RotateCcw size={16} aria-hidden="true" /> Nouvel examen
            </button>
          }
        />
        <div className="panel mb-6 overflow-hidden">
          <div className="border-b border-border bg-card-2/40 p-8 text-center">
            <Trophy size={40} className="mx-auto text-purple" aria-hidden="true" />
            <p className="mt-4 text-5xl font-bold tabular-nums text-ink">
              {score}<span className="text-2xl text-muted">/{session.length}</span>
            </p>
            <p className="mt-2 text-sm text-muted">
              {score >= 14 ? "Excellent travail — vous êtes prêt pour l'interro !" : score >= 10 ? "Bonne base : consolidez les chapitres faibles." : "Continuez à réviser, chaque tentative vous fait progresser."}
            </p>
          </div>
          <div className="grid gap-px bg-border sm:grid-cols-4">
            {[
              { label: "Réussite", value: `${percent}%` },
              { label: "Bonnes réponses", value: score },
              { label: "Erreurs", value: session.length - score },
              { label: "Temps utilisé", value: formatDuration(EXAM_SECONDS - remaining) },
            ].map((item) => (
              <div key={item.label} className="bg-card p-5 text-center">
                <p className="text-xs uppercase tracking-wider text-muted">{item.label}</p>
                <p className="mt-2 text-2xl font-bold tabular-nums text-ink">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="panel mb-6 p-6">
          <h2 className="mb-5 font-semibold text-ink">Détail par chapitre</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {chapterBreakdown.map((item) => (
              <div key={item.chapter.id} className="panel-soft p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Chapitre {item.chapter.number}
                </p>
                <p className="mt-2 text-2xl font-bold tabular-nums text-ink">
                  {item.correct}<span className="text-base text-muted">/{item.total}</span>
                </p>
                <div className="mt-3">
                  <ProgressBar value={(item.correct / item.total) * 100} color={item.chapter.accent} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-ink">Correction détaillée</h2>
          {session.map((question, index) => {
            const chosenIndex = chosen[question.id];
            const isCorrect = chosenIndex === question.correctIndex;
            const wasMarked = marked.includes(question.id);
            return (
              <article
                key={question.id}
                className={`panel p-5 ${isCorrect ? "border-l-4 border-l-accent" : "border-l-4 border-l-red-400"}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <p className="flex-1 font-semibold text-ink">
                    <span className="mr-2 text-muted">#{index + 1}</span>
                    {question.question}
                  </p>
                  <div className="flex items-center gap-2">
                    {wasMarked ? <BookmarkCheck size={17} className="text-purple" aria-label="Question marquée" /> : null}
                    {isCorrect ? (
                      <CheckCircle2 size={20} className="text-accent" aria-label="Bonne réponse" />
                    ) : (
                      <XCircle size={20} className="text-red-600 dark:text-red-300" aria-label="Mauvaise réponse" />
                    )}
                  </div>
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {question.options.map((option, optionIndex) => (
                    <div
                      key={option}
                      className={`rounded-lg border px-3 py-2 text-sm ${optionTone(question, optionIndex, chosenIndex)}`}
                    >
                      <span className="mr-2 font-semibold">{String.fromCharCode(65 + optionIndex)}.</span>
                      {option}
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-sm leading-6 text-muted">{question.explanation}</p>
                {chosenIndex === undefined ? (
                  <p className="mt-2 text-xs text-purple">Question non traitée avant la fin du temps.</p>
                ) : null}
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/quiz" className="btn-secondary">
            S&apos;entraîner avec le quiz
          </Link>
          <Link href="/lecons" className="btn-secondary">
            Relire les cours
          </Link>
        </div>
      </div>
    );
  }

  const question = session[current];
  const isMarked = marked.includes(question.id);
  const answeredCount = Object.keys(chosen).length;

  return (
    <div>
      <div className="sticky top-0 z-20 -mx-4 mb-6 border-b border-border bg-background/95 px-4 py-3 backdrop-blur sm:-mx-8 sm:px-8">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-purple/10 text-purple">
              <GraduationCap size={18} aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">Examen blanc en cours</p>
              <p className="text-xs text-muted">{answeredCount}/{session.length} questions traitées</p>
            </div>
          </div>
          <div className={`flex items-center gap-2 rounded-xl border px-4 py-2 font-mono text-lg tabular-nums ${remaining < 300 ? "border-red-400/40 bg-red-400/10 text-red-600 dark:text-red-300" : "border-border bg-card-2 text-ink"}`}>
            <Clock3 size={17} aria-hidden="true" /> {formatDuration(remaining)}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl">
        <div className="panel mb-6 p-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">Navigation entre les questions</p>
          <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
            {session.map((item, index) => {
              const answered = chosen[item.id] !== undefined;
              const flagged = marked.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrent(index)}
                  aria-label={`Question ${index + 1}${answered ? ", répondue" : ""}${flagged ? ", marquée" : ""}${index === current ? ", actuelle" : ""}`}
                  aria-current={index === current ? "step" : undefined}
                  className={`relative aspect-square rounded-lg border text-xs font-semibold transition-colors ${
                    index === current
                      ? "border-accent bg-accent/15 text-accent"
                      : answered
                        ? "border-accent/30 bg-accent/5 text-ink"
                        : "border-border bg-card-2 text-muted hover:text-ink"
                  }`}
                >
                  {index + 1}
                  {flagged ? <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-purple" /> : null}
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-4 text-[11px] text-muted">
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-accent/40" /> Répondue</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-purple" /> À revoir</span>
            <span className="flex items-center gap-1.5"><Flag size={12} className="text-purple" aria-hidden="true" /> Marquez une question pour y revenir.</span>
          </div>
        </div>

        <article className="panel p-6 sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              <Badge tone="purple">Question {current + 1} / {session.length}</Badge>
              <Badge tone={levels.indexOf(question.difficulty) === 0 ? "accent" : levels.indexOf(question.difficulty) === 1 ? "blue" : "purple"}>
                {question.difficulty}
              </Badge>
            </div>
            <button
              type="button"
              className={`btn-secondary text-xs ${isMarked ? "border-purple/50 text-purple" : ""}`}
              aria-pressed={isMarked}
              onClick={() =>
                setMarked((previous) =>
                  previous.includes(question.id)
                    ? previous.filter((id) => id !== question.id)
                    : [...previous, question.id],
                )
              }
            >
              {isMarked ? <BookmarkCheck size={15} aria-hidden="true" /> : <Bookmark size={15} aria-hidden="true" />}
              {isMarked ? "Marquée pour revoir" : "Marquer pour revoir"}
            </button>
          </div>

          <h1 className="text-xl font-semibold leading-relaxed text-ink sm:text-2xl">{question.question}</h1>
          <p className="mt-2 text-sm text-muted">
            Chapitre {question.chapter} · Une seule réponse est correcte.
          </p>

          <div className="mt-7 space-y-3" role="radiogroup" aria-label={`Réponses à la question ${current + 1}`}>
            {question.options.map((option, index) => {
              const selected = chosen[question.id] === index;
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setChosen((previous) => ({ ...previous, [question.id]: index }))}
                  className={`flex w-full items-center gap-3 rounded-xl border px-4 py-4 text-left text-sm transition-colors ${
                    selected
                      ? "border-accent/60 bg-accent/10 text-ink"
                      : "border-border bg-card-2 hover:border-accent/30 hover:text-ink"
                  }`}
                >
                  <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border text-xs font-bold ${selected ? "border-accent text-accent" : "border-border text-muted"}`}>
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="flex-1">{option}</span>
                  {selected ? <CheckCircle2 size={17} className="text-accent" aria-hidden="true" /> : null}
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
            <button type="button" className="btn-secondary" disabled={current === 0} onClick={() => setCurrent((value) => value - 1)}>
              <ArrowLeft size={16} aria-hidden="true" /> Précédent
            </button>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setConfirmSubmit(true)}
              >
                <AlertTriangle size={16} aria-hidden="true" /> Terminer l&apos;examen
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={() => setCurrent((value) => Math.min(session.length - 1, value + 1))}
                disabled={current === session.length - 1}
              >
                Suivant <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>

        <p className="mt-5 text-center text-xs text-muted">
          Les réponses ne sont pas corrigées pendant l&apos;examen. Le résultat apparaîtra après soumission.
        </p>
      </div>

      {confirmSubmit ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/75 p-4">
          <div className="panel w-full max-w-md p-6">
            <AlertTriangle size={26} className="text-purple" aria-hidden="true" />
            <h2 className="mt-4 text-lg font-semibold text-ink">Soumettre l&apos;examen ?</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Vous avez traité {answeredCount} question{answeredCount > 1 ? "s" : ""} sur {session.length}.
              Après soumission, vous ne pourrez plus modifier vos réponses.
            </p>
            <div className="mt-6 flex flex-wrap justify-end gap-2">
              <button type="button" className="btn-secondary" onClick={() => setConfirmSubmit(false)}>
                Continuer l&apos;examen
              </button>
              <button type="button" className="btn-primary" onClick={finishExam}>
                Soumettre et voir le résultat
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
