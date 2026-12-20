"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileText,
  Lightbulb,
  List,
  Table2,
} from "lucide-react";
import Link from "next/link";
import { chapters } from "@/data/chapters";
import type { ChapterId, LessonSection } from "@/data/types";
import { useProgress } from "@/lib/progress";
import { Badge, Callout, PageHeader } from "@/components/ui";

const tabStyles = {
  accent: "bg-accent/10 text-accent ring-accent/30",
  blue: "bg-blue/10 text-blue ring-blue/30",
  purple: "bg-purple/10 text-purple ring-purple/30",
};

function SectionBlock({ section, index }: { section: LessonSection; index: number }) {
  return (
    <section id={`section-${section.id}`} className="panel scroll-mt-24 p-6 sm:p-8">
      <div className="flex items-start gap-4">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent/10 text-sm font-bold text-accent ring-1 ring-accent/20">
          {index + 1}
        </span>
        <div className="min-w-0">
          <h3 className="text-xl font-semibold leading-snug text-ink">{section.title}</h3>
          {section.intro ? <p className="mt-3 text-sm leading-7 text-muted">{section.intro}</p> : null}
        </div>
      </div>

      <div className="mt-6 space-y-5">
        {section.definitions?.length ? (
          <div className="grid gap-3">
            {section.definitions.map((definition) => (
              <div key={definition.term} className="rounded-xl border border-border bg-background/40 p-4">
                <p className="text-sm font-semibold text-ink">{definition.term}</p>
                <p className="mt-1.5 text-sm leading-7 text-muted">{definition.text}</p>
              </div>
            ))}
          </div>
        ) : null}

        {section.points?.length ? (
          <ul className="space-y-2.5 pl-1">
            {section.points.map((point) => (
              <li key={point} className="flex gap-3 text-sm leading-7 text-muted">
                <CheckCircle2 size={16} className="mt-1.5 shrink-0 text-accent" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        ) : null}

        {section.table ? (
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="study-table min-w-[32rem]">
              <thead className="bg-card-2 text-xs uppercase tracking-wider text-muted">
                <tr>
                  {section.table.headers.map((header) => (
                    <th key={header} scope="col" className="px-4 py-3 font-semibold">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {section.table.rows.map((row, rowIndex) => (
                  <tr key={rowIndex} className="align-top">
                    {row.map((cell, cellIndex) => (
                      <td
                        key={cellIndex}
                        className={`px-4 py-3 leading-6 ${cellIndex === 0 ? "font-medium text-ink" : "text-muted"}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}

        {section.example ? (
          <div className="flex gap-3 rounded-xl border border-blue/25 bg-blue/5 p-4">
            <Lightbulb size={18} className="mt-0.5 shrink-0 text-blue" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue">Exemple concret</p>
              <p className="mt-1.5 text-sm leading-7 text-muted">{section.example}</p>
            </div>
          </div>
        ) : null}

        {section.attention ? (
          <Callout title="À ne pas confondre" tone="warning">
            {section.attention}
          </Callout>
        ) : null}
      </div>
    </section>
  );
}

export function LessonsClient() {
  const { visitedChapters, visitChapter, addHistory } = useProgress();
  const [activeChapter, setActiveChapter] = useState<ChapterId>(1);

  useEffect(() => {
    const hash = window.location.hash.match(/chapitre-(\d)/);
    if (hash) {
      const id = Number(hash[1]) as ChapterId;
      if (id >= 1 && id <= 3) setActiveChapter(id);
    }
  }, []);

  useEffect(() => {
    if (visitedChapters.includes(activeChapter)) return;
    const chapter = chapters.find((item) => item.id === activeChapter);
    visitChapter(activeChapter);
    if (chapter) addHistory(`Cours : ${chapter.shortTitle}`, "lecon");
  }, [activeChapter, visitedChapters, visitChapter, addHistory]);

  const chapter = chapters.find((item) => item.id === activeChapter) ?? chapters[0];

  return (
    <div>
      <PageHeader
        eyebrow="Cours & révisions"
        title="Les trois chapitres, en détail"
        description="Définitions, explications, tableaux comparatifs et exemples adaptés aux étudiants INSIM. Parcourez les sections dans l'ordre ou saisissez directement celle qui vous pose problème."
        actions={
          <Link href="/fiches" className="btn-secondary">
            Passer aux fiches <ArrowRight size={16} aria-hidden="true" />
          </Link>
        }
      />

      <div className="mb-8 grid gap-3 sm:grid-cols-3" role="tablist" aria-label="Choisir un chapitre">
        {chapters.map((item) => {
          const active = item.id === activeChapter;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveChapter(item.id)}
              className={`rounded-2xl border p-4 text-left ring-1 transition-all ${
                active
                  ? tabStyles[item.accent]
                  : "border-border bg-card text-muted ring-transparent hover:border-border/80 hover:text-ink"
              }`}
            >
              <span className="text-xs font-bold tracking-widest">CHAPITRE {item.number}</span>
              <span className="mt-2 block text-sm font-semibold leading-snug">{item.shortTitle}</span>
              <span className="mt-1 block text-xs opacity-80">{item.sections.length} sections</span>
            </button>
          );
        })}
      </div>

      <div id={`chapitre-${chapter.id}`} className="scroll-mt-24">
        <div className="panel mb-6 overflow-hidden">
          <div className="border-b border-border bg-card-2/50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={chapter.accent}>Chapitre {chapter.number}</Badge>
              <Badge>{chapter.sections.length} leçons</Badge>
            </div>
            <h2 className="mt-4 text-2xl font-bold leading-snug text-ink sm:text-3xl">{chapter.title}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{chapter.description}</p>
          </div>
          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
              <FileText size={15} aria-hidden="true" /> Résumé du chapitre
            </div>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {chapter.summary.map((point) => (
                <li key={point} className="flex gap-2.5 text-sm leading-6 text-muted">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mb-6 flex gap-2 overflow-x-auto pb-1" aria-label="Sommaire du chapitre">
          {chapter.sections.map((section, index) => (
            <a
              key={section.id}
              href={`#section-${section.id}`}
              className="chip shrink-0 hover:border-accent/40 hover:text-accent"
            >
              <span className="font-bold text-accent">{index + 1}</span>
              {section.title.replace(/^\d+\.\s*/, "")}
            </a>
          ))}
        </div>

        <div className="space-y-5">
          {chapter.sections.map((section, index) => (
            <SectionBlock key={section.id} section={section} index={index} />
          ))}
        </div>

        <div className="panel mt-6 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent">
              <List size={19} aria-hidden="true" />
            </span>
            <div>
              <p className="font-semibold text-ink">Prêt à mémoriser ?</p>
              <p className="text-sm text-muted">Les notions de ce chapitre sont dans les fiches de révision.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href={`/fiches?chapitre=${chapter.id}`} className="btn-secondary">
              <BookOpen size={16} aria-hidden="true" /> Fiches du chapitre
            </Link>
            <Link href={`/quiz?chapitre=${chapter.id}`} className="btn-primary">
              Quiz du chapitre <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
