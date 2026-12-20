"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  CircleHelp,
  ClipboardCheck,
  Layers,
  Lightbulb,
  RefreshCw,
  Search,
  Shuffle,
  Sparkles,
  Table2,
} from "lucide-react";
import { chapters } from "@/data/chapters";
import { flashcards } from "@/data/flashcards";
import { glossary, glossarySorted } from "@/data/glossary";
import { questions } from "@/data/questions";
import { checklistItems, comparisons, confusions, importantConcepts } from "@/data/revision";
import { useProgress } from "@/lib/progress";
import { normalize, sample } from "@/lib/utils";
import { StudyMethods } from "@/components/StudyMethods";
import { Badge, Callout, EmptyState, PageHeader, ProgressBar } from "@/components/ui";

type Tab = "recherche" | "glossaire" | "comparaisons" | "confusions" | "express" | "checklist" | "methodes";

const tabs: { id: Tab; label: string; icon: typeof Search }[] = [
  { id: "recherche", label: "Recherche", icon: Search },
  { id: "glossaire", label: "Glossaire", icon: BookOpen },
  { id: "comparaisons", label: "Comparaisons", icon: Table2 },
  { id: "confusions", label: "Confusions fréquentes", icon: Lightbulb },
  { id: "express", label: "Mode express", icon: Sparkles },
  { id: "checklist", label: "Ma checklist", icon: ClipboardCheck },
  { id: "methodes", label: "Méthodes d'étude", icon: CalendarDays },
];

interface SearchResult {
  type: "Définition" | "Fiche" | "Question";
  title: string;
  text: string;
  chapter: number;
  href: string;
}

export function ToolsClient() {
  const [tab, setTab] = useState<Tab>("recherche");
  const [search, setSearch] = useState("");
  const [glossarySearch, setGlossarySearch] = useState("");
  const [randomQuestion, setRandomQuestion] = useState(() => sample(questions, 1)[0]);
  const [questionRevealed, setQuestionRevealed] = useState(false);
  const [randomCard, setRandomCard] = useState(() => sample(flashcards, 1)[0]);
  const [cardRevealed, setCardRevealed] = useState(false);
  const { checklist, toggleChecklist } = useProgress();

  useEffect(() => {
    const onglet = new URLSearchParams(window.location.search).get("onglet");
    if (onglet && tabs.some((item) => item.id === onglet)) {
      setTab(onglet as Tab);
    }
  }, []);

  const results = useMemo<SearchResult[]>(() => {
    const query = normalize(search.trim());
    if (query.length < 2) return [];
    const fromGlossary: SearchResult[] = glossary
      .filter((entry) => normalize(`${entry.term} ${entry.definition}`).includes(query))
      .map((entry) => ({
        type: "Définition",
        title: entry.term,
        text: entry.definition,
        chapter: entry.chapter,
        href: "/outils",
      }));
    const fromCards: SearchResult[] = flashcards
      .filter((card) => normalize(`${card.question} ${card.answer}`).includes(query))
      .map((card) => ({
        type: "Fiche",
        title: card.question,
        text: card.answer,
        chapter: card.chapter,
        href: `/fiches?chapitre=${card.chapter}`,
      }));
    const fromLessons: SearchResult[] = chapters.flatMap((chapter) =>
      chapter.sections.flatMap((section) =>
        (section.definitions ?? [])
          .filter((definition) => normalize(`${definition.term} ${definition.text}`).includes(query))
          .map((definition) => ({
            type: "Définition",
            title: definition.term,
            text: definition.text,
            chapter: chapter.id,
            href: `/lecons#section-${section.id}`,
          })),
      ),
    );
    const fromQuestions: SearchResult[] = questions
      .filter((question) => normalize(question.question).includes(query))
      .map((question) => ({
        type: "Question",
        title: question.question,
        text: question.explanation,
        chapter: question.chapter,
        href: `/quiz?chapitre=${question.chapter}`,
      }));
    return [...fromGlossary, ...fromLessons, ...fromCards, ...fromQuestions].slice(0, 40);
  }, [search]);

  const glossaryResults = glossarySorted.filter((entry) =>
    normalize(`${entry.term} ${entry.definition}`).includes(normalize(glossarySearch.trim())),
  );

  const checkedCount = checklistItems.filter((item) => checklist[item.id]).length;

  return (
    <div>
      <PageHeader
        eyebrow="Boîte à outils"
        title="Outils de révision"
        description="Recherchez une définition, comparez les notions souvent confondues, testez-vous en mode express et organisez vos révisions avec les méthodes d'étude."
      />

      <div className="mb-8 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Outils de révision">
        {tabs.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`chip shrink-0 px-4 py-2.5 ${active ? "border-accent/40 bg-accent/10 text-accent" : "hover:text-ink"}`}
            >
              <Icon size={15} aria-hidden="true" /> {item.label}
            </button>
          );
        })}
      </div>

      {tab === "recherche" ? (
        <div>
          <label htmlFor="search-definitions" className="mb-2 block text-sm font-medium text-ink">
            Rechercher une notion, une définition ou une question
          </label>
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              id="search-definitions"
              className="input pl-11"
              placeholder="Ex. : non-répudiation, disponibilité, phishing, IDS…"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <p className="mt-2 text-xs text-muted">
            {search.trim().length < 2
              ? "Saisissez au moins deux caractères pour lancer la recherche."
              : `${results.length} résultat${results.length > 1 ? "s" : ""} trouvé${results.length > 1 ? "s" : ""}.`}
          </p>
          <div className="mt-6 space-y-3">
            {results.map((result, index) => (
              <Link key={`${result.title}-${index}`} href={result.href} className="panel block p-5 transition-colors hover:border-accent/40">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <Badge tone={result.type === "Définition" ? "accent" : result.type === "Fiche" ? "blue" : "purple"}>
                    {result.type}
                  </Badge>
                  <Badge>Chapitre {result.chapter}</Badge>
                </div>
                <p className="font-semibold text-ink">{result.title}</p>
                <p className="mt-1.5 line-clamp-3 text-sm leading-6 text-muted">{result.text}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent">
                  Ouvrir la source <ArrowRight size={13} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
          {search.trim().length >= 2 && results.length === 0 ? (
            <EmptyState
              title="Aucun résultat"
              text="Essayez un autre mot-clé ou parcourez le glossaire et les cours."
            />
          ) : null}
        </div>
      ) : null}

      {tab === "glossaire" ? (
        <div>
          <input
            className="input mb-6 max-w-xl"
            aria-label="Filtrer le glossaire"
            placeholder="Filtrer les termes…"
            value={glossarySearch}
            onChange={(event) => setGlossarySearch(event.target.value)}
          />
          <p className="mb-4 text-xs text-muted">{glossaryResults.length} terme{glossaryResults.length > 1 ? "s" : ""}</p>
          <div className="grid gap-3 md:grid-cols-2">
            {glossaryResults.map((entry) => (
              <div key={entry.term} className="panel-soft p-4">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-semibold text-ink">{entry.term}</p>
                  <Badge>Ch. {entry.chapter}</Badge>
                </div>
                <p className="mt-2 text-sm leading-6 text-muted">{entry.definition}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {tab === "comparaisons" ? (
        <div className="space-y-8">
          <div>
            <p className="eyebrow mb-3">À retenir</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {importantConcepts.map((concept) => (
                <div key={concept.title} className="panel-soft p-4">
                  <div className="flex items-center gap-2">
                    <Badge tone={concept.chapter === 1 ? "accent" : concept.chapter === 2 ? "blue" : "purple"}>
                      Ch. {concept.chapter}
                    </Badge>
                    <p className="font-semibold text-ink">{concept.title}</p>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-muted">{concept.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow mb-3">Résumés des chapitres</p>
            <div className="grid gap-4 lg:grid-cols-3">
              {chapters.map((chapter) => (
                <div key={chapter.id} className="panel p-5">
                  <p className="text-xs font-bold tracking-wider text-accent">CHAPITRE {chapter.number}</p>
                  <h3 className="mt-1 text-base font-semibold text-ink">{chapter.shortTitle}</h3>
                  <ul className="mt-3 space-y-2">
                    {chapter.summary.map((point) => (
                      <li key={point} className="flex gap-2 text-xs leading-5 text-muted">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow mb-3">Tableaux comparatifs</p>
            <div className="space-y-5">
              {comparisons.map((table) => (
                <div key={table.title} className="panel overflow-hidden">
                  <p className="border-b border-border px-5 py-4 font-semibold text-ink">{table.title}</p>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[36rem] text-left text-sm">
                      <thead className="bg-card-2/60 text-xs uppercase tracking-wider text-muted">
                        <tr>
                          {table.headers.map((header) => (
                            <th key={header} scope="col" className="px-5 py-3 font-semibold">{header}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {table.rows.map((row, index) => (
                          <tr key={index}>
                            {row.map((cell, cellIndex) => (
                              <td key={cellIndex} className={`px-5 py-3 align-top leading-6 ${cellIndex === 0 ? "font-medium text-ink" : "text-muted"}`}>
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {tab === "confusions" ? (
        <div className="grid gap-4 md:grid-cols-2">
          {confusions.map((item) => (
            <div key={item.pair} className="panel p-5">
              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-purple/10 text-purple">
                  <Lightbulb size={17} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-ink">{item.pair}</p>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {tab === "express" ? (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="panel p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CircleHelp size={19} className="text-blue" aria-hidden="true" />
                <h2 className="font-semibold text-ink">Question aléatoire</h2>
              </div>
              <Badge>Chapitre {randomQuestion.chapter}</Badge>
            </div>
            <p className="mt-5 text-base font-semibold leading-7 text-ink">{randomQuestion.question}</p>
            <div className="mt-4 space-y-2">
              {randomQuestion.options.map((option, index) => {
                const isCorrect = index === randomQuestion.correctIndex;
                return (
                  <div
                    key={option}
                    className={`rounded-lg border px-3 py-2 text-sm ${
                      questionRevealed && isCorrect
                        ? "border-accent/50 bg-accent/10 text-ink"
                        : "border-border bg-card-2/50 text-muted"
                    }`}
                  >
                    <span className="mr-2 font-semibold">{String.fromCharCode(65 + index)}.</span>
                    {option}
                  </div>
                );
              })}
            </div>
            {questionRevealed ? (
              <Callout title="Explication">{randomQuestion.explanation}</Callout>
            ) : null}
            <div className="mt-5 flex flex-wrap gap-2">
              <button type="button" className="btn-secondary" onClick={() => setQuestionRevealed((value) => !value)}>
                {questionRevealed ? "Masquer la réponse" : "Voir la réponse"}
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  setRandomQuestion(sample(questions, 1)[0]);
                  setQuestionRevealed(false);
                }}
              >
                <RefreshCw size={15} aria-hidden="true" /> Nouvelle question
              </button>
            </div>
          </div>

          <div className="panel p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Layers size={19} className="text-accent" aria-hidden="true" />
                <h2 className="font-semibold text-ink">Fiche express</h2>
              </div>
              <Badge tone="accent">{randomCard.tag}</Badge>
            </div>
            <p className="mt-5 text-base font-semibold leading-7 text-ink">{randomCard.question}</p>
            {cardRevealed ? (
              <p className="mt-4 rounded-xl border border-accent/30 bg-accent/5 p-4 text-sm leading-7 text-muted">
                {randomCard.answer}
              </p>
            ) : (
              <p className="mt-4 text-sm italic text-muted">Retournez la fiche pour voir la réponse.</p>
            )}
            <div className="mt-5 flex flex-wrap gap-2">
              <button type="button" className="btn-secondary" onClick={() => setCardRevealed((value) => !value)}>
                {cardRevealed ? "Masquer la réponse" : "Retourner la fiche"}
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  setRandomCard(sample(flashcards, 1)[0]);
                  setCardRevealed(false);
                }}
              >
                <Shuffle size={15} aria-hidden="true" /> Nouvelle fiche
              </button>
            </div>
          </div>

          <div className="panel p-6 lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-semibold text-ink">Révision rapide de 10 fiches</h2>
                <p className="mt-1 text-sm text-muted">Ouvrez le mode révision et parcourez dix cartes choisies au hasard.</p>
              </div>
              <Link href="/fiches" className="btn-primary">
                Lancer la révision express <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      ) : null}

      {tab === "checklist" ? (
        <div>
          <div className="panel mb-6 p-5">
            <ProgressBar
              value={(checkedCount / checklistItems.length) * 100}
              label={`${checkedCount} / ${checklistItems.length} objectifs validés`}
            />
            <p className="mt-3 text-xs text-muted">
              Cette liste est enregistrée dans votre navigateur avec le reste de votre progression.
            </p>
          </div>
          <div className="space-y-5">
            {chapters.map((chapter) => (
              <div key={chapter.id} className="panel p-5">
                <p className="eyebrow mb-4">Chapitre {chapter.number} · {chapter.shortTitle}</p>
                <div className="space-y-2">
                  {checklistItems.filter((item) => item.chapter === chapter.id).map((item) => {
                    const checked = Boolean(checklist[item.id]);
                    return (
                      <label
                        key={item.id}
                        className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-colors ${checked ? "border-accent/30 bg-accent/5" : "border-border bg-background/40 hover:border-border/80"}`}
                      >
                        <input
                          type="checkbox"
                          className="peer sr-only"
                          checked={checked}
                          onChange={() => toggleChecklist(item.id)}
                        />
                        <span
                          className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-card ${checked ? "border-accent bg-accent text-background" : "border-border"}`}
                          aria-hidden="true"
                        >
                          {checked ? <Check size={14} /> : null}
                        </span>
                        <span className={`text-sm leading-6 ${checked ? "text-ink" : "text-muted"}`}>
                          {item.label}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {tab === "methodes" ? <StudyMethods /> : null}
    </div>
  );
}
