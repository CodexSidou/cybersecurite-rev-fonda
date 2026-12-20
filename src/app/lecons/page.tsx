import type { Metadata } from "next";
import { LessonsClient } from "@/components/LessonsClient";

export const metadata: Metadata = {
  title: "Cours & révisions",
  description: "Les trois chapitres du cours de fondamentaux de la cybersécurité, en détail.",
};

export default function LessonsPage() {
  return <LessonsClient />;
}
