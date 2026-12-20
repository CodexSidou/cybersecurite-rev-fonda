"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  Lightbulb,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { scenarios } from "@/data/scenarios";
import { chapters } from "@/data/chapters";
import { useProgress } from "@/lib/progress";
import { Badge, Callout, PageHeader, ProgressBar } from "@/components/ui";

const questionLabels: { key: keyof (typeof scenarios)[number]["answer"]; label: string }[] = [
  { key: "problem", label: "1. Quel est le problème ?" },
  { key: "objective", label: "2. Quel objectif de sécurité est affecté ?" },
  { key: "classification", label: "3. Y a-t-il une menace ou une vulnérabilité ?" },
  { key: "risk", label: "4. Quel est le risque potentiel ?" },
  { key: "protection", label: "5. Quelle protection mettre en place ?" },
];

export function ScenariosClient() {
  const { completedScenarios, completeScenario } = useProgress();
  const [opened, setOpened] = useState<string | null>(scenarios[0]?.id ?? null);
  const [revealed, setRevealed] = useState<string[]>([]);

  const toggleReveal = (id: string) =>
    setRevealed((previous) =>
      previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id],
    );

  return (
    <div>
      <PageHeader
        eyebrow="La cybersécurité dans la réalité"
        title="La cybersécurité dans la réalité"
        description="Huit situations concrètes pour entraîner votre analyse : identifiez le problème, l'objectif touché, la menace ou la vulnérabilité, le risque et la protection adaptée."
      />

      <div className="panel mb-8 p-5">
        <ProgressBar
          value={(completedScenarios.length / scenarios.length) * 100}
          label={`${completedScenarios.length} / ${scenarios.length} scénarios étudiés`}
        />
        <p className="mt-3 text-xs leading-5 text-muted">
          Ouvrez un scénario, réfléchissez aux cinq questions, puis affichez la correction. Marquez-le
          comme terminé lorsque vous maîtrisez l&apos;analyse.
        </p>
      </div>

      <div className="space-y-5">
        {scenarios.map((scenario, index) => {
          const isOpen = opened === scenario.id;
          const isRevealed = revealed.includes(scenario.id);
          const isDone = completedScenarios.includes(scenario.id);
          const chapter = chapters.find((item) => item.id === scenario.chapter);
          return (
            <article key={scenario.id} className="panel overflow-hidden">
              <button
                type="button"
                className="flex w-full items-center gap-4 p-5 text-left hover:bg-card-2/40"
                aria-expanded={isOpen}
                onClick={() => setOpened(isOpen ? null : scenario.id)}
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-purple/10 text-sm font-bold text-purple ring-1 ring-purple/20">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-ink">{scenario.title}</span>
                    {isDone ? (
                      <Badge tone="success"><CheckCircle2 size={12} aria-hidden="true" /> Étudié</Badge>
                    ) : null}
                  </span>
                  <span className="mt-1 block text-xs text-muted">
                    Chapitre {scenario.chapter} · {chapter?.shortTitle}
                  </span>
                </span>
                {isOpen ? <ChevronUp size={18} className="text-muted" aria-hidden="true" /> : <ChevronDown size={18} className="text-muted" aria-hidden="true" />}
              </button>

              {isOpen ? (
                <div className="border-t border-border p-5 sm:p-7">
                  <div className="flex gap-3 rounded-xl border border-blue/25 bg-blue/5 p-4">
                    <ShieldAlert size={19} className="mt-0.5 shrink-0 text-blue" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-blue">Situation</p>
                      <p className="mt-1.5 text-sm leading-7 text-muted">{scenario.context}</p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    {questionLabels.map((item) => (
                      <div key={item.key} className="rounded-xl border border-border bg-background/40 p-4">
                        <p className="text-sm font-semibold text-ink">{item.label}</p>
                        {isRevealed ? (
                          <p className="mt-2 text-sm leading-7 text-muted">{scenario.answer[item.key]}</p>
                        ) : (
                          <p className="mt-2 text-xs italic text-muted/70">Réfléchissez, puis affichez la correction.</p>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <button type="button" className="btn-secondary" onClick={() => toggleReveal(scenario.id)}>
                      <Eye size={16} aria-hidden="true" />
                      {isRevealed ? "Masquer la correction" : "Afficher la correction"}
                    </button>
                    <button
                      type="button"
                      className={isDone ? "btn-secondary border-accent/40 text-accent" : "btn-primary"}
                      aria-pressed={isDone}
                      onClick={() => completeScenario(scenario.id, scenario.title)}
                    >
                      {isDone ? (
                        <><CheckCircle2 size={16} aria-hidden="true" /> Scénario étudié</>
                      ) : (
                        <><Sparkles size={16} aria-hidden="true" /> Marquer comme étudié</>
                      )}
                    </button>
                  </div>

                  {isRevealed ? (
                    <div className="mt-6">
                      <Callout title="Explication">
                        <span className="flex gap-2"><Lightbulb size={15} className="mt-1 shrink-0 text-blue" aria-hidden="true" />{scenario.explanation}</span>
                      </Callout>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}
