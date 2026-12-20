import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <header className="page-banner mb-8 animate-fade-up">
      <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-accent/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-blue/10 blur-3xl" />
      <div className="relative flex flex-col gap-6 px-6 py-8 sm:px-9 sm:py-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="eyebrow mb-3">{eyebrow}</p>
          <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-[2.5rem] sm:leading-[1.1]">
            {title}
          </h1>
          {description ? (
            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">{description}</p>
          ) : null}
        </div>
        {actions ? <div className="flex flex-wrap gap-2 lg:justify-end">{actions}</div> : null}
      </div>
    </header>
  );
}

const progressFills = {
  accent: "bg-gradient-to-r from-accent to-blue",
  blue: "bg-gradient-to-r from-blue to-purple",
  purple: "bg-gradient-to-r from-purple to-accent",
};

export function ProgressBar({
  value,
  color = "accent",
  label,
}: {
  value: number;
  color?: "accent" | "blue" | "purple";
  label?: string;
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className="w-full">
      {label ? (
        <div className="mb-2 flex justify-between gap-3 text-xs text-muted">
          <span>{label}</span>
          <span className="font-bold tabular-nums text-ink">{clamped}%</span>
        </div>
      ) : null}
      <div
        className="h-2.5 w-full overflow-hidden rounded-full bg-card-2"
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? "Progression"}
      >
        <div
          className={`h-full rounded-full transition-[width] duration-500 ${progressFills[color]}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}

const statTones = {
  accent: {
    icon: "text-accent bg-accent/10 ring-accent/20",
    bar: "bg-accent",
  },
  blue: {
    icon: "text-blue bg-blue/10 ring-blue/20",
    bar: "bg-blue",
  },
  purple: {
    icon: "text-purple bg-purple/10 ring-purple/20",
    bar: "bg-purple",
  },
};

export function StatCard({
  label,
  value,
  hint,
  icon,
  tone = "accent",
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon: ReactNode;
  tone?: "accent" | "blue" | "purple";
}) {
  const styles = statTones[tone];
  return (
    <div className="panel group relative overflow-hidden p-5 transition-transform duration-300 hover:-translate-y-1">
      <span className={`absolute inset-x-0 top-0 h-1 ${styles.bar}`} />
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted">{label}</p>
          <p className="mt-2 text-3xl font-extrabold tabular-nums tracking-tight text-ink">
            {value}
          </p>
          {hint ? <p className="mt-1 text-xs leading-5 text-muted">{hint}</p> : null}
        </div>
        <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ring-1 ${styles.icon}`}>
          {icon}
        </span>
      </div>
    </div>
  );
}

const badgeTones = {
  neutral: "border-border bg-card-2 text-muted",
  accent: "border-accent/25 bg-accent/10 text-accent",
  blue: "border-blue/25 bg-blue/10 text-blue",
  purple: "border-purple/25 bg-purple/10 text-purple",
  success: "border-accent/25 bg-accent/10 text-accent",
  danger: "border-red-400/30 bg-red-400/10 text-red-600 dark:text-red-300",
};

export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "accent" | "blue" | "purple" | "success" | "danger";
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold ${badgeTones[tone]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" aria-hidden="true" />
      {children}
    </span>
  );
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="panel-soft flex flex-col items-center justify-center rounded-[22px] border border-dashed px-6 py-14 text-center">
      <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-accent/10 text-accent">
        <LayersIcon />
      </span>
      <p className="font-bold text-ink">{title}</p>
      <p className="mt-2 max-w-md text-sm leading-6 text-muted">{text}</p>
    </div>
  );
}

function LayersIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m12 2 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 17 9 5 9-5" />
    </svg>
  );
}

export function Callout({
  title,
  children,
  tone = "info",
}: {
  title: string;
  children: ReactNode;
  tone?: "info" | "warning";
}) {
  const colors =
    tone === "warning"
      ? "border-l-purple bg-purple/5 text-purple"
      : "border-l-blue bg-blue/5 text-blue";
  return (
    <div className={`rounded-r-xl border border-l-4 border-border p-4 text-sm leading-6 ${colors}`}>
      <p className="mb-1 font-bold">{title}</p>
      <div className="text-muted">{children}</div>
    </div>
  );
}
