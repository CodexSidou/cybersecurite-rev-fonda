import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AppShell } from "@/components/AppShell";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ProgressProvider } from "@/lib/progress";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "INSIM CYBER STUDY — Réviser les fondamentaux de la cybersécurité",
    template: "%s | INSIM CYBER STUDY",
  },
  description:
    "Cours, fiches de révision, quiz, examen blanc et suivi de progression pour maîtriser les fondamentaux de la cybersécurité à l'INSIM.",
  keywords: [
    "INSIM",
    "cybersécurité",
    "révision",
    "fiches",
    "quiz",
    "examen blanc",
    "CIA",
    "gestion des risques",
  ],
  openGraph: {
    title: "INSIM CYBER STUDY",
    description: "Comprendre. Mémoriser. Réussir l'interro.",
    locale: "fr_FR",
    type: "website",
  },
};

const themeScript = `try{var t=localStorage.getItem("insim-cyber-study-theme");document.documentElement.classList.toggle("dark",t==="dark")}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider>
          <ProgressProvider>
            <AppShell>{children}</AppShell>
          </ProgressProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
