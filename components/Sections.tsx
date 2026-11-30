import { AUDIENCE, LAYERS, RULES, VIDEOS, YOUTUBE_URL } from "@/lib/content";
import Image from "next/image";
import { ArrowUpRight, Mark, SectionHeader } from "./ui";

export function Videos() {
  return (
    <section id="videos" aria-labelledby="videos-title" className="scroll-mt-4 border-t border-line px-4 py-16 sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-[1360px]">
        <SectionHeader n="03" label="Videos" />
        <h2 id="videos-title" className="mt-8 max-w-3xl text-[clamp(1.6rem,3vw,2.2rem)] leading-tight font-semibold tracking-[-0.03em]">
          One problem per video. Every video ends with something live.
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {VIDEOS.map((v) => (
            <article key={v.n}>
              <div className="mono mb-2 text-[11px] text-muted">
                <span className="text-sel">#</span> Frame · {v.slug}
              </div>
              <div className="group relative flex h-full flex-col rounded-2xl border border-line bg-card p-5 transition hover:-translate-y-1 hover:border-sel hover:shadow-[0_24px_50px_-30px_rgba(14,17,22,0.4)]">
                <div className="canvas-dots relative flex aspect-video items-end overflow-hidden rounded-xl border border-line bg-paper p-4">
                  {v.thumb ? (
                    <Image
                      src={v.thumb}
                      alt={`Video ${v.n} thumbnail: ${v.title}`}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <span className="text-[64px] leading-none font-semibold tracking-[-0.06em] text-ink/90">{v.n}</span>
                  )}
                  <span className={`mono absolute top-3 z-10 rounded-full bg-card px-2.5 py-1 text-[10px] text-ink-2 shadow-sm ${v.thumb ? "left-3" : "right-3"}`}>{v.status}</span>
                </div>
                <h3 className="mt-5 text-[20px] leading-snug font-semibold tracking-tight">
                  {v.url ? (
                    <a href={v.url} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 hover:text-sel">
                      {v.title}
                    </a>
                  ) : (
                    v.title
                  )}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{v.line}</p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                  {v.layers.map((id) => (
                    <span key={id} className="mono rounded-md bg-sel-tint px-2 py-0.5 text-[10px] text-sel">
                      {LAYERS.find((l) => l.id === id)?.short}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Audience() {
  const tints = ["bg-[#fef3c7]", "bg-[#e0f2fe]", "bg-[#fce7f3]"];
  const tilt = ["sm:-rotate-2", "sm:rotate-1", "sm:-rotate-1"];
  return (
    <section id="who" aria-labelledby="who-title" className="canvas-dots scroll-mt-4 border-t border-line px-4 py-16 sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-[1360px]">
        <SectionHeader n="04" label="Who it's for" />
        <h2 id="who-title" className="mt-8 max-w-3xl text-[clamp(1.6rem,3vw,2.2rem)] leading-tight font-semibold tracking-[-0.03em]">
          If one of these sounds like you, you&apos;re in the right place.
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {AUDIENCE.map((a, i) => (
            <figure key={a.note} className={`rounded-sm p-6 shadow-[0_18px_30px_-20px_rgba(14,17,22,0.45)] transition hover:rotate-0 ${tints[i]} ${tilt[i]}`}>
              <blockquote className="text-[22px] leading-snug font-semibold tracking-tight">{a.note}</blockquote>
              <figcaption className="mt-4 text-[15px] text-ink-2">{a.by}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Rules() {
  return (
    <section id="rules" aria-labelledby="rules-title" className="scroll-mt-4 border-t border-line px-4 py-16 sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto grid max-w-[1360px] gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeader n="05" label="The rules" />
          <h2 id="rules-title" className="mt-8 text-[clamp(2.2rem,5vw,4rem)] leading-[0.98] font-semibold tracking-[-0.045em]">
            Sized to the job.
            <br />
            <span className="text-muted">Nothing more.</span>
          </h2>
          <p className="mt-5 max-w-lg text-[18px] leading-relaxed text-ink-2">
            The constraints every video is built under. If a tool shows up here, it&apos;s because the project needed it.
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-card shadow-[0_24px_50px_-30px_rgba(14,17,22,0.4)]">
          <div className="flex gap-4 border-b border-line px-5 py-3 text-[13px]">
            <span className="font-semibold">Constraints</span>
            <span className="text-muted">channel.config</span>
          </div>
          <ul className="mono divide-y divide-line text-[13px] sm:text-[14px]">
            {RULES.map(([key, text]) => (
              <li key={key} className="grid grid-cols-[1fr_auto] items-center gap-4 px-5 py-4">
                <span>
                  <span className="text-ink">{key}</span>
                  <span className="mt-1 block font-sans text-[14px] text-ink-2">{text}</span>
                </span>
                <span className="rounded-md bg-[#d1fae5] px-2 py-0.5 text-[12px] text-[#047857]">true ✓</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line px-4 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5 text-[15px] font-semibold">
          <Mark size={20} /> Right-Sized Builds
        </div>
        <div className="mono flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-muted">
          <span>© 2026 Right-Sized Builds</span>
          <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 text-ink-2 hover:text-sel">
            youtube.com/@rightsizedbuilds <ArrowUpRight />
          </a>
        </div>
      </div>
    </footer>
  );
}
