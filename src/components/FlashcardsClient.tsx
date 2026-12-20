"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  Eye,
  Layers,
  RotateCcw,
  Shuffle,
} from "lucide-react";
import { chapters } from "@/data/chapters";
import { flashcards } from "@/data/flashcards";
import type { ChapterId, Flashcard } from "@/data/types";
import { useProgress } from "@/lib/progress";
import { shuffle } from "@/lib/utils";
import { Badge, PageHeader, ProgressBar } from "@/components/ui";

type Filter = "all" | ChapterId;

export function FlashcardsClient() {
  const searchParams = useSearchParams();
  const initialChapter = Number(searchParams.get("chapitre"));
  const [filter, setFilter] = useState<Filter>(
    initialChapter === 1 || initialChapter === 2 || initialChapter === 3 ? initialChapter : "all",
  );
  const [revisionMode, setRevisionMode] = useState(false);
  const [order, setOrder] = useState<string[]>(() => flashcards.map((card) => card.id));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const { masteredCards, setCardMastered } = useProgress();

  const pool = useMemo(
    () => flashcards.filter((card) => filter === "all" || card.chapter === filter),
    [filter],
  );

  const visibleCards = useMemo(() => {
    const ordered = order
      .map((id) => pool.find((card) => card.id === id))
      .filter((card): card is Flashcard => Boolean(card));
    const missing = pool.filter((card) => !order.includes(card.id));
    const combined = [...ordered, ...missing];
    return revisionMode ? combined.filter((card) => !masteredCards.includes(card.id)) : combined;
  }, [order, pool, revisionMode, masteredCards]);

  const current = visibleCards[Math.min(index, Math.max(visibleCards.length - 1, 0))];

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
  }, [filter, revisionMode]);

  useEffect(() => {
    setFlipped(false);
  }, [index]);

  const goTo = useCallback(
    (direction: number) => {
      if (visibleCards.length === 0) return;
      setIndex((previous) => (previous + direction + visibleCards.length) % visibleCards.length);
    },
    [visibleCards.length],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (event.key === "ArrowRight") goTo(1);
      if (event.key === "ArrowLeft") goTo(-1);
      if (event.key === " " || event.key === "Enter") {
        if (target !== document.body && target.getAttribute("role") !== "button") return;
        if (target.getAttribute("role") === "button") return;
        event.preventDefault();
        setFlipped((value) => !value);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goTo]);

  const shuffleCards = () => {
    const shuffledIds = shuffle(pool.map((card) => card.id));
    setOrder([...shuffledIds, ...order.filter((id) => !shuffledIds.includes(id))]);
    setIndex(0);
    setFlipped(false);
  };

  const masteredInPool = pool.filter((card) => masteredCards.includes(card.id)).length;
  const chapterLabel = filter === "all" ? "Tous les chapitres" : chapters.find((c) => c.id === filter)?.shortTitle;

  return (
    <div>
      <PageHeader
        eyebrow="Mémorisation active"
        title="Fiches de révision"
        description="Retournez chaque carte pour vérifier la réponse, puis marquez-la comme maîtrisée. Le mode révision ne vous présente que les fiches encore à travailler."
        actions={
          <Badge tone="accent">
            <Layers size={13} aria-hidden="true" /> {flashcards.length} fiches au total
          </Badge>
        }
      />

      <div className="panel mb-6 p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer les fiches par chapitre">
            {(["all", 1, 2, 3] as Filter[]).map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                  filter === value
                    ? "bg-accent/15 text-accent ring-1 ring-accent/30"
                    : "bg-card-2 text-muted hover:text-ink"
                }`}
              >
                {value === "all" ? "Tous" : `Chapitre ${value}`}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setRevisionMode((value) => !value)}
            aria-pressed={revisionMode}
            className={`btn-secondary text-xs ${revisionMode ? "border-accent/40 text-accent" : ""}`}
          >
            {revisionMode ? <CheckCircle2 size={16} aria-hidden="true" /> : <Circle size={16} aria-hidden="true" />}
            Mode révision (non maîtrisées)
          </button>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <ProgressBar
            value={pool.length ? (masteredInPool / pool.length) * 100 : 0}
            label={`${masteredInPool} / ${pool.length} fiches maîtrisées`}
          />
          <ProgressBar
            value={pool.length ? (visibleCards.length / pool.length) * 100 : 0}
            color="purple"
            label={`${visibleCards.length} fiche${visibleCards.length > 1 ? "s" : ""} à réviser${revisionMode ? "" : " dans ce filtre"}`}
          />
        </div>
      </div>

      {visibleCards.length === 0 ? (
        <div className="panel flex flex-col items-center px-6 py-16 text-center">
          <CheckCircle2 size={36} className="text-accent" aria-hidden="true" />
          <h2 className="mt-4 text-lg font-semibold text-ink">Toutes les fiches sont maîtrisées !</h2>
          <p className="mt-2 max-w-md text-sm text-muted">
            Désactivez le mode révision ou élargissez le filtre pour revoir l&apos;ensemble du programme.
          </p>
          <button type="button" className="btn-secondary mt-5" onClick={() => setRevisionMode(false)}>
            Afficher toutes les fiches
          </button>
        </div>
      ) : (
        <div className="mx-auto max-w-4xl">
          <div className="mb-4 flex items-center justify-between gap-3 text-sm">
            <div className="flex items-center gap-2">
              <span className="font-semibold tabular-nums text-ink">
                {Math.min(index + 1, visibleCards.length)} / {visibleCards.length}
              </span>
              <span className="text-muted">· {chapterLabel}</span>
            </div>
            <Badge tone={current.chapter === 1 ? "accent" : current.chapter === 2 ? "blue" : "purple"}>
              Chapitre {current.chapter} · {current.tag}
            </Badge>
          </div>

          <div
            className="card-3d relative h-[24rem] cursor-pointer select-none sm:h-[22rem]"
            style={{ perspective: "1400px" }}
            role="button"
            tabIndex={0}
            aria-label={flipped ? `Réponse : ${current.answer}` : `Question : ${current.question}. Appuyez pour retourner la carte.`}
            aria-pressed={flipped}
            onClick={() => setFlipped((value) => !value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setFlipped((value) => !value);
              }
            }}
          >
            <div
              className="relative h-full w-full transition-transform duration-500"
              style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)", transformStyle: "preserve-3d" }}
            >
              <div className="card-face absolute inset-0 flex flex-col rounded-3xl border border-border bg-card p-7 shadow-panel sm:p-10">
                <div className="flex items-center justify-between">
                  <span className="eyebrow">Question</span>
                  <Eye size={18} className="text-muted" aria-hidden="true" />
                </div>
                <div className="flex flex-1 items-center justify-center">
                  <p className="text-center text-xl font-semibold leading-relaxed text-ink sm:text-2xl">
                    {current.question}
                  </p>
                </div>
                <p className="text-center text-xs text-muted">Cliquez ou appuyez sur Entrée pour voir la réponse</p>
              </div>
              <div
                className="card-face absolute inset-0 flex flex-col overflow-y-auto rounded-3xl border border-accent/30 bg-card-2 p-7 shadow-panel sm:p-10"
                style={{ transform: "rotateY(180deg)" }}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="eyebrow">Réponse</span>
                  <Badge tone="success">
                    <Check size={13} aria-hidden="true" /> {current.tag}
                  </Badge>
                </div>
                <div className="flex flex-1 items-center justify-center py-4">
                  <p className="text-center text-base leading-8 text-ink sm:text-lg">{current.answer}</p>
                </div>
                <p className="text-center text-xs text-muted">Cliquez pour revenir à la question</p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button type="button" className="btn-secondary" onClick={() => goTo(-1)}>
              <ArrowLeft size={17} aria-hidden="true" /> Précédent
            </button>
            <button type="button" className="btn-primary" onClick={shuffleCards}>
              <Shuffle size={17} aria-hidden="true" /> Mélanger
            </button>
            <button
              type="button"
              className={`btn-secondary ${masteredCards.includes(current.id) ? "border-accent/40 text-accent" : ""}`}
              aria-pressed={masteredCards.includes(current.id)}
              onClick={() => setCardMastered(current.id, !masteredCards.includes(current.id))}
            >
              {masteredCards.includes(current.id) ? (
                <>
                  <CheckCircle2 size={17} aria-hidden="true" /> Maîtrisée
                </>
              ) : (
                <>
                  <RotateCcw size={17} aria-hidden="true" /> Marquer maîtrisée
                </>
              )}
            </button>
            <button type="button" className="btn-secondary" onClick={() => goTo(1)}>
              Suivant <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>

          <p className="mt-5 text-center text-xs text-muted">
            Raccourcis clavier : ← et → pour naviguer, Entrée pour retourner la carte.
          </p>
        </div>
      )}
    </div>
  );
}
