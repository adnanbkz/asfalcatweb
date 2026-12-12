"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Truck } from "lucide-react";
import { MetalBadge } from "metal-fx";
import { InViewTitle } from "@/components/arc/in-view-title/in-view-title";

export interface ServiceChip {
  slug: string;
  title: string;
  href: string;
}

export interface ServiceAreaBlade {
  id: string;
  title: string;
  summary: string;
  cover: string;
  href: string;
  services: ServiceChip[];
}

export interface ServicesAccordionProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  interactiveHint: string;
  exploreLabel: string;
  machineryBadge: string;
  machineryTitle: string;
  machinerySubtitle: string;
  machineryCta: string;
  machineryHref: string;
  areas: ServiceAreaBlade[];
}

/* Bencho Gaussian spring-neighbor mechanics adapted for 5 full-width architectural blades */
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const fall = (d: number, reach = 32) => {
  const s = 0.35 + (clamp(reach, 0, 100) / 100) * 0.9;
  return Math.exp(-((d / s) ** 2));
};

function useSpring(target: number, instant = false) {
  const [at, setAt] = useState(target);
  const cur = useRef(target);
  const vel = useRef(0);
  const raf = useRef(0);

  useEffect(() => {
    if (instant) {
      cur.current = target;
      vel.current = 0;
      setAt(target);
      return;
    }
    const k = 0.14;
    const d = 0.72;
    let prev = 0;
    const tick = (t: number) => {
      const dt = prev ? clamp((t - prev) / 16.67, 0, 2.5) : 1;
      prev = t;
      vel.current += (target - cur.current) * k * dt;
      vel.current *= Math.pow(d, dt);
      cur.current += vel.current * dt;
      if (Math.abs(target - cur.current) < 0.04 && Math.abs(vel.current) < 0.04) {
        cur.current = target;
        vel.current = 0;
        setAt(target);
        raf.current = 0;
        return;
      }
      setAt(cur.current);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [target, instant]);

  return at;
}

export function ServicesAccordion({
  eyebrow,
  title,
  subtitle,
  interactiveHint,
  exploreLabel,
  machineryBadge,
  machineryTitle,
  machinerySubtitle,
  machineryCta,
  machineryHref,
  areas,
}: ServicesAccordionProps) {
  const [active, setActive] = useState<number>(0);
  const reduceMotion = useReducedMotion() ?? false;

  const want = (i: number) => fall(Math.abs(i - active), 26) * 100;
  const s0 = useSpring(want(0), reduceMotion);
  const s1 = useSpring(want(1), reduceMotion);
  const s2 = useSpring(want(2), reduceMotion);
  const s3 = useSpring(want(3), reduceMotion);
  const s4 = useSpring(want(4), reduceMotion);
  const swells = [s0, s1, s2, s3, s4];

  return (
    <section className="relative bg-concrete-50 py-20 lg:py-28">
      <div className="container-x">
        {/* Section header with uiarc InViewTitle */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="eyebrow">{eyebrow}</p>
            <InViewTitle
              text={title}
              variant="word"
              as="h2"
              className="font-display-tight mt-4 text-[length:var(--text-section)] font-extrabold uppercase leading-[0.98] text-asphalt-950"
            />
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-asphalt-600 sm:text-lg">
              {subtitle}
            </p>
          </div>
          <p className="hidden font-mono text-[0.68rem] uppercase tracking-[0.18em] text-asphalt-500 lg:block">
            {interactiveHint}
          </p>
        </div>

        {/* Desktop interactive 5-blade Bencho spring accordion */}
        <div className="mt-12 hidden h-[35rem] w-full gap-2.5 lg:flex">
          {areas.map((area, i) => {
            const isOpen = active === i;
            const u = (swells[i] ?? 0) / 100;
            const grow = 1 + 2.65 * u;

            return (
              <div
                key={area.id}
                role="region"
                aria-label={area.title}
                onPointerEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                style={{ flexGrow: grow, flexBasis: 0 }}
                className={`group relative min-w-0 cursor-pointer overflow-hidden rounded-[3px] border transition-colors duration-300 ${
                  isOpen
                    ? "border-signal-500/70 bg-asphalt-950"
                    : "border-asphalt-900/15 bg-asphalt-900"
                }`}
              >
                <img
                  src={`/img/obras/${area.cover}.webp`}
                  alt={area.title}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-[var(--ease-expo)] ${
                    isOpen ? "scale-[1.03] opacity-55" : "scale-100 opacity-40 grayscale-[30%]"
                  }`}
                />
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isOpen
                      ? "bg-gradient-to-t from-asphalt-950 via-asphalt-950/65 to-asphalt-950/20"
                      : "bg-gradient-to-t from-asphalt-950/95 via-asphalt-950/55 to-asphalt-950/40"
                  }`}
                  aria-hidden="true"
                />

                {/* Top index strip */}
                <div className="relative z-10 flex items-center justify-between p-6">
                  <span
                    className={`font-mono text-xs font-bold tracking-[0.2em] ${
                      isOpen ? "text-signal-400" : "text-asphalt-400"
                    }`}
                  >
                    0{i + 1} / 0{areas.length}
                  </span>
                  <a
                    href={area.href}
                    aria-label={`${exploreLabel}: ${area.title}`}
                    onClick={(e) => e.stopPropagation()}
                    className={`grid h-9 w-9 place-items-center rounded-[2px] border transition-all duration-300 ${
                      isOpen
                        ? "border-signal-500 bg-signal-500 text-asphalt-950 hover:bg-signal-400"
                        : "border-white/15 bg-white/5 text-white/70 hover:border-white/40 hover:text-white"
                    }`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                {/* Vertical title rail when collapsed */}
                {!isOpen && (
                  <div className="pointer-events-none absolute inset-x-0 bottom-7 z-10 flex justify-center">
                    <span
                      style={{ writingMode: "vertical-rl" }}
                      className="font-display-tight rotate-180 text-2xl font-bold uppercase tracking-[0.06em] text-white/85"
                    >
                      {area.title}
                    </span>
                  </div>
                )}

                {/* Expanded blade editorial content */}
                <div
                  className={`absolute inset-x-0 bottom-0 z-10 p-7 transition-all duration-400 ${
                    isOpen
                      ? "translate-y-0 opacity-100"
                      : "pointer-events-none translate-y-4 opacity-0"
                  }`}
                >
                  <h3 className="font-display-tight text-4xl font-extrabold uppercase leading-[0.95] text-white">
                    {area.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-asphalt-200">
                    {area.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {area.services.map((s) => (
                      <a
                        key={s.slug}
                        href={s.href}
                        onClick={(e) => e.stopPropagation()}
                        className="rounded-[2px] border border-white/20 bg-asphalt-950/70 px-3 py-1.5 text-xs font-medium text-asphalt-100 backdrop-blur-sm transition-colors hover:border-signal-400 hover:bg-signal-500 hover:text-asphalt-950"
                      >
                        {s.title}
                      </a>
                    ))}
                  </div>

                  <a
                    href={area.href}
                    onClick={(e) => e.stopPropagation()}
                    className="t-learn mt-6 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-signal-400 hover:text-signal-300"
                  >
                    <span>{exploreLabel}</span>
                    <span className="t-learn-chevron">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      >
                        <path className="t-learn-arm t-learn-arm-top" d="M6 4L10 8" />
                        <path className="t-learn-arm t-learn-arm-bot" d="M10 8L6 12" />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile / Tablet responsive interactive stack */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:hidden">
          {areas.map((area, i) => (
            <div
              key={area.id}
              className="group relative flex min-h-[21rem] flex-col justify-between overflow-hidden rounded-[3px] bg-asphalt-950 p-6 text-white"
            >
              <img
                src={`/img/obras/${area.cover}.webp`}
                alt={area.title}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover opacity-45"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-asphalt-950 via-asphalt-950/75 to-asphalt-950/25"
                aria-hidden="true"
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono text-xs font-bold tracking-[0.18em] text-signal-400">
                  0{i + 1}
                </span>
                <a
                  href={area.href}
                  aria-label={area.title}
                  className="grid h-8 w-8 place-items-center rounded-[2px] bg-signal-500 text-asphalt-950"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="relative z-10">
                <h3 className="font-display-tight text-3xl font-extrabold uppercase text-white">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-asphalt-300">{area.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {area.services.map((s) => (
                    <a
                      key={s.slug}
                      href={s.href}
                      className="rounded-[2px] border border-white/20 bg-asphalt-950/60 px-2.5 py-1 text-[0.7rem] font-medium text-asphalt-200"
                    >
                      {s.title}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Owned Machinery Steel Highlight Bar with Libraries.dev MetalBadge */}
        <motion.a
          href={machineryHref}
          initial={false}
          whileInView={reduceMotion ? undefined : { y: [14, 0] }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="asphalt-surface group relative mt-6 flex flex-col items-start justify-between gap-6 overflow-hidden rounded-[3px] border border-asphalt-800 p-7 text-white transition-colors hover:border-signal-500/60 sm:p-9 lg:flex-row lg:items-center"
        >
          <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-[2px] border border-signal-500/40 bg-signal-500/10 text-signal-400">
              <Truck className="h-7 w-7" />
            </div>
            <div>
              <div className="mb-2.5 flex flex-wrap items-center gap-3">
                <MetalBadge theme="dark" strength={0.7}>
                  100%
                </MetalBadge>
                <span className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-signal-400">
                  {machineryBadge}
                </span>
                <span className="hidden h-3 w-px bg-white/15 sm:inline-block" aria-hidden="true" />
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-asphalt-400">
                  5 Tn · 20 Tn · Wirtgen W100 FK
                </span>
              </div>
              <h3 className="font-display-tight text-3xl font-extrabold uppercase text-white sm:text-4xl">
                {machineryTitle}
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-asphalt-300">
                {machinerySubtitle}
              </p>
            </div>
          </div>

          <span className="t-learn relative z-10 inline-flex shrink-0 items-center gap-2.5 rounded-[2px] border border-signal-500 bg-signal-500 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-asphalt-950 transition-colors group-hover:bg-signal-400">
            <span>{machineryCta}</span>
            <span className="t-learn-chevron">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path className="t-learn-arm t-learn-arm-top" d="M6 4L10 8" />
                <path className="t-learn-arm t-learn-arm-bot" d="M10 8L6 12" />
              </svg>
            </span>
          </span>
        </motion.a>
      </div>
    </section>
  );
}
