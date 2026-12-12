"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { ShieldCheck, Truck, Clock, Users, ArrowRight } from "lucide-react";
import { BorderBeam } from "border-beam";
import { InViewTitle } from "@/components/arc/in-view-title/in-view-title";

export interface ValuePillar {
  icon: "shield" | "truck" | "clock" | "users";
  title: string;
  text: string;
}

export interface ManifestoAndCultureProps {
  companyName: string;
  title: string;
  subtitle: string;
  badgeTitle: string;
  badgeSubtitle: string;
  values: ValuePillar[];
  cultureEyebrow: string;
  cultureTitle: string;
  cultureText: string;
  cultureCta: string;
  companyHref: string;
}

const iconMap = {
  shield: ShieldCheck,
  truck: Truck,
  clock: Clock,
  users: Users,
};

function TiltPillarCard({ item, index }: { item: ValuePillar; index: number }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const IconComp = iconMap[item.icon];

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const outer = outerRef.current;
    const card = cardRef.current;
    if (!outer || !card) return;
    const r = outer.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    const MAX = 8;
    outer.classList.add("is-hover");
    card.classList.add("is-tilting");
    card.style.setProperty("--tilt-ry", `${((px - 0.5) * MAX).toFixed(2)}deg`);
    card.style.setProperty("--tilt-rx", `${((0.5 - py) * MAX).toFixed(2)}deg`);
    card.style.setProperty("--tilt-gx", `${(px * 100).toFixed(1)}%`);
    card.style.setProperty("--tilt-gy", `${(py * 100).toFixed(1)}%`);
  };

  const handleLeave = () => {
    const outer = outerRef.current;
    const card = cardRef.current;
    if (!outer || !card) return;
    outer.classList.remove("is-hover");
    card.classList.remove("is-tilting");
    card.style.setProperty("--tilt-rx", "0deg");
    card.style.setProperty("--tilt-ry", "0deg");
  };

  return (
    <motion.div
      ref={outerRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      initial={false}
      whileInView={reduceMotion ? undefined : { y: [14, 0] }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className="t-tilt"
    >
      <div
        ref={cardRef}
        className="t-tilt-card group relative flex h-full flex-col justify-between overflow-hidden rounded-[3px] border border-asphalt-200 bg-white p-7 shadow-[0_14px_40px_-24px_rgba(11,14,18,0.18)] transition-colors hover:border-asphalt-900"
      >
        <div className="t-tilt-glare" aria-hidden="true" />

        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold tracking-[0.2em] text-asphalt-400">
              0{index + 1}
            </span>
            <div className="grid h-11 w-11 place-items-center rounded-[2px] bg-asphalt-950 text-signal-400 transition-colors duration-300 group-hover:bg-signal-500 group-hover:text-asphalt-950">
              <IconComp className="h-5 w-5" />
            </div>
          </div>

          <h3 className="font-display-tight mt-7 text-3xl font-bold uppercase leading-[1.02] text-asphalt-950">
            {item.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-asphalt-600">{item.text}</p>
        </div>

        <div className="relative z-10 mt-6 h-[2px] w-10 bg-signal-500 transition-all duration-300 group-hover:w-full" />
      </div>
    </motion.div>
  );
}

export function ManifestoAndCulture({
  companyName,
  title,
  subtitle,
  badgeTitle,
  badgeSubtitle,
  values,
  cultureEyebrow,
  cultureTitle,
  cultureText,
  cultureCta,
  companyHref,
}: ManifestoAndCultureProps) {
  const manifestoRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: manifestoRef,
    offset: ["start 75%", "end 65%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  return (
    <section className="concrete-surface relative overflow-hidden py-20 lg:py-28">
      <div className="container-x relative z-10">
        {/* Top split: Sticky manifesto + 4 transitions.dev 3D-tilt pillars */}
        <div ref={manifestoRef} className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <p className="eyebrow">{companyName}</p>
            <InViewTitle
              text={title}
              variant="word"
              as="h2"
              className="font-display-tight mt-4 text-[length:var(--text-section)] font-extrabold uppercase leading-[0.98] text-asphalt-950"
            />
            <p className="mt-5 text-base leading-relaxed text-asphalt-600 sm:text-lg">
              {subtitle}
            </p>

            {/* Scroll-linked vertical engineering rail */}
            <div className="mt-9 hidden items-center gap-4 lg:flex">
              <div className="relative h-24 w-[3px] overflow-hidden bg-asphalt-200">
                <motion.div
                  style={{ scaleY: reduceMotion ? 1 : lineScale }}
                  className="h-full w-full origin-top bg-signal-500"
                />
              </div>
              <div className="space-y-1 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-asphalt-500">
                <p className="font-semibold text-asphalt-900">{badgeTitle}</p>
                <p>{badgeSubtitle}</p>
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {values.map((v, i) => (
              <TiltPillarCard key={v.title} item={v} index={i} />
            ))}
          </div>
        </div>

        {/* Cultural Milestone: Fundació Joan Miró (2014) — Luigi Stoisa */}
        <motion.div
          initial={false}
          whileInView={reduceMotion ? undefined : { y: [18, 0] }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 lg:mt-24"
        >
          <BorderBeam
            colorVariant="gold"
            theme="dark"
            size="md"
            strength={0.55}
            borderRadius={4}
            className="w-full"
          >
            <div className="asphalt-surface relative grid items-center gap-8 overflow-hidden rounded-[4px] border border-white/10 p-7 text-white sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
              <div className="relative z-10 overflow-hidden rounded-[2px] border border-white/10 lg:col-span-5">
                <img
                  src="/img/obras/luigi.webp"
                  alt={cultureTitle}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/11] w-full object-cover transition-transform duration-700 ease-[var(--ease-expo)] hover:scale-[1.04]"
                />
              </div>

              <div className="relative z-10 lg:col-span-7">
                <p className="eyebrow !text-signal-400">{cultureEyebrow}</p>
                <h3 className="font-display-tight mt-4 text-4xl font-extrabold uppercase leading-[0.98] text-white sm:text-5xl">
                  {cultureTitle}
                </h3>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-asphalt-300 sm:text-lg">
                  {cultureText}
                </p>

                <a
                  href={companyHref}
                  className="t-learn mt-7 inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-signal-400 transition-colors hover:text-signal-300"
                >
                  <span>{cultureCta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </BorderBeam>
        </motion.div>
      </div>
    </section>
  );
}
