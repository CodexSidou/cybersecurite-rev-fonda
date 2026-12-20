"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  CircleHelp,
  Clock3,
  GraduationCap,
  Layers,
  ListChecks,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { chapters } from "@/data/chapters";
import { flashcards } from "@/data/flashcards";
import { questions } from "@/data/questions";
import { computeStats, useProgress } from "@/lib/progress";
import { formatDate } from "@/lib/utils";
import { EmptyState, ProgressBar, StatCard } from "@/components/ui";

const accentClasses = {
  accent: { text: "text-accent", ring: "ring-accent/20", bg: "bg-accent/10", bar: "accent" as const },
  blue: { text: "text-blue", ring: "ring-blue/20", bg: "bg-blue/10", bar: "blue" as const },
  purple: { text: "text-purple", ring: "ring-purple/20", bg: "bg-purple/10", bar: "purple" as const },
};

export default function DashboardPage() {
  const progress = useProgress();
  const stats = computeStats(progress);

  return (
    <div className="space-y-12">
      <section className="hero-grad relative overflow-hidden rounded-[28px] px-6 py-10 text-white shadow-panel sm:px-10 sm:py-14">
        <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 right-1/3 h-72 w-72 rounded-full bg-sky-200/20 blur-3xl" />
        <div className="relative max-w-3xl animate-fade-up">
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur">
              <ShieldCheck size={14} aria-hidden="true" /> INSIM CYBER STUDY
            </span>
            <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold backdrop-blur">
              Session de révision
            </span>
          </div>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Comprendre. Mémoriser. <span className="text-sky-200">Réussir l&apos;interro.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/90">
            Ton espace personnel pour maîtriser les fondamentaux de la cybersécurité.
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70">
            Trois chapitres, des fiches à retourner, des quiz corrigés, des scénarios concrets et un
            examen blanc chronométré — tout ce qu&apos;il faut pour réviser efficacement, à ton rythme.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/lecons"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#1D4ED8] shadow-lg transition hover:bg-white/90"
            >
              Commencer la révision <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link
              href="/quiz"
              className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-4 py-2.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
            >
              <CircleHelp size={17} aria-hidden="true" /> Lancer un quiz
            </Link>
            <Link
              href="/examen"
              className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-4 py-2.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
            >
              <Clock3 size={17} aria-hidden="true" /> Examen blanc 30 min
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="stats-title">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="eyebrow">Vue d&apos;ensemble</p>
            <h2 id="stats-title" className="mt-1 text-xl font-semibold text-ink">
              Ton tableau de bord
            </h2>
          </div>
          <span className="hidden text-xs text-muted sm:block">Mise à jour automatique</span>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
          <StatCard label="Chapitres" value={chapters.length} hint="Programme complet" icon={<BookOpen size={19} />} tone="blue" />
          <StatCard label="Fiches de révision" value={flashcards.length} hint="À retourner et mémoriser" icon={<Layers size={19} />} />
          <StatCard label="Questions de quiz" value={questions.length} hint="3 niveaux de difficulté" icon={<ListChecks size={19} />} tone="purple" />
          <StatCard label="Exercices réalisés" value={stats.exercises} hint="Quiz, examens, scénarios" icon={<Target size={19} />} />
          <StatCard label="Bonnes réponses" value={stats.correct} hint={`${stats.accuracy}% de réussite`} icon={<CheckCircle2 size={19} />} tone="accent" />
          <StatCard label="Progression globale" value={`${stats.overall}%`} hint="Cours + quiz + fiches + examens" icon={<TrendingUp size={19} />} tone="blue" />
        </div>
      </section>

      <section aria-labelledby="chapters-title">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Programme</p>
            <h2 id="chapters-title" className="mt-1 text-xl font-semibold text-ink">
              Les trois chapitres
            </h2>
          </div>
          <Link href="/lecons" className="hidden text-sm font-medium text-accent hover:underline sm:block">
            Voir tous les cours
          </Link>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {chapters.map((chapter) => {
            const tone = accentClasses[chapter.accent];
            const chapterStat = stats.chapterStats.find((item) => item.chapter === chapter.id);
            const cardCount = flashcards.filter((card) => card.chapter === chapter.id).length;
            const questionCount = questions.filter((q) => q.chapter === chapter.id).length;
            return (
              <article key={chapter.id} className="panel group flex flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30">
                <div className="flex items-start justify-between gap-3">
                  <span className={`grid h-12 w-12 place-items-center rounded-xl ring-1 ${tone.bg} ${tone.ring} ${tone.text}`}>
                    <BookOpen size={22} aria-hidden="true" />
                  </span>
                  <span className={`text-3xl font-bold tabular-nums opacity-40 ${tone.text}`}>{chapter.number}</span>
                </div>
                <p className={`eyebrow mt-5 ${tone.text}`}>CHAPITRE {chapter.number}</p>
                <h3 className="mt-2 text-lg font-semibold leading-snug text-ink">{chapter.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-muted">{chapter.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="chip">{chapter.sections.length} leçons</span>
                  <span className="chip">{cardCount} fiches</span>
                  <span className="chip">{questionCount} questions</span>
                </div>
                <div className="mt-5">
                  <ProgressBar
                    value={chapterStat?.completion ?? 0}
                    color={tone.bar}
                    label={`Progression · ${chapterStat?.correct ?? 0} bonnes réponses`}
                  />
                </div>
                <div className="mt-5 flex gap-2">
                  <Link href={`/lecons#chapitre-${chapter.id}`} className="btn-secondary flex-1 text-xs">
                    Lire le cours
                  </Link>
                  <Link href={`/fiches?chapitre=${chapter.id}`} className="btn-primary flex-1 text-xs">
                    Réviser <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="actions-title">
        <div className="mb-5">
          <p className="eyebrow">Raccourcis</p>
          <h2 id="actions-title" className="mt-1 text-xl font-semibold text-ink">
            Continuez sur votre lancée
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {[
            { href: "/fiches", icon: Layers, title: "Fiches de révision", text: "Retourne les cartes et marque tes connaissances acquises.", color: "text-accent" },
            { href: "/quiz", icon: CircleHelp, title: "Quiz corrigé", text: "Entraîne-toi avec correction immédiate et explications.", color: "text-blue" },
            { href: "/examen", icon: GraduationCap, title: "Examen blanc", text: "20 questions, 30 minutes, conditions d'examen.", color: "text-purple" },
            { href: "/outils", icon: Search, title: "Recherche rapide", text: "Glossaire, confusions fréquentes et checklist.", color: "text-accent" },
            { href: "/outils?onglet=methodes", icon: CalendarDays, title: "Méthodes d'étude", text: "Plan 7 jours, routine 20 min, Feynman et journal des erreurs.", color: "text-blue" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className="panel-soft group p-5 transition-all hover:border-accent/30 hover:bg-card-2">
                <Icon size={22} className={item.color} aria-hidden="true" />
                <p className="mt-4 font-semibold text-ink">{item.title}</p>
                <p className="mt-1 text-sm leading-6 text-muted">{item.text}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent">
                  Ouvrir <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="activity-title">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="eyebrow">Historique</p>
            <h2 id="activity-title" className="mt-1 text-xl font-semibold text-ink">
              Vos dernières activités
            </h2>
          </div>
          <Link href="/progression" className="text-sm font-medium text-accent hover:underline">
            Tout voir
          </Link>
        </div>
        {progress.history.length === 0 ? (
          <EmptyState
            title="Aucune activité pour le moment"
            text="Répondez à une question, retournez une fiche ou lancez un examen : vos activités apparaîtront ici automatiquement."
          />
        ) : (
          <div className="panel divide-y divide-border">
            {progress.history.slice(0, 6).map((event) => (
              <div key={event.id} className="flex items-center gap-3 px-5 py-4">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-card-2 text-accent">
                  <Sparkles size={15} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink">{event.label}</p>
                  <p className="text-xs capitalize text-muted">{event.type}</p>
                </div>
                <time className="shrink-0 text-xs text-muted" dateTime={event.date}>
                  {formatDate(event.date)}
                </time>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
