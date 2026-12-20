import type { Metadata } from "next";
import { Suspense } from "react";
import { FlashcardsClient } from "@/components/FlashcardsClient";

export const metadata: Metadata = {
  title: "Fiches de révision",
  description: "Plus de 50 fiches interactives pour mémoriser les notions de cybersécurité.",
};

export default function FlashcardsPage() {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Chargement des fiches…</p>}>
      <FlashcardsClient />
    </Suspense>
  );
}
