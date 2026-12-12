"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowDown, Compass, Layers } from "lucide-react";
import { BorderBeam } from "border-beam";
import { TextReveal } from "@/components/ui/text-reveal";
import { Magnetic } from "@/components/motion/magnetic";
import { CardSwap, type CardSwapItem } from "@/components/bencho/card-swap/CardSwap";

export interface HeroStageProps {
  eyebrow: string;
  titleLines: [string, string];
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  cta2Label: string;
  cta2Href: string;
  deckHint: string;
  scrollCue: string;
  specFleet: string;
  deckItems: CardSwapItem[];
}

export function HeroStage({
  eyebrow,
  titleLines,
  subtitle,
  ctaLabel,
  ctaHref,
  cta2Label,
  cta2Href,
  deckHint,
  scrollCue,
  specFleet,
  deckItems,
}: HeroStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", reduceMotion ? "0%" : "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, reduceMotion ? 1.04 : 1.13]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", reduceMotion ? "0%" : "7%"]);

  return (
    <section
      ref={sectionRef}
      className="asphalt-surface relative isolate flex min-h-[calc(100svh-6.85rem)] flex-col justify-between overflow-hidden bg-asphalt-950 text-white"
    >
      {/* Full-bleed parallax asphalt paver photography */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 -z-20 will-change-transform"
        aria-hidden="true"
      >
        <img
          src="/img/obras/aextendedoraa6m.webp"
          alt=""
          className="h-full w-full object-cover object-center opacity-55"
          loading="eager"
          fetchPriority="high"
        />
      </motion.div>

      {/* Architectural tonal veils for razor-sharp contrast */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-asphalt-950 via-asphalt-950/88 to-asphalt-950/50"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-asphalt-950 via-transparent to-asphalt-950/60"
        aria-hidden="true"
      />
      {/* Subtle warm bitumen radial vignette in lower right */}
      <div
        className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-[34rem] w-[34rem] rounded-full bg-signal-500/[0.09] blur-[120px]"
        aria-hidden="true"
      />

      {/* Main editorial grid — sized to keep the full stage & bottom rail cleanly inside 1440x900 */}
      <motion.div
        style={{ y: contentY }}
        className="container-x relative z-10 flex flex-1 items-center py-6 sm:py-9 lg:py-10"
      >
        <div className="grid w-full items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: monumental typography + magnetic CTAs */}
          <div className="lg:col-span-7 xl:col-span-7">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="eyebrow !text-signal-400">{eyebrow}</span>
              <span className="hidden h-3 w-px bg-white/20 sm:block" aria-hidden="true" />
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-asphalt-400">
                J.J. ASFALCAT, S.L.
              </span>
            </div>

            <h1 className="font-display-tight mt-4 text-[length:var(--text-hero)] font-extrabold uppercase leading-[0.93] tracking-[-0.025em] text-white">
              <TextReveal
                as="span"
                text={titleLines[0]}
                by="word"
                stagger={45}
                duration={580}
                immediate={true}
                className="block"
              />
              <TextReveal
                as="span"
                text={titleLines[1]}
                by="word"
                delay={140}
                stagger={45}
                duration={580}
                immediate={true}
                className="block text-signal-400"
              />
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-asphalt-200 sm:text-lg">
              {subtitle}
            </p>

            {/* Action buttons — beUI Magnetic */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Magnetic strength={0.2}>
                <a
                  href={ctaHref}
                  className="btn-primary group px-7 py-3.5 text-sm font-bold uppercase tracking-[0.1em]"
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Magnetic>

              <Magnetic strength={0.16}>
                <a
                  href={cta2Href}
                  className="btn-ghost-light px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.1em]"
                >
                  {cta2Label}
                </a>
              </Magnetic>
            </div>

            {/* Technical spec micro-strip */}
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-2 border-t border-white/10 pt-4 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-asphalt-400">
              <span className="flex items-center gap-2 text-asphalt-300">
                <Layers className="h-3.5 w-3.5 text-signal-400" />
                {specFleet}
              </span>
              <span className="flex items-center gap-2">
                <Compass className="h-3.5 w-3.5 text-signal-400" />
                41°32&prime;14&Prime;N · 02°11&prime;16&Prime;E
              </span>
            </div>
          </div>

          {/* Right column: Interactive Bencho CardSwap field deck wrapped in Libraries.dev BorderBeam */}
          <div className="hidden flex-col items-end lg:col-span-5 lg:flex xl:col-span-5">
            <BorderBeam
              colorVariant="gold"
              theme="dark"
              size="md"
              strength={0.65}
              borderRadius={6}
              className="w-full max-w-[410px]"
            >
              <div className="relative overflow-hidden rounded-[6px] border border-white/10 bg-asphalt-900/85 p-4 backdrop-blur-md">
                <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-signal-400">
                    FIELD ARCHIVE // BCN
                  </span>
                  <span className="font-mono text-[0.65rem] text-asphalt-400">
                    01 — 0{deckItems.length}
                  </span>
                </div>

                <div className="flex justify-center">
                  <CardSwap
                    items={deckItems}
                    auto={true}
                    every={5}
                    width={355}
                    height={305}
                    cardWidth={234}
                    cardHeight={244}
                  />
                </div>

                <p className="mt-2 flex items-center justify-between font-mono text-[0.64rem] uppercase tracking-[0.15em] text-asphalt-400">
                  <span>{deckHint}</span>
                  <span className="text-signal-400">DRAG / CLICK ↗</span>
                </p>
              </div>
            </BorderBeam>
          </div>
        </div>
      </motion.div>

      {/* Bottom architectural scroll bar + hazard stripe */}
      <div className="relative z-10 border-t border-white/10 bg-asphalt-950/65 backdrop-blur-sm">
        <div className="container-x flex h-11 items-center justify-between">
          <a
            href="#metricas"
            className="group inline-flex items-center gap-2.5 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-asphalt-300 transition-colors hover:text-signal-400"
          >
            <ArrowDown className="h-3.5 w-3.5 text-signal-400 transition-transform duration-300 group-hover:translate-y-0.5" />
            <span>{scrollCue}</span>
          </a>

          <div className="hidden items-center gap-4 sm:flex">
            <div className="road-marking-line h-[2px] w-36 opacity-50" aria-hidden="true" />
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-asphalt-400">
              SANTA PERPÈTUA DE MOGODA · BARCELONA
            </span>
          </div>
        </div>
        <div className="hazard-stripe h-1.5 w-full" aria-hidden="true" />
      </div>
    </section>
  );
}
