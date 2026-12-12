"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { SlidersHorizontal } from "lucide-react";
import { Compare } from "@/components/bencho/image-compare/Compare";
import { EvilBarChart } from "@/components/evilcharts/charts/recharts-bar-chart";
import type { ChartConfig } from "@/components/evilcharts/ui/recharts-chart";
import { InViewTitle } from "@/components/arc/in-view-title/in-view-title";
import { useCountUp } from "@/hooks/use-count-up";

export interface ComparePair {
  id: string;
  label: string;
  beforeLabel: string;
  afterLabel: string;
  beforeImg: string;
  afterImg: string;
}

export interface DisciplineDatum {
  discipline: string;
  shortLabel: string;
  projects: number;
}

export interface EngineeringProofProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  dragHint: string;
  pairs: ComparePair[];
  chartEyebrow: string;
  chartTitle: string;
  chartSubtitle: string;
  chartSeriesLabel: string;
  fleetNote: string;
  totalProjects: number;
  chartData: DisciplineDatum[];
}

export function EngineeringProof({
  eyebrow,
  title,
  subtitle,
  dragHint,
  pairs,
  chartEyebrow,
  chartTitle,
  chartSubtitle,
  chartSeriesLabel,
  fleetNote,
  totalProjects,
  chartData,
}: EngineeringProofProps) {
  const [pairIdx, setPairIdx] = useState(0);
  const [activeMetric, setActiveMetric] = useState(totalProjects);
  const [activeCaption, setActiveCaption] = useState(chartSubtitle);
  const reduceMotion = useReducedMotion();

  const animatedCount = useCountUp(activeMetric, 380);
  const pair = pairs[pairIdx] ?? pairs[0];

  const chartConfig: ChartConfig = {
    projects: {
      label: chartSeriesLabel,
      colors: {
        light: ["#f5a814", "#d98207"],
        dark: ["#fbbf24", "#f5a814"],
      },
    },
  };

  return (
    <section className="asphalt-surface dark relative overflow-hidden border-y border-white/10 py-20 text-white lg:py-28">
      <div className="container-x relative z-10">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="eyebrow !text-signal-400">{eyebrow}</p>
          <InViewTitle
            text={title}
            variant="word"
            as="h2"
            className="font-display-tight mt-4 text-[length:var(--text-section)] font-extrabold uppercase leading-[0.98] text-white"
          />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-asphalt-300 sm:text-lg">
            {subtitle}
          </p>
        </div>

        {/* Two-column architectural plate: Bencho Compare + EvilCharts Hatched Spec Plate */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left 7 cols: Interactive Bencho Jelly-Curve Image Compare */}
          <div className="flex flex-col lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              {/* Pair switcher with motion layoutId pill */}
              <div className="inline-flex rounded-[2px] border border-white/10 bg-white/[0.03] p-1">
                {pairs.map((item, idx) => {
                  const selected = idx === pairIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPairIdx(idx)}
                      className={`relative rounded-[2px] px-3.5 py-2 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.12em] transition-colors ${
                        selected ? "text-asphalt-950" : "text-asphalt-300 hover:text-white"
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="compare-pair-pill"
                          transition={
                            reduceMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 420, damping: 32 }
                          }
                          className="absolute inset-0 rounded-[2px] bg-signal-500"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <span className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-asphalt-400">
                <SlidersHorizontal className="h-3.5 w-3.5 text-signal-400" />
                {dragHint}
              </span>
            </div>

            <div className="relative h-[22rem] w-full sm:h-[27rem] lg:h-[29rem]">
              <Compare
                key={pair.id}
                labels={true}
                corner={3}
                tags={[pair.beforeLabel, pair.afterLabel]}
                ariaLabel={`${pair.beforeLabel} vs ${pair.afterLabel}`}
                before={
                  <img
                    src={`/img/obras/${pair.beforeImg}.webp`}
                    alt={pair.beforeLabel}
                    className="cmp-img"
                    loading="lazy"
                  />
                }
                after={
                  <img
                    src={`/img/obras/${pair.afterImg}.webp`}
                    alt={pair.afterLabel}
                    className="cmp-img"
                    loading="lazy"
                  />
                }
              />
            </div>
          </div>

          {/* Right 5 cols: Editorial Civil-Engineering Spec Plate powered by EvilCharts + BoardUI useCountUp */}
          <div className="flex flex-col justify-between rounded-[3px] border border-white/10 bg-asphalt-900/90 p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-signal-400">
                    {chartEyebrow}
                  </p>
                  <h3 className="font-display-tight mt-1.5 text-3xl font-bold uppercase text-white">
                    {chartTitle}
                  </h3>
                </div>
                <div className="text-right">
                  <p className="font-display-tight text-5xl font-extrabold leading-none text-signal-400 tabular-nums">
                    {animatedCount}
                  </p>
                  <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-asphalt-400">
                    {chartSeriesLabel}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-asphalt-400">{activeCaption}</p>

              {/* EvilCharts Hatched Architectural Bar Chart */}
              <div className="mt-5 h-[225px] w-full">
                <EvilBarChart
                  data={chartData}
                  config={chartConfig}
                  animationType="left-to-right"
                  barRadius={2}
                  className="aspect-auto h-full w-full"
                >
                  <EvilBarChart.Grid horizontal vertical={false} stroke="rgba(255,255,255,0.08)" />
                  <EvilBarChart.XAxis
                    dataKey="shortLabel"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "#b2b6bc", fontSize: 11, fontFamily: "var(--font-mono)" }}
                  />
                  <EvilBarChart.YAxis hide />
                  <EvilBarChart.Tooltip variant="line" />
                  <EvilBarChart.Bar
                    dataKey="projects"
                    variant="hatched"
                    enableHoverHighlight
                  />
                </EvilBarChart>
              </div>
            </div>

            {/* Interactive discipline selector pills linked to BoardUI useCountUp */}
            <div className="mt-5 border-t border-white/10 pt-4">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setActiveMetric(totalProjects);
                    setActiveCaption(chartSubtitle);
                  }}
                  className={`rounded-[2px] border px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.12em] transition-colors ${
                    activeMetric === totalProjects
                      ? "border-signal-500 bg-signal-500/15 text-signal-300"
                      : "border-white/10 text-asphalt-400 hover:border-white/30 hover:text-white"
                  }`}
                >
                  TOTAL ({totalProjects})
                </button>
                {chartData.map((d) => (
                  <button
                    key={d.discipline}
                    type="button"
                    onClick={() => {
                      setActiveMetric(d.projects);
                      setActiveCaption(`${d.discipline} — ${d.projects} ${chartSeriesLabel.toLowerCase()}`);
                    }}
                    className={`rounded-[2px] border px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.12em] transition-colors ${
                      activeMetric === d.projects && activeCaption.startsWith(d.discipline)
                        ? "border-signal-500 bg-signal-500/15 text-signal-300"
                        : "border-white/10 text-asphalt-400 hover:border-white/30 hover:text-white"
                    }`}
                  >
                    {d.shortLabel} ({d.projects})
                  </button>
                ))}
              </div>

              <p className="mt-4 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-asphalt-400">
                {fleetNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
