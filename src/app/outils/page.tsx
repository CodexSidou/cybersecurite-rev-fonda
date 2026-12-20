import type { Metadata } from "next";
import { ToolsClient } from "@/components/ToolsClient";

export const metadata: Metadata = {
  title: "Outils de révision",
  description: "Recherche de définitions, glossaire, tableaux comparatifs, mode express et checklist.",
};

export default function ToolsPage() {
  return <ToolsClient />;
}
