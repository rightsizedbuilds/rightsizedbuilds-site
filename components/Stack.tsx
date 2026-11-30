"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { LAYERS, VIDEOS, YOUTUBE_URL } from "@/lib/content";
import { ArrowUpRight, SectionHeader, Tag } from "./ui";

/* Tiny visuals printed on each plane */
function Visual({ id }: { id: string }) {
  const row = "mono flex items-center gap-2 text-[10px] text-ink-2";
  switch (id) {
    case "code":
      return (
        <div className="mono space-y-1 text-[10px] leading-tight text-ink-2">
          <div><span className="text-sel">export default</span> function Page() {"{"}</div>
          <div className="pl-3"><span className="text-sel">return</span> &lt;<span className="text-claude">Hero</span> /&gt;</div>
          <div>{"}"}</div>
          <div className="pt-1 text-muted">.gitignore → node_modules · .next · .env*</div>
        </div>
      );
    case "github":
      return (
        <div className="space-y-1.5">
          <div className={row}><span className="font-semibold text-ink">rightsizedbuilds / rightsizedbuilds-site</span></div>
          {["app/", "components/", "package.json"].map((f) => (
            <div key={f} className={row}><span className="text-muted">▸</span>{f}<span className="ml-auto text-muted">2 min ago</span></div>
          ))}
        </div>
      );
    case "vercel":
      return (
        <div className="space-y-1.5">
          <div className={row}><span className="text-ink">▲</span> Deployments</div>
          <div className={row}><span className="h-1.5 w-1.5 rounded-full bg-ok" /> Ready · main · Production<span className="ml-auto text-muted">48s</span></div>
          <div className={row}><span className="h-1.5 w-1.5 rounded-full bg-ok" /> Ready · main<span className="ml-auto text-muted">1d</span></div>
        </div>
      );
    case "domain":
      return (
        <div className="mono grid grid-cols-[auto_auto_1fr] gap-x-3 gap-y-1 text-[10px] text-ink-2">
          <span className="text-muted">TYPE</span><span className="text-muted">NAME</span><span className="text-muted">PROXY</span>
          <span>A</span><span>@</span><span>☁ DNS only</span>
          <span>CNAME</span><span>www</span><span>☁ DNS only</span>
        </div>
      );
    case "https":
      return (
        <div className="space-y-1.5">
          <div className="mono flex items-center gap-2 rounded-md bg-paper px-2 py-1 text-[10px]">🔒 https://rightsizedbuilds.com</div>
          <div className={row}><span className="text-ok">✓</span> Certificate valid · auto-renews</div>
        </div>
      );
    case "google":
      return (
        <div className="space-y-0.5">
          <div className="mono text-[9px] text-muted">rightsizedbuilds.com</div>
          <div className="text-[12px] font-medium text-[#1a0dab]">Right-Sized Builds</div>
          <div className="text-[10px] text-ink-2">Build real projects with Claude Code, and ship them properly…</div>
        </div>
      );
    case "safety":
      return (
        <div className="space-y-1">
          <div className={row}><span className="text-ok">✓</span> .env not in the repo</div>
          <div className={row}><span className="text-ok">✓</span> no keys in client code</div>
          <div className={row}><span className="text-claude">◐</span> server-side checks</div>
        </div>
      );
    default:
      return null;
  }
}

/* One-line summary printed on the visible front edge of each exploded plane */
function Strip({ id }: { id: string }) {
  const dot = (c: string) => <span className={`inline-block h-2 w-2 shrink-0 rounded-full ${c}`} />;
  switch (id) {
    case "code":
      return <><span className="text-sel">app/page.tsx</span><span className="text-muted">·</span><span>.gitignore</span><span className="text-ok">✓ node_modules .next .env*</span></>;
    case "github":
      return <><span className="font-semibold text-ink">rightsizedbuilds-site</span><span className="text-muted">·</span><span>⎇ main</span><span className="text-muted">· pushed 2 min ago</span></>;
    case "vercel":
      return <><span className="text-ink">▲</span>{dot("bg-ok")}<span>Ready · Production</span><span className="text-muted">· built in 48s</span></>;
    case "domain":
      return <><span>A @</span><span className="text-muted">→</span><span>CNAME www</span><span className="text-muted">·</span><span className="text-ok">☁ DNS only</span></>;
    case "https":
      return <><span>🔒 https://rightsizedbuilds.com</span><span className="text-ok">✓ cert auto-renews</span></>;
    case "google":
      return <><span className="font-semibold text-[#4285f4]">G</span><span className="text-[#1a0dab]">Right-Sized Builds</span><span className="text-muted">· rightsizedbuilds.com</span></>;
    case "safety":
      return <><span className="text-ok">✓ no keys in git</span><span className="text-ok">✓ no secrets in the browser</span><span className="text-claude">◐ server checks</span></>;
    default:
      return null;
  }
}

function SiteCard() {
  return (
    <div className="flex h-full flex-col p-[6%]">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold">
        <span className="h-2.5 w-2.5 rounded-sm bg-ink" /> Right-Sized Builds
        <span className="mono ml-auto text-[9px] font-normal text-muted">Stack · Videos · Rules</span>
      </div>
      <div className="mt-auto">
        <div className="text-[clamp(1.4rem,3vw,2.6rem)] leading-[0.95] font-semibold tracking-[-0.05em]">Right-Sized Builds</div>
        <div className="mt-2 max-w-[80%] text-[11px] text-ink-2">Build real projects with Claude Code, and ship them properly.</div>
        <div className="mt-3 inline-flex rounded-md bg-ink px-2.5 py-1 text-[10px] text-paper">See what&apos;s under a live site</div>
      </div>
    </div>
  );
}

export default function Stack() {
  const ref = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const [exploded, setExploded] = useState(false); // label text only
  const [settled, setSettled] = useState(false); // fully exploded: layers take hover/clicks
  const [sel, setSel] = useState("domain");
  const [video, setVideo] = useState("01");

  // Scroll drives a target; a rAF loop eases toward it and writes a CSS variable.
  // No React re-render per frame, so the motion stays smooth.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 1024px)");
    let target = reduce ? 1 : 0;
    let cur = target;
    let raf = 0;
    let lastExploded = false;
    let lastSettled = false;

    const measure = () => {
      if (reduce) return;
      const vh = window.innerHeight;
      const pin = pinRef.current;
      if (pin && desktop.matches) {
        const r = pin.getBoundingClientRect();
        const raw = -r.top / Math.max(1, r.height - vh);
        target = Math.max(0, Math.min(1, (raw - 0.12) / 0.55));
      } else if (ref.current) {
        const r = ref.current.getBoundingClientRect();
        target = Math.max(0, Math.min(1, (vh * 0.75 - r.top) / (vh * 0.5)));
      }
    };

    const write = () => {
      const e = cur * cur * (3 - 2 * cur);
      const v = e.toFixed(4);
      sceneRef.current?.style.setProperty("--e", v);
      listRef.current?.style.setProperty("--e", v);
      const ex = e > 0.5;
      const st = e > 0.97;
      if (ex !== lastExploded) setExploded((lastExploded = ex));
      if (st !== lastSettled) setSettled((lastSettled = st));
    };

    const tick = () => {
      const d = target - cur;
      cur = Math.abs(d) < 0.0008 ? target : cur + d * 0.12;
      write();
      raf = cur === target ? 0 : requestAnimationFrame(tick);
    };
    const kick = () => {
      measure();
      if (!raf) raf = requestAnimationFrame(tick);
    };

    measure();
    cur = target;
    raf = requestAnimationFrame(() => {
      raf = 0;
      write();
    });
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => {
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      cancelAnimationFrame(raf);
    };
  }, []);

  const current = LAYERS.find((l) => l.id === sel) ?? LAYERS[0];
  const vid = VIDEOS.find((v) => v.n === video) ?? VIDEOS[0];
  const lit = new Set(vid.layers);

  const pickVideo = (n: string) => {
    setVideo(n);
    const v = VIDEOS.find((x) => x.n === n);
    if (v) setSel(v.layers[v.layers.length - 1]);
  };
  const pickLayer = (id: string) => {
    setSel(id);
    const l = LAYERS.find((x) => x.id === id);
    if (l) setVideo(l.video);
  };

  const planes: { id: string; label: string; body: ReactNode }[] = [
    ...LAYERS.map((l, i) => ({
      id: l.id,
      label: `${String(i + 1).padStart(2, "0")} ${l.name}`,
      body: <Visual id={l.id} />,
    })),
  ];

  return (
    <section id="stack" aria-labelledby="stack-title" className="canvas-dots scroll-mt-4 border-t border-line px-4 py-16 sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-[1360px]">
        <SectionHeader
          n="02"
          label="The stack"
          right={
            <div role="tablist" aria-label="Filter by video" className="flex flex-wrap gap-1.5">
              {VIDEOS.map((v) => (
                <button
                  key={v.n}
                  role="tab"
                  aria-selected={video === v.n}
                  onClick={() => pickVideo(v.n)}
                  className={`min-h-9 rounded-lg px-3 text-[11px] tracking-[0.12em] transition ${
                    video === v.n ? "bg-ink text-paper" : "text-ink-2 hover:bg-card"
                  }`}
                >
                  {v.n} {v.slug.split("-")[1].toUpperCase()}
                </button>
              ))}
            </div>
          }
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <h2 id="stack-title" className="text-[clamp(1.6rem,3vw,2.2rem)] leading-tight font-semibold tracking-[-0.03em]">
            What&apos;s actually under a live website.
          </h2>
          <p className="text-[17px] leading-relaxed text-ink-2 lg:text-[19px]">
            Claude Code writes the code. Everything underneath it is what this channel is about, and each layer gets its own video.
          </p>
        </div>

        <div ref={pinRef} className="relative mt-12 lg:h-[260vh]">
        <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center">
        <div className="grid w-full items-start gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-14">
          {/* Left: selected layer */}
          <div>
            <div className="mono text-[12px] tracking-[0.08em] text-muted">
              Video {current.video} · Layer {String(LAYERS.indexOf(current) + 1).padStart(2, "0")}
            </div>
            <h3 className="mt-3 flex min-h-[1.9em] items-end text-[clamp(2.6rem,6vw,5rem)] leading-[0.95] font-semibold tracking-[-0.05em]">{current.name}</h3>
            <p className="mt-5 min-h-[5.2em] max-w-[34rem] text-[18px] leading-relaxed text-ink-2 sm:text-[20px]">{current.blurb}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {current.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
            <a
              href={VIDEOS.find((v) => v.n === current.video)?.url ?? YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-xl bg-ink px-6 text-[16px] font-medium text-paper transition hover:bg-ink-2"
            >
              {VIDEOS.find((v) => v.n === current.video)?.url ? `Watch Video ${current.video}` : `Video ${current.video} · coming soon`} <ArrowUpRight />
            </a>

            <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Layers">
              {LAYERS.map((l, i) => (
                <button
                  key={l.id}
                  onClick={() => pickLayer(l.id)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && pickLayer(l.id)}
                  aria-pressed={sel === l.id}
                  className={`mono min-h-9 rounded-lg px-3 text-[12px] transition ${
                    sel === l.id ? "bg-sel text-white" : lit.has(l.id) ? "bg-card text-ink-2 hover:bg-sel-tint" : "bg-card/60 text-muted hover:bg-sel-tint"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")} {l.short}
                </button>
              ))}
            </div>
          </div>

          {/* Right: exploded scene (desktop) */}
          <div ref={ref} className="relative">
            <div className="mono mb-3 text-[12px] text-muted">
              <span className="text-sel">#</span> rightsizedbuilds.com · {exploded ? "exploded view" : "live site"}
            </div>

            <div className="relative hidden h-[min(68vh,620px)] lg:block" style={{ perspective: "1800px" }}>
              <div
                ref={sceneRef}
                className="absolute inset-x-[8%] top-[6%] aspect-[16/10] will-change-transform"
                style={{
                  transformStyle: "preserve-3d",
                  transform:
                    "translateY(calc(var(--e, 0) * 8%)) scale(calc(1 - var(--e, 0) * 0.2)) rotateX(calc(var(--e, 0) * 56deg)) rotateZ(calc(var(--e, 0) * -38deg))",
                }}
              >
                {planes.map((pl, i) => {
                  const z = (i - planes.length) * 62;
                  const on = sel === pl.id;
                  const dim = !lit.has(pl.id) && !on;
                  return (
                    <button
                      key={pl.id}
                      type="button"
                      onClick={() => pickLayer(pl.id)}
                      onPointerEnter={(e) => e.pointerType === "mouse" && settled && pickLayer(pl.id)}
                      aria-label={`Layer ${pl.label}`}
                      tabIndex={settled ? 0 : -1}
                      className={`absolute inset-0 rounded-2xl border text-left transition-[opacity,border-color,background-color] duration-300 ${
                        on ? "border-sel bg-card/95 shadow-[0_0_0_1px_var(--sel)]" : "border-sel/35 bg-card/70"
                      } ${dim ? "opacity-40" : "opacity-100"}`}
                      style={{
                        // Geometry depends only on scroll, never on hover/selection,
                        // so hovering can't move a layer out from under the pointer.
                        transform: `translateZ(calc(var(--e, 0) * ${z}px))`,
                        pointerEvents: settled ? "auto" : "none",
                      }}
                    >
                      <span
                        className="mono absolute inset-x-[4%] bottom-[3.5%] flex items-center gap-2.5 overflow-hidden text-[13px] whitespace-nowrap text-ink-2"
                        style={{ opacity: "clamp(0, calc(var(--e, 0) * 1.6 - 0.6), 1)", visibility: exploded ? "visible" : "hidden" }}
                      >
                        <span className={`shrink-0 rounded-md px-2 py-0.5 text-[12px] ${on ? "bg-ink text-paper" : "bg-sel text-white"}`}>
                          {pl.label}
                        </span>
                        <Strip id={pl.id} />
                      </span>
                    </button>
                  );
                })}
                {/* Top: the live site */}
                <div
                  className="absolute inset-0 overflow-hidden rounded-2xl border border-line bg-card shadow-[0_40px_80px_-40px_rgba(14,17,22,0.45)]"
                  style={{ transform: "translateZ(calc(var(--e, 0) * 40px))" }}
                >
                  <SiteCard />
                </div>
              </div>
            </div>

            {/* Mobile / tablet: stacked cards */}
            <div className="lg:hidden">
              <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-card shadow-[0_30px_60px_-35px_rgba(14,17,22,0.45)]">
                <SiteCard />
              </div>
              <ol ref={listRef} className="mt-4 space-y-2">
                {LAYERS.map((l, i) => (
                  <li key={l.id} style={{ marginLeft: `calc(${Math.min(i, 6) * 6}px * (1 - var(--e, 0)))` }}>
                    <button
                      onClick={() => pickLayer(l.id)}
                      aria-pressed={sel === l.id}
                      className={`grid w-full grid-cols-[auto_1fr] items-start gap-3 rounded-xl border p-3 text-left transition ${
                        sel === l.id ? "border-sel bg-card" : "border-line bg-card/70"
                      } ${lit.has(l.id) || sel === l.id ? "" : "opacity-60"}`}
                    >
                      <span className={`mono rounded-md px-2 py-0.5 text-[11px] ${sel === l.id ? "bg-ink text-paper" : "bg-sel text-white"}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>
                        <span className="block text-[15px] font-semibold">{l.name}</span>
                        <span className="mt-2 block">
                          <Visual id={l.id} />
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
        </div>
        </div>
      </div>
    </section>
  );
}
