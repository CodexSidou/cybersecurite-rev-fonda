import type { Metadata } from "next";
import { ExamClient } from "@/components/ExamClient";

export const metadata: Metadata = {
  title: "Examen blanc",
  description: "20 questions, 30 minutes, correction détaillée après soumission.",
};

export default function ExamPage() {
  return <ExamClient />;
}
