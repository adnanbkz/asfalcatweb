"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, MapPin, X } from "lucide-react";
import { InViewTitle } from "@/components/arc/in-view-title/in-view-title";

export interface ProjectCardItem {
  id: string;
  area: string;
  areaLabel: string;
  location: string;
  image: string;
  title: string;
  description: string;
}

export interface ProjectAreaFilter {
  id: string;
  label: string;
}

export interface ProjectsShowcaseProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  allLabel: string;
  allProjectsCta: string;
  allProjectsHref: string;
  inspectLabel: string;
  similarCta: string;
  contactHref: string;
  filters: ProjectAreaFilter[];
  projects: ProjectCardItem[];
}

export function ProjectsShowcase({
  eyebrow,
  title,
  subtitle,
  allLabel,
  allProjectsCta,
  allProjectsHref,
  inspectLabel,
  similarCta,
  contactHref,
  filters,
  projects,
}: ProjectsShowcaseProps) {
  const [selectedArea, setSelectedArea] = useState<string>("all");
  const [activeProject, setActiveProject] = useState<ProjectCardItem | null>(null);
  const reduceMotion = useReducedMotion();

  const visibleProjects =
    selectedArea === "all"
      ? projects.slice(0, 6)
      : projects.filter((p) => p.area === selectedArea).slice(0, 6);

  useEffect(() => {
    if (!activeProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeProject]);

  return (
    <section className="relative bg-concrete-50 py-20 lg:py-28">
      <div className="container-x">
        {/* Header row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">{eyebrow}</p>
            <InViewTitle
              text={title}
              variant="word"
              as="h2"
              className="font-display-tight mt-4 text-[length:var(--text-section)] font-extrabold uppercase leading-[0.98] text-asphalt-950"
            />
            <p className="mt-4 text-base leading-relaxed text-asphalt-600 sm:text-lg">
              {subtitle}
            </p>
          </div>

          <a href={allProjectsHref} className="btn-outline self-start lg:self-end">
            <span>{allProjectsCta}</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {/* Spring-animated filter tabs */}
        <div
          className="mt-10 flex flex-wrap gap-2 border-y border-asphalt-200 py-4"
          role="tablist"
          aria-label={title}
        >
          {[{ id: "all", label: allLabel }, ...filters].map((tab) => {
            const isActive = selectedArea === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedArea(tab.id)}
                className={`relative rounded-[2px] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  isActive ? "text-white" : "text-asphalt-600 hover:text-asphalt-950"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="home-projects-filter-pill"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 450, damping: 34 }
                    }
                    className="absolute inset-0 rounded-[2px] bg-asphalt-950"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Editorial asymmetric project grid */}
        <motion.div
          layout={!reduceMotion}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const isHeroTile = selectedArea === "all" && idx === 0;
              return (
                <motion.article
                  key={project.id}
                  layout={!reduceMotion}
                  initial={false}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setActiveProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`${inspectLabel}: ${project.title}`}
                  className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-[3px] border border-asphalt-200/90 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-asphalt-900 hover:shadow-[0_24px_50px_-24px_rgba(11,14,18,0.3)] focus-visible:outline-2 focus-visible:outline-signal-500 ${
                    isHeroTile ? "sm:col-span-2 lg:col-span-2" : ""
                  }`}
                >
                  <div
                    className={`relative overflow-hidden bg-asphalt-900 ${
                      isHeroTile ? "aspect-[16/9] lg:aspect-[21/10]" : "aspect-[4/3]"
                    }`}
                  >
                    <img
                      src={`/img/obras/${project.image}.webp`}
                      alt={`${project.title}, ${project.location}`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-[1.06]"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-asphalt-950/70 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80"
                      aria-hidden="true"
                    />

                    {/* Top-left discipline stamp */}
                    <span className="absolute top-3.5 left-3.5 rounded-[2px] bg-asphalt-950/80 px-2.5 py-1 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-signal-400 backdrop-blur-sm">
                      {project.areaLabel}
                    </span>

                    {/* Hover expand indicator */}
                    <span className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-[2px] bg-signal-500 px-3 py-1.5 font-mono text-[0.65rem] font-bold uppercase tracking-[0.14em] text-asphalt-950 opacity-0 translate-y-2 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      {inspectLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="flex items-center gap-1.5 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-signal-700">
                        <MapPin className="h-3.5 w-3.5" />
                        {project.location}
                      </p>
                      <h3 className="font-display-tight mt-2 text-2xl font-bold uppercase leading-[1.06] text-asphalt-950 sm:text-[1.7rem]">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-asphalt-600">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Spring Lightbox Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-asphalt-950/85 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.title}
          >
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-[3px] border border-white/15 bg-asphalt-950 text-white shadow-[0_32px_90px_-16px_rgba(0,0,0,0.85)]"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close"
                className="absolute top-4 right-4 z-20 grid h-10 w-10 place-items-center rounded-[2px] border border-white/20 bg-asphalt-950/80 text-white backdrop-blur-sm transition-colors hover:border-signal-500 hover:bg-signal-500 hover:text-asphalt-950"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="aspect-[16/10] w-full overflow-hidden bg-asphalt-900">
                <img
                  src={`/img/obras/${activeProject.image}.webp`}
                  alt={activeProject.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.16em]">
                  <span className="rounded-[2px] bg-signal-500/15 px-2.5 py-1 text-signal-400">
                    {activeProject.areaLabel}
                  </span>
                  <span className="flex items-center gap-1.5 text-asphalt-300">
                    <MapPin className="h-3.5 w-3.5 text-signal-400" />
                    {activeProject.location}
                  </span>
                </div>

                <h3 className="font-display-tight mt-4 text-3xl font-extrabold uppercase text-white sm:text-4xl">
                  {activeProject.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-asphalt-300">
                  {activeProject.description}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                  <a href={contactHref} className="btn-primary">
                    {similarCta}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a href={allProjectsHref} className="btn-ghost-light">
                    {allProjectsCta}
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
