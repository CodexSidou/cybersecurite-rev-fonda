import type { Metadata } from "next";
import { ProgressClient } from "@/components/ProgressClient";

export const metadata: Metadata = {
  title: "Ma progression",
  description: "Suivi local des questions, fiches maîtrisées, examens et historique de révision.",
};

export default function ProgressPage() {
  return <ProgressClient />;
}
