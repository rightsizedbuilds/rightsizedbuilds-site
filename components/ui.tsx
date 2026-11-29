import type { ReactNode } from "react";

export function Mark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <g stroke="var(--sel)" strokeWidth="3" fill="none" strokeLinecap="square">
        <path d="M4 10V4h6" />
        <path d="M22 4h6v6" />
        <path d="M28 22v6h-6" />
        <path d="M10 28H4v-6" />
      </g>
      <rect x="10" y="10" width="12" height="12" rx="1.5" fill="var(--ink)" />
    </svg>
  );
}

export function SectionHeader({
  n,
  label,
  right,
}: {
  n: string;
  label: string;
  right?: ReactNode;
}) {
  return (
    <div className="mono flex flex-wrap items-center gap-x-4 gap-y-3 text-[12px] tracking-[0.14em] text-muted uppercase">
      <span>
        <span className="text-sel">[{n}]</span> {label}
      </span>
      <span className="hidden h-px flex-1 bg-line sm:block" />
      {right}
    </div>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="mono inline-flex items-center rounded-md border border-line bg-card px-2.5 py-1 text-[11px] tracking-[0.08em] text-ink-2">
      {children}
    </span>
  );
}

export function ArrowUpRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M5 11 11 5M6 5h5v5" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
