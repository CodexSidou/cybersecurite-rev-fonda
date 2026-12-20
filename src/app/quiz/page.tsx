import type { Metadata } from "next";
import { Suspense } from "react";
import { QuizClient } from "@/components/QuizClient";

export const metadata: Metadata = {
  title: "Quiz interactif",
  description: "Entraînement au choix multiple avec correction immédiate et explications.",
};

export default function QuizPage() {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Chargement du quiz…</p>}>
      <QuizClient />
    </Suspense>
  );
}
