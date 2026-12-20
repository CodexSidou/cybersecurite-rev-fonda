"use client";

import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import {
  ArrowRight,
  CalendarDays,
  Check,
  ClipboardList,
  Lightbulb,
  Save,
  Timer,
  Trash2,
} from "lucide-react";
import { feynmanPrompts, routineSteps, studyPlan } from "@/data/studyMethods";
import { useProgress } from "@/lib/progress";
import { formatDate } from "@/lib/utils";
import { Badge, ProgressBar } from "@/components/ui";

function StepButton({
  stepId,
  label,
}: {
  stepId: string;
  label: string;
}) {
  const { studyPlan: done, toggleStudyStep } = useProgress();
  const checked = Boolean(done[stepId]);
  return (
    <button
      type="button"
      aria-pressed={checked}
      aria-label={`${checked ? "Marquer comme non fait" : "Marquer comme fait"} : ${label}`}
      onClick={() => toggleStudyStep(stepId)}
      className={`grid h-6 w-6 shrink-0 place-items-center rounded-lg border transition-colors ${
        checked ? "border-accent bg-accent text-background" : "border-border bg-card text-transparent hover:border-accent"
      }`}
    >
      <Check size={14} strokeWidth={3} aria-hidden="true" />
    </button>
  );
}

export function StudyMethods() {
  const {
    studyPlan: done,
    errorJournal,
    feynmanNotes,
    addErrorJournalEntry,
    removeErrorJournalEntry,
    saveFeynmanNote,
    removeFeynmanNote,
  } = useProgress();

  const [selectedPromptId, setSelectedPromptId] = useState(feynmanPrompts[0].id);
  const [explanation, setExplanation] = useState("");
  const [notion, setNotion] = useState("");
  const [mistake, setMistake] = useState("");
  const [correction, setCorrection] = useState("");

  const selectedPrompt =
    feynmanPrompts.find((prompt) => prompt.id === selectedPromptId) ?? feynmanPrompts[0];
  const existingNote = useMemo(
    () => feynmanNotes.find((note) => note.concept === selectedPrompt.concept),
    [feynmanNotes, selectedPrompt.concept],
  );

  const allSteps = useMemo(() => studyPlan.flatMap((day) => day.tasks), []);
  const completedSteps = allSteps.filter((task) => done[task.id]).length;
  const routineDone = routineSteps.filter((step) => done[step.id]).length;

  const selectPrompt = (id: string) => {
    const prompt = feynmanPrompts.find((item) => item.id === id);
    if (!prompt) return;
    setSelectedPromptId(id);
    const note = feynmanNotes.find((item) => item.concept === prompt.concept);
    setExplanation(note?.explanation ?? "");
  };

  const submitError = (event: FormEvent) => {
    event.preventDefault();
    if (!notion.trim() || !mistake.trim() || !correction.trim()) return;
    addErrorJournalEntry({
      notion: notion.trim(),
      mistake: mistake.trim(),
      correction: correction.trim(),
    });
    setNotion("");
    setMistake("");
    setCorrection("");
  };

  return (
    <div className="space-y-10">
      <div className="panel p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow mb-2">Méthode 1</p>
            <h2 className="text-xl font-bold text-ink sm:text-2xl">Plan de révision sur 7 jours</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              Coche chaque étape terminée. Le plan revient à zéro si tu réinitialises ta progression.
            </p>
          </div>
          <div className="w-full sm:w-64">
            <ProgressBar
              value={(completedSteps / allSteps.length) * 100}
              label={`${completedSteps} / ${allSteps.length} étapes`}
            />
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {studyPlan.map((day, index) => (
            <section key={day.id} className="panel-soft flex flex-col p-4">
              <div className="flex items-center justify-between gap-2">
                <Badge tone={index < 3 ? "accent" : index < 5 ? "blue" : "purple"}>{day.label}</Badge>
                <CalendarDays size={16} className="text-muted" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-sm font-bold text-ink">{day.title}</h3>
              <ul className="mt-3 flex-1 space-y-2.5">
                {day.tasks.map((task) => (
                  <li key={task.id} className="flex items-start gap-2.5">
                    <StepButton stepId={task.id} label={task.label} />
                    <Link
                      href={task.href}
                      className={`text-xs leading-5 hover:text-accent ${done[task.id] ? "text-muted line-through" : "text-ink"}`}
                    >
                      {task.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <div className="panel p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow mb-2">Méthode 2</p>
            <h2 className="text-xl font-bold text-ink sm:text-2xl">Routine courte de 20 minutes</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Une session rapide et régulière vaut mieux qu&apos;une longue révision occasions.
            </p>
          </div>
          <div className="w-full sm:w-64">
            <ProgressBar
              value={(routineDone / routineSteps.length) * 100}
              color="blue"
              label={`${routineDone} / ${routineSteps.length} étapes`}
            />
          </div>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {routineSteps.map((step, index) => (
            <div key={step.id} className="panel-soft flex min-w-0 items-center gap-3 p-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                <Timer size={17} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <StepButton stepId={step.id} label={step.label} />
                <Link
                  href={step.href}
                  className={`mt-1 block truncate text-sm font-semibold hover:text-accent ${done[step.id] ? "text-muted line-through" : "text-ink"}`}
                >
                  {step.label}
                </Link>
              </div>
              <span className="text-xs font-bold text-muted">{index === 0 ? "5'" : index === 1 ? "10'" : "5'"}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="panel p-5 sm:p-7">
          <p className="eyebrow mb-2">Méthode 3</p>
          <h2 className="text-xl font-bold text-ink sm:text-2xl">Méthode Feynman</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Choisis une notion et explique-la avec tes propres mots. Si tu bloques, retourne au cours.
          </p>
          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Notions à expliquer">
            {feynmanPrompts.map((prompt) => (
              <button
                key={prompt.id}
                type="button"
                aria-pressed={selectedPromptId === prompt.id}
                onClick={() => selectPrompt(prompt.id)}
                className={`chip px-3 py-2 ${
                  selectedPromptId === prompt.id ? "border-accent/40 bg-accent/10 text-accent" : "hover:text-ink"
                }`}
              >
                {prompt.concept}
              </button>
            ))}
          </div>
          <div className="mt-4 rounded-xl border border-blue/25 bg-blue/5 p-4 text-sm leading-6 text-muted">
            <Lightbulb size={16} className="mb-1 text-blue" aria-hidden="true" />
            {selectedPrompt.hint}
          </div>
          <label htmlFor="feynman-explanation" className="mt-5 block text-sm font-semibold text-ink">
            Ton explication
          </label>
          <textarea
            id="feynman-explanation"
            className="input mt-2 min-h-32 resize-y"
            placeholder="Explique la notion comme si tu l'enseignais à un camarade…"
            value={explanation}
            onChange={(event) => setExplanation(event.target.value)}
          />
          <button
            type="button"
            className="btn-primary mt-3"
            disabled={!explanation.trim()}
            onClick={() => saveFeynmanNote(selectedPrompt.concept, explanation.trim())}
          >
            <Save size={16} aria-hidden="true" />
            {existingNote ? "Mettre à jour" : "Enregistrer"}
          </button>

          <div className="mt-6 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-muted">
              {feynmanNotes.length} explication{feynmanNotes.length > 1 ? "s" : ""} enregistrée
              {feynmanNotes.length > 1 ? "s" : ""}
            </p>
            {feynmanNotes.slice(0, 8).map((note) => (
              <div key={note.id} className="panel-soft flex items-start gap-3 p-3">
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-accent">{note.concept}</p>
                  <p className="mt-1 line-clamp-3 text-xs leading-5 text-muted">{note.explanation}</p>
                </div>
                <button
                  type="button"
                  className="btn-ghost h-8 w-8 p-0"
                  aria-label={`Modifier l'explication sur ${note.concept}`}
                  onClick={() => {
                    const prompt = feynmanPrompts.find((item) => item.concept === note.concept);
                    if (prompt) selectPrompt(prompt.id);
                  }}
                >
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="btn-ghost h-8 w-8 p-0"
                  aria-label={`Supprimer l'explication sur ${note.concept}`}
                  onClick={() => removeFeynmanNote(note.id)}
                >
                  <Trash2 size={15} aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="panel p-5 sm:p-7">
          <p className="eyebrow mb-2">Méthode 4</p>
          <h2 className="text-xl font-bold text-ink sm:text-2xl">Journal des erreurs</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Note chaque confusion repérée. Relis cette liste avant chaque interro.
          </p>
          <form onSubmit={submitError} className="mt-5 space-y-3">
            <div>
              <label htmlFor="error-notion" className="mb-1 block text-xs font-semibold text-ink">
                Notion concernée
              </label>
              <input
                id="error-notion"
                className="input"
                placeholder="Ex. : SSI vs cybersécurité"
                value={notion}
                onChange={(event) => setNotion(event.target.value)}
              />
            </div>
            <div>
              <label htmlFor="error-mistake" className="mb-1 block text-xs font-semibold text-ink">
                Mon erreur
              </label>
              <input
                id="error-mistake"
                className="input"
                placeholder="Ex. : j'ai inversé les deux définitions"
                value={mistake}
                onChange={(event) => setMistake(event.target.value)}
              />
            </div>
            <div>
              <label htmlFor="error-correction" className="mb-1 block text-xs font-semibold text-ink">
                La bonne réponse
              </label>
              <textarea
                id="error-correction"
                className="input min-h-24 resize-y"
                placeholder="Écris la formulation exacte à retenir…"
                value={correction}
                onChange={(event) => setCorrection(event.target.value)}
              />
            </div>
            <button
              type="submit"
              className="btn-primary w-full"
              disabled={!notion.trim() || !mistake.trim() || !correction.trim()}
            >
              <ClipboardList size={16} aria-hidden="true" /> Ajouter au journal
            </button>
          </form>

          <div className="mt-6 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-muted">
              {errorJournal.length} erreur{errorJournal.length > 1 ? "s" : ""} notée{errorJournal.length > 1 ? "s" : ""}
            </p>
            {errorJournal.slice(0, 10).map((entry) => (
              <article key={entry.id} className="panel-soft p-4">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-bold text-ink">{entry.notion}</p>
                  <button
                    type="button"
                    className="btn-ghost h-8 w-8 shrink-0 p-0"
                    aria-label={`Supprimer l'erreur sur ${entry.notion}`}
                    onClick={() => removeErrorJournalEntry(entry.id)}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </div>
                <p className="mt-1 text-xs leading-5 text-muted">Erreur : {entry.mistake}</p>
                <p className="mt-1 text-xs leading-5 text-accent">À retenir : {entry.correction}</p>
                <time className="mt-2 block text-[11px] text-muted" dateTime={entry.createdAt}>
                  {formatDate(entry.createdAt)}
                </time>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
