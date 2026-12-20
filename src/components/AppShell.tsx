"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import {
  BarChart3,
  BookOpen,
  FileText,
  GraduationCap,
  HelpCircle,
  Layers,
  LayoutDashboard,
  Menu,
  Search,
  ShieldCheck,
  Target,
  X,
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
  { href: "/", shortLabel: "Accueil", label: "Tableau de bord", icon: LayoutDashboard },
  { href: "/lecons", shortLabel: "Cours", label: "Cours & révisions", icon: BookOpen },
  { href: "/fiches", shortLabel: "Fiches", label: "Fiches de révision", icon: Layers },
  { href: "/quiz", shortLabel: "Quiz", label: "Quiz interactif", icon: HelpCircle },
  { href: "/examen", shortLabel: "Examen", label: "Examen blanc", icon: GraduationCap },
  {
    href: "/scenarios",
    shortLabel: "Scénarios",
    label: "La cybersécurité dans la réalité",
    icon: FileText,
  },
  { href: "/outils", shortLabel: "Outils", label: "Outils de révision", icon: Search },
  { href: "/progression", shortLabel: "Progression", label: "Ma progression", icon: BarChart3 },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

function Navigation({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Navigation principale" className="space-y-1">
      {navItems.map((item) => {
        const active = isActive(pathname, item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
              active
                ? "bg-accent/10 text-accent ring-1 ring-inset ring-accent/20"
                : "text-muted hover:bg-card-2 hover:text-ink"
            }`}
          >
            <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
            <span>{item.label}</span>
            {active ? <span className="ml-auto h-1.5 w-1.5 rounded-full bg-accent" /> : null}
          </Link>
        );
      })}
    </nav>
  );
}

function DesktopNavigation() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Navigation principale"
      className="hidden flex-1 items-center justify-center gap-1 xl:flex"
    >
      {navItems.map((item) => {
        const active = isActive(pathname, item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-label={item.label}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-2 rounded-xl px-3 py-2 text-[13px] font-semibold transition-all ${
              active
                ? "bg-accent/10 text-accent shadow-sm"
                : "text-muted hover:bg-card-2 hover:text-ink"
            }`}
          >
            <Icon size={16} strokeWidth={2} aria-hidden="true" />
            <span>{item.shortLabel}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <div className="min-h-screen bg-background text-ink">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-background"
      >
        Aller au contenu
      </a>

      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-3 rounded-xl">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-background shadow-glow">
              <ShieldCheck size={22} aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className="text-sm font-extrabold leading-tight tracking-tight text-ink">
                INSIM CYBER STUDY
              </span>
              <span className="hidden text-[11px] leading-tight text-muted sm:block">
                Fondamentaux de la cybersécurité
              </span>
            </span>
          </Link>

          <DesktopNavigation />

          <div className="flex shrink-0 items-center gap-2">
            <div className="hidden lg:block">
              <ThemeToggle />
            </div>
            <div className="lg:hidden">
              <ThemeToggle compact />
            </div>
            <button
              type="button"
              className="btn-secondary h-10 w-10 p-0 xl:hidden"
              aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div className="fixed inset-0 z-50 xl:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            aria-label="Fermer le menu"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute right-0 top-0 flex h-full w-[min(88vw,22rem)] flex-col overflow-y-auto border-l border-border bg-card p-5 shadow-panel">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-background">
                  <ShieldCheck size={19} aria-hidden="true" />
                </span>
                <span className="text-sm font-bold text-ink">INSIM CYBER STUDY</span>
              </div>
              <button
                type="button"
                className="btn-secondary h-9 w-9 p-0"
                aria-label="Fermer le menu"
                onClick={() => setMenuOpen(false)}
              >
                <X size={17} aria-hidden="true" />
              </button>
            </div>
            <div className="mb-5">
              <ThemeToggle />
            </div>
            <Navigation onNavigate={() => setMenuOpen(false)} />
            <div className="mt-auto pt-6">
              <div className="rounded-2xl border border-border bg-card-2 p-4">
                <Target size={18} className="mb-2 text-accent" aria-hidden="true" />
                <p className="text-xs leading-5 text-muted">
                  Comprendre. Mémoriser. Réussir l&apos;interro.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <main id="contenu" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {children}
        <footer className="mt-16 rounded-[22px] border border-border bg-card/70 px-5 py-5 shadow-panel">
          <div className="flex flex-col gap-2 text-xs leading-6 text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              INSIM CYBER STUDY — support de révision « Fondamentaux de la cybersécurité » (Lina
              NADJEH).
            </p>
            <p>Votre progression reste dans ce navigateur, sans compte ni serveur.</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
