import type { Metadata } from "next";
import { ScenariosClient } from "@/components/ScenariosClient";

export const metadata: Metadata = {
  title: "La cybersécurité dans la réalité",
  description: "Huit scénarios concrets corrigés pour entraîner l'analyse du risque.",
};

export default function ScenariosPage() {
  return <ScenariosClient />;
}
