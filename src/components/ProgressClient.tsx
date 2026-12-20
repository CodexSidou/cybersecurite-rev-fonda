"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock3,
  GraduationCap,
  Layers,
  RotateCcw,
  Target,
  Trash2,
  XCircle,
} from "lucide-react";
import { chapters } from "@/data/chapters";
import { computeStats, useProgress } from "@/lib/progress";
import { formatDate, formatDuration } from "@/lib/utils";
import { Badge, EmptyState, PageHeader, ProgressBar, StatCard } from "@/components/ui";

export function ProgressClient() {
  const progress = useProgress();
  const stats = computeStats(progress);
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div>
      <PageHeader
        eyebrow="Suivi personnel"
        title="Ma progression"
        description="Toutes ces données restent dans votre navigateur : aucun compte, aucun serveur, aucune perte de confidentialité."
        actions={
          <button type="button" className="btn-secondary" onClick={() => setConfirmReset(true)}>
            <Trash2 size={16} aria-hidden="true" /> Réinitialiser
          </button>
        }
      />

      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Questions répondues" value={stats.answered} icon={<Target size={19} />} tone="blue" />
        <StatCard label="Bonnes réponses" value={stats.correct} hint={`${stats.accuracy}% de réussite`} icon={<CheckCircle2 size={19} />} />
        <StatCard label="Réponses incorrectes" value={stats.incorrect} icon={<XCircle size={19} />} tone="purple" />
        <StatCard label="Fiches maîtrisées" value={`${stats.masteredCards}`} icon={<Layers size={19} />} tone="accent" />
      </div>

      <div className="mb-8 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
        <div className="panel p-6">
          <div className="flex items-center gap-2 text-accent">
            <BarChart3 size={18} aria-hidden="true" />
            <h2 className="font-semibold text-ink">Progression globale</h2>
          </div>
          <p className="mt-5 text-4xl font-bold tabular-nums text-ink">{stats.overall}%</p>
          <p className="mt-2 text-sm leading-6 text-muted">
            Calculée à partir des cours ouverts (25 %), des bonnes réponses aux quiz (40 %), des
            fiches maîtrisées (35 %) et des résultats d&apos;examens (20 % de la note finale).
          </p>
          <div className="mt-6">
            <ProgressBar value={stats.overall} />
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-border pt-5 text-sm">
            <span className="text-muted">Exercices réalisés</span>
            <span className="font-semibold text-ink">{stats.exercises}</span>
          </div>
        </div>

        <div className="panel p-6">
          <h2 className="mb-5 font-semibold text-ink">Progression par chapitre</h2>
          <div className="space-y-6">
            {stats.chapterStats.map((item) => {
              const chapter = chapters.find((value) => value.id === item.chapter);
              return (
                <div key={item.chapter}>
                  <ProgressBar
                    value={item.completion}
                    color={chapter?.accent}
                    label={`Chapitre ${item.chapter} · ${chapter?.shortTitle}`}
                  />
                  <p className="mt-2 text-xs text-muted">
                    {item.correct} bonnes réponses · {item.mastered}/{item.totalCards} fiches maîtrisées
                  </p>
                </div>
              );
            })}
          </div>
          <Link href="/lecons" className="mt-6 inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline">
            Reprendre les cours <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <section className="mb-8">
        <div className="mb-4 flex items-center gap-2">
          <GraduationCap size={18} className="text-purple" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-ink">Scores des examens blancs</h2>
        </div>
        {progress.examResults.length === 0 ? (
          <EmptyState
            title="Aucun examen passé"
            text="Lancez un examen blanc de 30 minutes pour voir apparaître vos scores ici."
          />
        ) : (
          <div className="panel divide-y divide-border">
            {progress.examResults.map((exam) => (
              <div key={exam.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-purple/10 text-sm font-bold text-purple">
                  {exam.score}/{exam.total}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-ink">
                    Examen blanc · {Math.round((exam.score / exam.total) * 100)}% de réussite
                  </p>
                  <p className="flex items-center gap-1.5 text-xs text-muted">
                    <Clock3 size={13} aria-hidden="true" /> {formatDuration(exam.durationSec)} utilisés
                  </p>
                </div>
                <time className="text-xs text-muted" dateTime={exam.date}>{formatDate(exam.date)}</time>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-ink">Historique de révision</h2>
          <Badge>{progress.history.length} événement{progress.history.length > 1 ? "s" : ""}</Badge>
        </div>
        {progress.history.length === 0 ? (
          <EmptyState
            title="Historique vide"
            text="Chaque quiz, fiche maîtrisée, scénario étudié et examen terminé sera daté et conservé ici."
          />
        ) : (
          <div className="panel divide-y divide-border">
            {progress.history.map((event) => (
              <div key={event.id} className="flex flex-wrap items-center gap-3 px-5 py-3.5">
                <span className={`h-2 w-2 shrink-0 rounded-full ${
                  event.type === "examen" ? "bg-purple" : event.type === "quiz" ? "bg-blue" : "bg-accent"
                }`} />
                <p className="min-w-0 flex-1 truncate text-sm text-ink">{event.label}</p>
                <Badge>{event.type}</Badge>
                <time className="shrink-0 text-xs text-muted" dateTime={event.date}>{formatDate(event.date)}</time>
              </div>
            ))}
          </div>
        )}
      </section>

      {confirmReset ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/75 p-4">
          <div className="panel w-full max-w-md p-6">
            <Trash2 size={26} className="text-red-600 dark:text-red-300" aria-hidden="true" />
            <h2 className="mt-4 text-lg font-semibold text-ink">Effacer toute la progression ?</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Les réponses, fiches maîtrisées, scores d&apos;examens, scénarios et checklist seront supprimés de ce navigateur. Cette action est irréversible.
            </p>
            <div className="mt-6 flex flex-wrap justify-end gap-2">
              <button type="button" className="btn-secondary" onClick={() => setConfirmReset(false)}>
                Annuler
              </button>
              <button
                type="button"
                className="btn bg-red-500/90 text-white hover:bg-red-500"
                onClick={() => {
                  progress.resetProgress();
                  setConfirmReset(false);
                }}
              >
                Oui, tout effacer
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/quiz" className="btn-primary">
          <RotateCcw size={16} aria-hidden="true" /> Continuer à s&apos;entraîner
        </Link>
        <Link href="/fiches" className="btn-secondary">
          Revoir les fiches <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
