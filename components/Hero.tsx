"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { VIDEO_01_URL, YOUTUBE_URL } from "@/lib/content";
import { ArrowUpRight, Mark } from "./ui";

const TITLE = "Right-Sized Builds";
const DONE = 5;

type Box = { name: string; x: number; y: number; w: number; h: number };

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

function readSeen() {
  try {
    return window.localStorage.getItem("rsb-built") === "1";
  } catch {
    return false;
  }
}
function writeSeen() {
  try {
    window.localStorage.setItem("rsb-built", "1");
  } catch {
    /* storage unavailable: fine */
  }
}

/* A block that shows as a dashed skeleton until the build reaches `at`. */
function Block({
  phase,
  at,
  label,
  id,
  hl,
  className = "",
  children,
}: {
  phase: number;
  at: number;
  label: string;
  id: string;
  hl: string | null;
  className?: string;
  children: ReactNode;
}) {
  const filled = phase >= at;
  const skeleton = phase >= 1 && !filled;
  return (
    <div className={`relative ${className}`} data-inspect={label} data-layer={id}>
      <div
        className={`build-fill ${filled ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"}`}
      >
        {children}
      </div>
      <div
        aria-hidden="true"
        className={`build-skel pointer-events-none absolute -inset-1 rounded-lg border border-dashed border-sel/60 bg-sel-tint/40 ${
          skeleton ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <span className="mono absolute -top-2.5 left-2 bg-paper px-1 text-[10px] text-sel">{label}</span>
      </div>
      {hl === id && (
        <div aria-hidden="true" className="pointer-events-none absolute -inset-1.5 rounded-lg ring-2 ring-sel" />
      )}
    </div>
  );
}

const CODE: ReactNode[] = [
  <><span className="text-sel">export default</span> <span className="text-claude">function</span> Hero() {"{"}</>,
  <>&nbsp;&nbsp;<span className="text-sel">return</span> (</>,
  <>&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-claude">h1</span> className=<span className="text-ok">&quot;text-[clamp(3rem,11vw,10rem)]</span></>,
  <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-ok">font-semibold tracking-[-0.05em]&quot;</span>&gt;</>,
  <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Right-Sized Builds</>,
  <>&nbsp;&nbsp;&nbsp;&nbsp;&lt;/<span className="text-claude">h1</span>&gt;</>,
  <>&nbsp;&nbsp;);</>,
  <>{"}"} <span className="text-muted">{"// written by Claude Code, reviewed by you"}</span></>,
];

export default function Hero() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState(0);
  const [typed, setTyped] = useState(0);
  const [builtIn, setBuiltIn] = useState<string | null>(null);
  const [insp, setInsp] = useState<Box | null>(null);
  const [hl, setHl] = useState<string | null>(null);
  const [grid, setGrid] = useState(true);
  const [note, setNote] = useState(false);
  const [lens, setLens] = useState<{ x: number; y: number } | null>(null);
  const [measure, setMeasure] = useState<null | { l: number; r: number; t: number; b: number; box: Box; cw: number; ch: number }>(null);
  const [you, setYou] = useState<{ x: number; y: number } | null>(null);
  const [tab, setTab] = useState<"design" | "stack" | "cost">("design");
  const [run, setRun] = useState(0);
  const timers = useRef<number[]>([]);

  const boxOf = useCallback((el: Element, name: string): Box | null => {
    const c = canvasRef.current;
    if (!c) return null;
    const cr = c.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return { name, x: Math.round(r.left - cr.left), y: Math.round(r.top - cr.top), w: Math.round(r.width), h: Math.round(r.height) };
  }, []);

  const inspectTitle = useCallback(() => {
    if (titleRef.current) {
      const b = boxOf(titleRef.current, "Title / text");
      if (b) setInsp(b);
    }
  }, [boxOf]);

  // Build sequence
  useEffect(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fast = run === 0 && readSeen();
    const k = fast ? 0.3 : 1;
    const at = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms * k));
    if (reduce) {
      at(0, () => {
        setPhase(DONE);
        setTyped(TITLE.length);
        setBuiltIn("✓ built");
      });
      const ts0 = timers.current;
      return () => ts0.forEach(clearTimeout);
    }
    const t0 = performance.now();
    at(0, () => {
      setPhase(0);
      setTyped(0);
      setBuiltIn(null);
    });
    at(350, () => setPhase(1));
    at(800, () => setPhase(2));
    const typeStart = 850;
    const per = 38;
    for (let i = 1; i <= TITLE.length; i++) at(typeStart + i * per, () => setTyped(i));
    at(typeStart + TITLE.length * per + 150, () => setPhase(3));
    at(typeStart + TITLE.length * per + 650, () => setPhase(4));
    at(typeStart + TITLE.length * per + 1100, () => {
      setPhase(DONE);
      setBuiltIn(`✓ built in ${((performance.now() - t0) / 1000).toFixed(1)}s`);
      writeSeen();
    });
    const ts = timers.current;
    return () => ts.forEach(clearTimeout);
  }, [run]);

  // Default inspector target + keep it right on resize
  useIso(() => {
    if (phase < 2) return;
    inspectTitle();
    const ro = new ResizeObserver(() => inspectTitle());
    if (canvasRef.current) ro.observe(canvasRef.current);
    return () => ro.disconnect();
  }, [phase >= 2, inspectTitle]);

  // Touch devices: lens sweeps once across the title after the build
  useEffect(() => {
    if (phase !== DONE) return;
    if (!window.matchMedia("(hover: none)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = titleRef.current;
    if (!el) return;
    let raf = 0;
    const start = performance.now();
    const dur = 2600;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const r = el.getBoundingClientRect();
      const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      setLens({ x: r.width * (0.1 + 0.8 * e), y: r.height * 0.5 });
      if (p < 1) raf = requestAnimationFrame(step);
      else setTimeout(() => setLens(null), 300);
    };
    const d = window.setTimeout(() => (raf = requestAnimationFrame(step)), 500);
    return () => {
      clearTimeout(d);
      cancelAnimationFrame(raf);
    };
  }, [phase]);

  const onCanvasMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const c = canvasRef.current;
    if (!c) return;
    const cr = c.getBoundingClientRect();
    setYou({ x: e.clientX - cr.left, y: e.clientY - cr.top });
    const t = (e.target as Element).closest("[data-inspect]");
    if (t && phase >= 2) {
      const b = boxOf(t, t.getAttribute("data-inspect") || "Element");
      if (b) setInsp(b);
    }
  };

  const onTitleMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || phase < 3) return;
    const el = titleRef.current;
    const c = canvasRef.current;
    if (!el || !c) return;
    const r = el.getBoundingClientRect();
    setLens({ x: e.clientX - r.left, y: e.clientY - r.top });
    const b = boxOf(el, "Title / text");
    if (b) {
      setMeasure({
        box: b,
        l: b.x,
        r: Math.round(c.clientWidth - b.x - b.w),
        t: b.y,
        b: Math.round(c.clientHeight - b.y - b.h),
        cw: c.clientWidth,
        ch: c.clientHeight,
      });
    }
  };

  const replay = () => setRun((n) => n + 1);

  const layers: { id: string; icon: string; label: string; href?: string; depth?: number }[] = [
    { id: "home", icon: "#", label: "Home · Desktop" },
    { id: "title", icon: "T", label: "Right-Sized Builds", depth: 1 },
    { id: "statement", icon: "¶", label: "Statement", depth: 1 },
    { id: "button", icon: "◇", label: "Button", depth: 1 },
    { id: "deploy", icon: "▣", label: "first-deploy.png", depth: 1 },
    { id: "building", icon: "◇", label: "Just published", depth: 1 },
    { id: "comment", icon: "◌", label: "Comment: Claude", depth: 1 },
    { id: "s-stack", icon: "▤", label: "The stack", href: "#stack" },
    { id: "s-videos", icon: "▤", label: "Videos", href: "#videos" },
    { id: "s-who", icon: "▤", label: "Who it's for", href: "#who" },
    { id: "s-rules", icon: "▤", label: "The rules", href: "#rules" },
  ];

  return (
    <section aria-label="Introduction" className="relative">
      {/* Top bar */}
      <header className="relative z-20 flex items-center justify-between gap-3 border-b border-line bg-paper/90 px-4 py-3 backdrop-blur sm:px-6 lg:px-8">
        <a href="#" className="flex min-w-0 items-center gap-2.5">
          <Mark />
          <span className="truncate text-[15px] font-semibold tracking-tight sm:text-[17px]">Right-Sized Builds</span>
          <span className="hidden text-[15px] text-muted sm:inline sm:text-[17px]">/ Live build</span>
        </a>
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="mono hidden items-center gap-2 rounded-full border border-line bg-card px-3 py-1.5 text-[11px] text-ink-2 md:flex">
            <span className={`h-1.5 w-1.5 rounded-full ${phase === DONE ? "bg-ok" : "bg-claude animate-pulse"}`} />
            {phase === DONE ? "deployed · rightsizedbuilds.com" : "building…"}
          </span>
          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-ink px-4 text-[14px] font-medium text-paper transition hover:bg-ink-2"
          >
            YouTube <ArrowUpRight />
          </a>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[28px_1fr] lg:grid-rows-[28px_1fr]">
        {/* Ruler corner + rulers (desktop) */}
        <div className="hidden border-b border-r border-line bg-paper lg:block" />
        <div className="ruler-x relative hidden overflow-hidden border-b border-line bg-paper lg:block" aria-hidden="true">
          {insp && phase >= 2 && (
            <div className="absolute inset-y-0 bg-sel-tint transition-all duration-200" style={{ left: insp.x, width: insp.w }} />
          )}
          {Array.from({ length: 20 }, (_, i) => (
            <span key={i} className="mono absolute top-1 text-[10px] text-muted" style={{ left: (i + 1) * 100 + 3 }}>
              {(i + 1) * 100}
            </span>
          ))}
        </div>
        <div className="ruler-y relative hidden overflow-hidden border-r border-line bg-paper lg:block" aria-hidden="true">
          {insp && phase >= 2 && (
            <div className="absolute inset-x-0 bg-sel-tint transition-all duration-200" style={{ top: insp.y, height: insp.h }} />
          )}
          {Array.from({ length: 10 }, (_, i) => (
            <span
              key={i}
              className="mono absolute left-0.5 text-[10px] text-muted"
              style={{ top: (i + 1) * 100 + 4, writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            >
              {(i + 1) * 100}
            </span>
          ))}
        </div>

        {/* Canvas */}
        <div
          ref={canvasRef}
          onPointerMove={onCanvasMove}
          onPointerLeave={() => setYou(null)}
          className={`relative overflow-hidden px-4 pb-10 pt-6 sm:px-8 lg:px-10 xl:min-h-[960px] xl:pb-32 ${grid ? "canvas-dots" : ""}`}
        >
          {/* Breadcrumb */}
          <div className="mono flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-muted">
            <span>
              <span className="text-sel">#</span> app/page.tsx
            </span>
            <span aria-hidden="true">·</span>
            {phase === 0 ? (
              <span className="caret text-ink-2">&gt; build rightsizedbuilds.com</span>
            ) : builtIn ? (
              <span className="text-ok">{builtIn}</span>
            ) : (
              <span className="text-claude">building…</span>
            )}
            {insp && phase >= 2 && (
              <span className="hidden sm:inline">
                {insp.w} × {insp.h}
              </span>
            )}
          </div>

          {/* Stage */}
          <div className="mx-auto mt-10 max-w-[1240px] sm:mt-14 lg:mt-16">
            {/* Labels */}
            <Block phase={phase} at={2} label="Labels" id="labels" hl={hl}>
              <div className="mono flex flex-col gap-2 text-[11px] tracking-[0.14em] uppercase sm:flex-row sm:items-center sm:justify-between sm:text-[12px]">
                <span className="text-sel">◇ Claude Code · Build &amp; ship</span>
                <span className="text-ink-2">
                  <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-muted align-middle" />
                  No sponsors · Real projects
                </span>
              </div>
            </Block>

            {/* Title with selection box */}
            <div className="relative mt-5 sm:mt-6">
              <div
                ref={titleRef}
                data-inspect="Title / text"
                data-layer="title"
                onPointerMove={onTitleMove}
                onPointerLeave={() => {
                  setLens(null);
                  setMeasure(null);
                }}
                className="relative mx-auto w-fit max-w-full px-2 py-2 sm:px-4"
              >
                <h1 className="text-[clamp(2.9rem,14vw,6.5rem)] leading-[0.92] font-semibold tracking-[-0.055em] lg:whitespace-nowrap lg:text-[min(8.6vw,8.75rem)]">
                  <span>{TITLE.slice(0, typed)}</span>
                  <span className={phase >= 2 && typed < TITLE.length ? "caret" : ""} />
                  <span className="opacity-0" aria-hidden="true">
                    {TITLE.slice(typed)}
                  </span>
                </h1>

                {/* X-ray lens: the code behind the title */}
                {lens && (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 overflow-hidden rounded-sm bg-card"
                      style={{ clipPath: `circle(88px at ${lens.x}px ${lens.y}px)` }}
                    >
                      <div className="mono grid h-full grid-cols-1 gap-x-8 px-4 py-2 text-[11px] leading-[1.4] text-ink-2 sm:grid-cols-2 sm:text-[12px] lg:grid-cols-3">
                        {[0, 1, 2].map((col) => (
                          <div key={col} className={`flex flex-col justify-center overflow-hidden ${col > 0 ? "hidden sm:flex" : ""} ${col > 1 ? "sm:hidden lg:flex" : ""}`}>
                            {CODE.map((line, i) => (
                              <div key={i} className="whitespace-nowrap">
                                {line}
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute h-[176px] w-[176px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-sel"
                      style={{ left: lens.x, top: lens.y }}
                    />
                  </>
                )}

                {/* Selection frame */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 border-[1.5px] border-sel transition-opacity duration-300 ${
                    phase >= 2 ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {[
                    "-left-[5px] -top-[5px]",
                    "left-1/2 -top-[5px] -translate-x-1/2",
                    "-right-[5px] -top-[5px]",
                    "-left-[5px] top-1/2 -translate-y-1/2",
                    "-right-[5px] top-1/2 -translate-y-1/2",
                    "-left-[5px] -bottom-[5px]",
                    "left-1/2 -bottom-[5px] -translate-x-1/2",
                    "-right-[5px] -bottom-[5px]",
                  ].map((p) => (
                    <span key={p} className={`absolute h-[9px] w-[9px] border-[1.5px] border-sel bg-card ${p}`} />
                  ))}
                  {insp && insp.name === "Title / text" && (
                    <span className="mono absolute -bottom-9 left-1/2 -translate-x-1/2 rounded-md bg-sel px-2 py-0.5 text-[11px] whitespace-nowrap text-white">
                      {insp.w} × {insp.h}
                    </span>
                  )}
                </div>

                {/* Comment pin */}
                <button
                  type="button"
                  onClick={() => setNote((v) => !v)}
                  className={`absolute -top-4 right-[8%] z-10 flex h-9 w-9 items-center justify-center rounded-full rounded-bl-none bg-claude text-[13px] font-semibold text-white shadow-lg transition duration-500 ${
                    phase >= 4 ? "scale-100 opacity-100" : "scale-50 opacity-0"
                  }`}
                >
                  C
                  <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-ink text-[9px]">1</span>
                  <span className="sr-only"> comment from Claude</span>
                </button>
                {note && (
                  <div className="absolute bottom-full right-0 z-20 mb-6 w-64 rounded-xl border border-line bg-card p-3 text-left text-[13px] shadow-xl">
                    <div className="mono mb-1 text-[11px] text-claude">Claude · just now</div>
                    Checked the project for API keys and secrets. None found ✓. <span className="text-muted">.env* is in .gitignore.</span>
                  </div>
                )}

                {/* Sparkles */}
                <svg
                  aria-hidden="true"
                  className={`spark absolute -right-12 top-2 hidden h-14 w-14 transition-opacity duration-700 sm:block ${phase >= 4 ? "opacity-100" : "opacity-0"}`}
                  viewBox="0 0 48 48"
                >
                  <path d="M30 6c1 7 4 10 11 11-7 1-10 4-11 11-1-7-4-10-11-11 7-1 10-4 11-11Z" fill="none" stroke="var(--claude)" strokeWidth="2" />
                  <path d="M10 30c.6 4 2.4 5.8 6.4 6.4-4 .6-5.8 2.4-6.4 6.4-.6-4-2.4-5.8-6.4-6.4 4-.6 5.8-2.4 6.4-6.4Z" fill="var(--claude)" />
                </svg>
              </div>
            </div>

            {/* Statement */}
            <Block phase={phase} at={3} label="Statement" id="statement" hl={hl} className="mx-auto mt-14 max-w-[880px] sm:mt-16">
              <p className="text-center text-[clamp(1.25rem,2.6vw,2.4rem)] leading-[1.18] font-medium tracking-[-0.02em] text-ink">
                Build real projects with Claude Code, and ship them properly. The steps most tutorials skip:
                <span className="text-muted"> security, hosting, costs, and what the AI gets wrong.</span>
              </p>
            </Block>

            {/* CTA */}
            <div className="mt-9 flex flex-col items-center gap-4">
              <Block phase={phase} at={3} label="Button" id="button" hl={hl}>
                <a
                  href="#stack"
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-ink px-6 text-[16px] font-medium text-paper transition hover:-translate-y-0.5 hover:bg-ink-2"
                >
                  See what&apos;s under a live site
                  <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M4 4 12 12M12 6v6H6" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                  </svg>
                </a>
              </Block>
              <a href={VIDEO_01_URL} target="_blank" rel="noopener noreferrer" className="mono text-[12px] text-muted underline-offset-4 hover:text-sel hover:underline">Video 01 is out: watch it on YouTube ↗</a>
            </div>

            {/* Lower row: tile + building card (mobile/tablet: panels follow) */}
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mx-auto lg:max-w-[640px] lg:gap-8">
              <Block phase={phase} at={4} label="first-deploy.png" id="deploy" hl={hl}>
                <div className="mono mb-2 text-[11px] text-muted">▣ first-deploy.png</div>
                <div className="overflow-hidden rounded-lg border border-line bg-card shadow-[0_18px_40px_-24px_rgba(14,17,22,0.35)] lg:-rotate-2">
                  <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
                    <span className="h-2 w-2 rounded-full bg-[#f87171]" />
                    <span className="h-2 w-2 rounded-full bg-[#fbbf24]" />
                    <span className="h-2 w-2 rounded-full bg-[#34d399]" />
                    <span className="mono ml-2 truncate rounded bg-paper px-2 py-0.5 text-[10px] text-ink-2">🔒 rightsizedbuilds.com</span>
                  </div>
                  <div className="p-4">
                    <div className="mono text-[10px] text-ok">● Ready · Production</div>
                    <div className="mt-2 text-[15px] font-semibold tracking-tight">Congratulations!</div>
                    <div className="text-[12px] text-muted">You just deployed a new project.</div>
                    <div className="mt-3 grid grid-cols-3 gap-1.5">
                      <div className="h-8 rounded bg-sel-tint" />
                      <div className="h-8 rounded bg-paper" />
                      <div className="h-8 rounded bg-paper" />
                    </div>
                  </div>
                </div>
              </Block>

              <Block phase={phase} at={4} label="Just published" id="building" hl={hl}>
                <div className="mono mb-2 text-[11px] text-sel">◇ Just published</div>
                <div className="rounded-2xl border border-line bg-card p-4 shadow-[0_18px_40px_-24px_rgba(14,17,22,0.35)]">
                  <div className="flex items-center gap-2 text-[12px] text-ink-2">
                    <span className="h-3.5 w-3.5 rounded bg-ink" /> Video 01
                  </div>
                  <div className="mt-2 text-[20px] leading-tight font-semibold tracking-tight">Deploy to your own domain</div>
                  <div className="mono mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[11px]">
                    <span className="text-ok">✓ script</span>
                    <span className="text-ok">✓ record</span>
                    <span className="text-ok">✓ publish</span>
                  </div>
                  <div className="mt-3 flex h-10 items-end gap-1" aria-hidden="true">
                    {[30, 45, 38, 60, 52, 70, 64, 100].map((h, i) => (
                      <span key={i} className={`flex-1 rounded-sm ${i === 7 ? "bg-sel" : "bg-line"}`} style={{ height: `${h}%` }} />
                    ))}
                  </div>
                  <a
                    href={VIDEO_01_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-sel text-[14px] font-medium text-white transition hover:brightness-110"
                  >
                    Watch Video 01 <ArrowUpRight />
                  </a>
                </div>
              </Block>
            </div>
          </div>

          {/* Layers panel */}
          <div
            className={`build-fill mt-10 rounded-2xl border border-line bg-card shadow-[0_24px_50px_-30px_rgba(14,17,22,0.4)] xl:absolute xl:bottom-10 xl:left-10 xl:mt-0 xl:w-[250px] ${
              phase >= 4 ? "opacity-100" : "opacity-0"
            }`}
            data-inspect="Layers panel"
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-3 text-[13px]">
              <span className="font-semibold">
                Layers <span className="ml-2 font-normal text-muted">Assets</span>
              </span>
              <span className="text-[11px] text-muted">Home</span>
            </div>
            <ul className="grid grid-cols-2 gap-x-2 px-2 py-2 text-[13px] sm:grid-cols-3 xl:block">
              {layers.map((l) => {
                const inner = (
                  <>
                    <span className="mono w-4 text-center text-[11px] text-muted">{l.icon}</span>
                    <span className="truncate">{l.label}</span>
                  </>
                );
                const cls = `flex min-h-9 w-full items-center gap-2 rounded-md px-2 text-left transition hover:bg-sel-tint ${
                  l.depth ? "xl:pl-6" : ""
                } ${hl === l.id ? "bg-sel-tint text-sel" : "text-ink-2"}`;
                return (
                  <li key={l.id} onPointerEnter={() => setHl(l.id)} onPointerLeave={() => setHl(null)}>
                    {l.href ? (
                      <a href={l.href} className={cls}>
                        {inner}
                      </a>
                    ) : (
                      <button type="button" className={cls} onFocus={() => setHl(l.id)} onBlur={() => setHl(null)}>
                        {inner}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Inspector */}
          <div
            className={`build-fill mt-6 rounded-2xl border border-line bg-card shadow-[0_24px_50px_-30px_rgba(14,17,22,0.4)] xl:absolute xl:bottom-10 xl:right-10 xl:mt-0 xl:w-[290px] ${
              phase >= 4 ? "opacity-100" : "opacity-0"
            }`}
          >
            <div role="tablist" aria-label="Inspector" className="flex gap-4 border-b border-line px-4 py-3 text-[13px]">
              {(["design", "stack", "cost"] as const).map((t) => (
                <button
                  key={t}
                  role="tab"
                  aria-selected={tab === t}
                  onClick={() => setTab(t)}
                  className={`min-h-6 capitalize ${tab === t ? "font-semibold text-ink" : "text-muted hover:text-ink-2"}`}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="p-4 text-[13px]">
              {tab === "design" && (
                <>
                  <div className="text-ink-2">{insp?.name ?? "Title / text"}</div>
                  <div className="mono mt-2 grid grid-cols-2 gap-2 text-[12px]">
                    {(
                      [
                        ["X", insp?.x],
                        ["Y", insp?.y],
                        ["W", insp?.w],
                        ["H", insp?.h],
                      ] as const
                    ).map(([k, v]) => (
                      <div key={k} className="flex items-center gap-2 rounded-md bg-paper px-2.5 py-2">
                        <span className="text-muted">{k}</span>
                        <span className="tabular-nums">{v ?? "—"}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 flex justify-between text-ink-2">
                    <span>Geist</span>
                    <span>Semibold</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="h-4 w-4 rounded bg-ink" />
                    <span className="mono text-[12px]">#0E1116</span>
                    <span className="mono ml-auto text-[12px] text-muted">100%</span>
                  </div>
                </>
              )}
              {tab === "stack" && (
                <dl className="mono grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-[12px]">
                  <dt className="text-muted">code</dt><dd>Next.js · Claude Code</dd>
                  <dt className="text-muted">repo</dt><dd>GitHub</dd>
                  <dt className="text-muted">host</dt><dd>Vercel (Hobby)</dd>
                  <dt className="text-muted">domain</dt><dd>Cloudflare, DNS only</dd>
                  <dt className="text-muted">https</dt><dd className="text-ok">automatic ✓</dd>
                </dl>
              )}
              {tab === "cost" && (
                <dl className="mono grid grid-cols-[1fr_auto] gap-y-2 text-[12px]">
                  <dt className="text-muted">domain</dt><dd>~$10 / yr</dd>
                  <dt className="text-muted">hosting</dt><dd>$0</dd>
                  <dt className="text-muted">https</dt><dd>$0</dd>
                  <dt className="border-t border-line pt-2 font-semibold">total</dt>
                  <dd className="border-t border-line pt-2 font-semibold text-sel">~$10 / yr</dd>
                </dl>
              )}
            </div>
          </div>

          {/* Toolbar */}
          <div
            className={`build-fill mx-auto mt-6 flex w-fit items-center gap-1 rounded-2xl border border-line bg-card p-1.5 shadow-[0_18px_40px_-24px_rgba(14,17,22,0.4)] xl:absolute xl:bottom-10 xl:left-1/2 xl:mt-0 xl:-translate-x-1/2 ${
              phase >= 4 ? "opacity-100" : "opacity-0"
            }`}
          >
            <ToolBtn label="Select" active>
              <path d="M5 3l12 6-5 1.5L9.5 16z" fill="currentColor" />
            </ToolBtn>
            <ToolBtn label={grid ? "Hide grid" : "Show grid"} onClick={() => setGrid((g) => !g)} active={false}>
              <path d="M7 3v14M13 3v14M3 7h14M3 13h14" stroke="currentColor" strokeWidth="1.6" fill="none" />
            </ToolBtn>
            <ToolBtn label="Replay the build" onClick={replay}>
              <path d="M4 10a6 6 0 1 0 2-4.5M4 3v3.5h3.5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
            </ToolBtn>
            <ToolBtn label="Show Claude's comment" onClick={() => setNote((v) => !v)}>
              <path d="M10 3a7 7 0 1 1-6.1 10.4L3 17l3.6-.9A7 7 0 0 1 10 3Z" stroke="currentColor" strokeWidth="1.6" fill="none" />
            </ToolBtn>
            <span className="mono px-2 text-[12px] text-ink-2">100%</span>
          </div>

          {/* Measurements (desktop hover) */}
          {measure && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
              <Measure x1={0} y1={measure.box.y + measure.box.h / 2} x2={measure.box.x} y2={measure.box.y + measure.box.h / 2} v={measure.l} />
              <Measure
                x1={measure.box.x + measure.box.w}
                y1={measure.box.y + measure.box.h / 2}
                x2={measure.cw}
                y2={measure.box.y + measure.box.h / 2}
                v={measure.r}
              />
              <Measure x1={measure.box.x + measure.box.w / 2} y1={0} x2={measure.box.x + measure.box.w / 2} y2={measure.box.y} v={measure.t} />
            </div>
          )}

          {/* Claude cursor */}
          <div
            aria-hidden="true"
            className={`claude-cursor pointer-events-none absolute inset-0 hidden transition-opacity duration-700 lg:block ${phase === DONE ? "opacity-100" : "opacity-0"}`}
          >
            <div className="absolute left-0 top-0">
              <svg width="18" height="18" viewBox="0 0 18 18">
                <path d="M2 1.5 15 7.5 9 9.2 6.8 15.5Z" fill="var(--claude)" stroke="white" strokeWidth="1.2" />
              </svg>
              <span className="ml-3 rounded-md bg-claude px-2 py-0.5 text-[12px] font-medium text-white">Claude</span>
            </div>
          </div>

          {/* You tag that follows the real pointer */}
          {you && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute z-30 hidden rounded-md bg-sel px-2 py-0.5 text-[12px] font-medium text-white lg:block"
              style={{ left: you.x + 14, top: you.y + 16 }}
            >
              You
            </span>
          )}
        </div>
      </div>
    </section>
  );
}

function ToolBtn({
  label,
  onClick,
  active = false,
  children,
}: {
  label: string;
  onClick?: () => void;
  active?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`flex h-11 w-11 items-center justify-center rounded-xl transition ${
        active ? "bg-sel text-white" : "text-ink-2 hover:bg-paper"
      }`}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
        {children}
      </svg>
    </button>
  );
}

function Measure({ x1, y1, x2, y2, v }: { x1: number; y1: number; x2: number; y2: number; v: number }) {
  const horizontal = y1 === y2;
  const left = Math.min(x1, x2);
  const top = Math.min(y1, y2);
  const w = Math.abs(x2 - x1);
  const h = Math.abs(y2 - y1);
  return (
    <div className="absolute" style={{ left, top, width: horizontal ? w : 1, height: horizontal ? 1 : h }}>
      <div className="absolute inset-0 bg-measure" />
      <span
        className="mono absolute rounded-md bg-measure px-1.5 py-0.5 text-[11px] text-white"
        style={
          horizontal
            ? { left: "50%", top: -11, transform: "translateX(-50%)" }
            : { top: "50%", left: -16, transform: "translateY(-50%)" }
        }
      >
        {v}
      </span>
    </div>
  );
}
