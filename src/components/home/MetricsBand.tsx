"use client";

import { motion, useReducedMotion } from "motion/react";
import { Marquee } from "@/components/motion/marquee";
import { NumberTicker } from "@/components/ui/number-ticker";

export interface StatMetric {
  numericValue: number;
  unit: string;
  label: string;
  tag: string;
}

export interface MetricsBandProps {
  locale: string;
  metrics: StatMetric[];
  municipalities: string[];
}

export function MetricsBand({ locale, metrics, municipalities }: MetricsBandProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section id="metricas" className="relative overflow-hidden">
      {/* Infinite municipality & landmark ticker (beUI Marquee) */}
      <div className="border-b border-white/10 bg-asphalt-900 py-4 text-asphalt-200">
        <Marquee speed={36} gap="2.5rem" pauseOnHover={true}>
          {municipalities.map((place) => (
            <div key={place} className="flex items-center gap-8">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-asphalt-200 transition-colors hover:text-signal-400">
                {place}
              </span>
              <span className="h-1.5 w-1.5 rotate-45 bg-signal-500/80" aria-hidden="true" />
            </div>
          ))}
        </Marquee>
      </div>

      {/* Monumental 4-column Swiss Engineering Metrics Grid on warm mineral concrete */}
      <div className="concrete-surface border-b border-asphalt-200/90">
        <div className="container-x relative z-10 py-14 lg:py-20">
          <div className="grid gap-px overflow-hidden rounded-[2px] border border-asphalt-200 bg-asphalt-200 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((m, idx) => (
              <motion.div
                key={m.tag}
                initial={false}
                whileInView={reduceMotion ? undefined : { y: [14, 0] }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative flex flex-col justify-between bg-concrete-50 p-7 transition-colors duration-300 hover:bg-white lg:p-8"
              >
                <div className="flex items-center justify-between font-mono text-[0.66rem] uppercase tracking-[0.2em] text-asphalt-500">
                  <span>0{idx + 1}</span>
                  <span className="text-signal-800">{m.tag}</span>
                </div>

                <div className="mt-7 flex items-baseline gap-1.5">
                  <span className="font-display-tight text-6xl font-extrabold leading-none tracking-[-0.02em] text-asphalt-950 lg:text-[4.25rem]">
                    <NumberTicker
                      value={m.numericValue}
                      locale={locale}
                      duration={1100}
                      delay={idx * 110}
                    />
                  </span>
                  {m.unit && (
                    <span className="font-display-tight text-3xl font-bold text-signal-600 lg:text-4xl">
                      {m.unit}
                    </span>
                  )}
                </div>

                <p className="mt-4 text-sm leading-snug text-asphalt-600">{m.label}</p>

                {/* Hover bottom signal hairline */}
                <div
                  className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-signal-500 transition-transform duration-300 ease-[var(--ease-expo)] group-hover:scale-x-100"
                  aria-hidden="true"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
