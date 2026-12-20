"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  CircleHelp,
  RotateCcw,
  Shuffle,
  Trophy,
  X,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { chapters } from "@/data/chapters";
import { questions } from "@/data/questions";
import type { ChapterId, Difficulty, QuizQuestion } from "@/data/types";
import { useProgress } from "@/lib/progress";
import { sample, shuffle } from "@/lib/utils";
import { Badge, EmptyState, PageHeader, ProgressBar } from "@/components/ui";

interface ActiveQuestion {
  question: QuizQuestion;
  options: string[];
  correctIndex: number;
}

interface AnswerRecordLocal {
  chosen: number;
  correct: boolean;
}

type ChapterFilter = "all" | ChapterId;
type DifficultyFilter = "all" | Difficulty;

const difficulties: { id: DifficultyFilter; label: string }[] = [
  { id: "all", label: "Tous les niveaux" },
  { id: "facile", label: "Facile" },
  { id: "moyen", label: "Moyen" },
  { id: "difficile", label: "Difficile" },
];

const difficultyTone: Record<Difficulty, "accent" | "blue" | "purple"> = {
  facile: "accent",
  moyen: "blue",
  difficile: "purple",
};

function prepare(question: QuizQuestion): ActiveQuestion {
  const entries = shuffle(
    question.options.map((text, index) => ({ text, correct: index === question.correctIndex })),
  );
  return {
    question,
    options: entries.map((entry) => entry.text),
    correctIndex: entries.findIndex((entry) => entry.correct),
  };
}

export function QuizClient() {
  const searchParams = useSearchParams();
  const initialChapter = Number(searchParams.get("chapitre"));
  const [chapterFilter, setChapterFilter] = useState<ChapterFilter>(
    initialChapter === 1 || initialChapter === 2 || initialChapter === 3 ? initialChapter : "all",
  );
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>("all");
  const [count, setCount] = useState<number>(10);
  const [session, setSession] = useState<ActiveQuestion[]>([]);
  const [current, setCurrent] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, AnswerRecordLocal>>({});
  const [finished, setFinished] = useState(false);
  const { recordAnswer } = useProgress();

  const available = useMemo(
    () =>
      questions.filter(
        (question) =>
          (chapterFilter === "all" || question.chapter === chapterFilter) &&
          (difficultyFilter === "all" || question.difficulty === difficultyFilter),
      ),
    [chapterFilter, difficultyFilter],
  );

  useEffect(() => {
    setCount((previous) => Math.min(previous, available.length || 1));
  }, [available.length]);

  const startQuiz = () => {
    const selected = sample(available, count);
    if (selected.length === 0) return;
    setSession(selected.map(prepare));
    setCurrent(0);
    setChosen(null);
    setAnswers({});
    setFinished(false);
  };

  const selectOption = (index: number) => {
    if (chosen !== null) return;
    const active = session[current];
    if (!active) return;
    const correct = index === active.correctIndex;
    setChosen(index);
    setAnswers((previous) => ({
      ...previous,
      [active.question.id]: { chosen: index, correct },
    }));
    recordAnswer({
      questionId: active.question.id,
      chapter: active.question.chapter,
      correct,
    });
  };

  const nextQuestion = () => {
    if (current + 1 >= session.length) {
      setFinished(true);
      return;
    }
    setCurrent((value) => value + 1);
    setChosen(null);
  };

  const restart = () => {
    setSession([]);
    setFinished(false);
    setChosen(null);
    setAnswers({});
    setCurrent(0);
  };

  const answeredCount = Object.keys(answers).length;
  const correctCount = Object.values(answers).filter((answer) => answer.correct).length;
  const percent = answeredCount ? Math.round((correctCount / answeredCount) * 100) : 0;

  const chapterResults = useMemo(() => {
    return chapters
      .map((chapter) => {
        const ids = session.map((item) => item.question.id).filter((id) =>
          questions.find((q) => q.id === id)?.chapter === chapter.id,
        );
        const correct = ids.filter((id) => answers[id]?.correct).length;
        return { chapter, total: ids.length, correct, rate: ids.length ? correct / ids.length : 0 };
      })
      .filter((item) => item.total > 0)
      .sort((a, b) => b.rate - a.rate);
  }, [session, answers]);

  if (finished) {
    const best = chapterResults[0];
    const weakest = chapterResults[chapterResults.length - 1];
    return (
      <div>
        <PageHeader
          eyebrow="Résultats du quiz"
          title="Bien joué, voici votre bilan !"
          description="Reprenez les explications pour transformer chaque erreur en connaissance acquise."
          actions={
            <button type="button" className="btn-primary" onClick={startQuiz}>
              <RotateCcw size={16} aria-hidden="true" /> Rejouer
            </button>
          }
        />
        <div className="panel mb-6 overflow-hidden">
          <div className="border-b border-border bg-card-2/40 p-8 text-center">
            <Trophy size={38} className="mx-auto text-accent" aria-hidden="true" />
            <p className="mt-4 text-5xl font-bold tabular-nums text-ink">{percent}%</p>
            <p className="mt-2 text-sm text-muted">Score de réussite sur {answeredCount} questions</p>
          </div>
          <div className="grid gap-px bg-border sm:grid-cols-4">
            {[
              { label: "Questions", value: answeredCount },
              { label: "Bonnes réponses", value: correctCount },
              { label: "Erreurs", value: answeredCount - correctCount },
              { label: "Score / 20", value: ((correctCount / Math.max(answeredCount, 1)) * 20).toFixed(1) },
            ].map((item) => (
              <div key={item.label} className="bg-card p-5 text-center">
                <p className="text-xs uppercase tracking-wider text-muted">{item.label}</p>
                <p className="mt-2 text-2xl font-bold tabular-nums text-ink">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-6 grid gap-4 md:grid-cols-2">
          <div className="panel p-6">
            <div className="flex items-center gap-2 text-accent">
              <CheckCircle2 size={18} aria-hidden="true" />
              <h2 className="font-semibold text-ink">Chapitre le plus réussi</h2>
            </div>
            <p className="mt-3 text-lg font-semibold text-ink">
              {best ? best.chapter.title : "—"}
            </p>
            <p className="mt-1 text-sm text-muted">
              {best ? `${best.correct}/${best.total} bonnes réponses` : "Aucune donnée"}
            </p>
          </div>
          <div className="panel p-6">
            <div className="flex items-center gap-2 text-purple">
              <BarChart3 size={18} aria-hidden="true" />
              <h2 className="font-semibold text-ink">À réviser en priorité</h2>
            </div>
            <p className="mt-3 text-lg font-semibold text-ink">
              {weakest ? weakest.chapter.title : "—"}
            </p>
            <p className="mt-1 text-sm text-muted">
              {weakest ? `${weakest.correct}/${weakest.total} bonnes réponses` : "Aucune donnée"}
            </p>
          </div>
        </div>

        <div className="panel mb-6 p-6">
          <h2 className="mb-4 font-semibold text-ink">Résultats par chapitre</h2>
          <div className="space-y-4">
            {chapterResults.map((item) => (
              <div key={item.chapter.id}>
                <ProgressBar
                  value={item.rate * 100}
                  color={item.chapter.accent}
                  label={`Chapitre ${item.chapter.number} · ${item.chapter.shortTitle} (${item.correct}/${item.total})`}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-ink">Correction détaillée</h2>
          {session.map((active, index) => {
            const answer = answers[active.question.id];
            if (!answer) return null;
            const correctText = active.options[active.correctIndex];
            return (
              <article
                key={active.question.id}
                className={`panel p-5 ${answer.correct ? "border-l-4 border-l-accent" : "border-l-4 border-l-red-400"}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <p className="flex-1 font-semibold text-ink">
                    <span className="mr-2 text-muted">#{index + 1}</span>
                    {active.question.question}
                  </p>
                  <span className={`shrink-0 ${answer.correct ? "text-accent" : "text-red-600 dark:text-red-300"}`}>
                    {answer.correct ? <CheckCircle2 size={20} aria-hidden="true" /> : <XCircle size={20} aria-hidden="true" />}
                  </span>
                </div>
                <p className="mt-3 text-sm text-muted">
                  <span className="font-medium text-ink">Bonne réponse :</span> {correctText}
                </p>
                {!answer.correct ? (
                  <p className="mt-1 text-sm text-muted">
                    <span className="font-medium text-ink">Votre réponse :</span>{" "}
                    {active.options[answer.chosen]}
                  </p>
                ) : null}
                <p className="mt-3 rounded-lg bg-background/50 p-3 text-sm leading-6 text-muted">
                  {active.question.explanation}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" className="btn-primary" onClick={startQuiz}>
            <Shuffle size={16} aria-hidden="true" /> Nouveau quiz aléatoire
          </button>
          <Link href="/fiches" className="btn-secondary">
            Réviser avec les fiches <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <button type="button" className="btn-ghost" onClick={restart}>
            Revenir au paramétrage
          </button>
        </div>
      </div>
    );
  }

  if (session.length === 0) {
    return (
      <div>
        <PageHeader
          eyebrow="Entraînement"
          title="Quiz interactif"
          description="Choisissez vos réglages : les questions et l'ordre des réponses sont mélangés à chaque partie. La correction est affichée immédiatement."
        />
        <div className="panel max-w-3xl p-6 sm:p-8">
          <div className="mb-7">
            <p className="eyebrow mb-3">1 · Chapitre</p>
            <div className="flex flex-wrap gap-2">
              {(["all", 1, 2, 3] as ChapterFilter[]).map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={chapterFilter === value}
                  onClick={() => setChapterFilter(value)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    chapterFilter === value
                      ? "bg-accent/15 text-accent ring-1 ring-accent/30"
                      : "bg-card-2 text-muted hover:text-ink"
                  }`}
                >
                  {value === "all" ? "Tous les chapitres" : `Chapitre ${value}`}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-7">
            <p className="eyebrow mb-3">2 · Difficulté</p>
            <div className="flex flex-wrap gap-2">
              {difficulties.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={difficultyFilter === item.id}
                  onClick={() => setDifficultyFilter(item.id)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    difficultyFilter === item.id
                      ? "bg-blue/15 text-blue ring-1 ring-blue/30"
                      : "bg-card-2 text-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <p className="eyebrow mb-3">3 · Nombre de questions</p>
            <div className="flex flex-wrap gap-2">
              {[5, 10, 20, available.length].filter((value, index, array) => array.indexOf(value) === index).map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={count === value}
                  onClick={() => setCount(value)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    count === value
                      ? "bg-purple/15 text-purple ring-1 ring-purple/30"
                      : "bg-card-2 text-muted hover:text-ink"
                  }`}
                >
                  {value === available.length ? `Toutes (${value})` : value}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <p className="text-sm text-muted">
              <span className="font-semibold text-ink">{available.length}</span> questions disponibles
              avec ces filtres.
            </p>
            <button type="button" className="btn-primary" onClick={startQuiz} disabled={available.length === 0}>
              <CircleHelp size={17} aria-hidden="true" /> Démarrer le quiz
            </button>
          </div>
        </div>
        {available.length === 0 ? (
          <p className="mt-4 text-sm text-purple">Aucune question ne correspond à cette combinaison de filtres.</p>
        ) : null}
      </div>
    );
  }

  const active = session[current];
  const answer = chosen !== null ? answers[active.question.id] : undefined;

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="eyebrow">Question {current + 1} sur {session.length}</p>
          <h1 className="mt-1 text-2xl font-bold text-ink">Quiz interactif</h1>
        </div>
        <div className="flex gap-2">
          <Badge tone="success">{correctCount} bonnes réponses</Badge>
          <Badge tone="danger">{answeredCount - correctCount} erreurs</Badge>
        </div>
      </div>
      <div className="mb-6">
        <ProgressBar value={((current + (chosen !== null ? 1 : 0)) / session.length) * 100} />
      </div>

      <article className="panel p-6 sm:p-8">
        <div className="mb-5 flex flex-wrap gap-2">
          <Badge tone={active.question.chapter === 1 ? "accent" : active.question.chapter === 2 ? "blue" : "purple"}>
            Chapitre {active.question.chapter}
          </Badge>
          <Badge tone={difficultyTone[active.question.difficulty]}>
            {active.question.difficulty}
          </Badge>
        </div>
        <h2 className="text-xl font-semibold leading-relaxed text-ink sm:text-2xl">
          {active.question.question}
        </h2>

        <div className="mt-7 space-y-3" role="group" aria-label="Réponses possibles">
          {active.options.map((option, index) => {
            const isCorrect = index === active.correctIndex;
            const isChosen = chosen === index;
            let style = "border-border bg-card-2 hover:border-accent/50 hover:text-ink";
            if (chosen !== null) {
              if (isCorrect) style = "border-accent/60 bg-accent/10 text-ink";
              else if (isChosen) style = "border-red-400/60 bg-red-400/10 text-ink";
              else style = "border-border bg-card-2/50 text-muted";
            }
            return (
              <button
                key={option}
                type="button"
                disabled={chosen !== null}
                aria-pressed={isChosen}
                onClick={() => selectOption(index)}
                className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition-colors ${style}`}
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-border text-xs font-bold">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="flex-1">{option}</span>
                {chosen !== null && isCorrect ? <Check size={17} className="text-accent" aria-hidden="true" /> : null}
                {chosen !== null && isChosen && !isCorrect ? <X size={17} className="text-red-600 dark:text-red-300" aria-hidden="true" /> : null}
              </button>
            );
          })}
        </div>

        {answer ? (
          <div className={`mt-6 rounded-xl border p-5 ${answer.correct ? "border-accent/30 bg-accent/5" : "border-red-400/30 bg-red-400/5"}`}>
            <p className={`font-semibold ${answer.correct ? "text-accent" : "text-red-600 dark:text-red-300"}`}>
              {answer.correct ? "Bonne réponse !" : "Réponse incorrecte."}
            </p>
            <p className="mt-2 text-sm leading-7 text-muted">{active.question.explanation}</p>
            <button type="button" className="btn-primary mt-4" onClick={nextQuestion}>
              {current + 1 >= session.length ? "Voir mes résultats" : "Question suivante"}
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </article>

      <div className="mt-5 flex flex-wrap justify-between gap-3">
        <button type="button" className="btn-ghost" onClick={restart}>
          <RotateCcw size={15} aria-hidden="true" /> Abandonner la partie
        </button>
        <p className="text-xs text-muted">Correction immédiate avec explication.</p>
      </div>
    </div>
  );
}
