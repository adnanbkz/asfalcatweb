"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Building2, Layers, Factory, Users, Phone } from "lucide-react";
import { EmberSun } from "@/components/ember-sun";
import { Magnetic } from "@/components/motion/magnetic";
import { InViewTitle } from "@/components/arc/in-view-title/in-view-title";

export interface ClientSector {
  icon: "building" | "layers" | "industry" | "users";
  title: string;
  subtitle: string;
}

export interface DirectContact {
  name: string;
  phone: string;
  phoneDisplay: string;
}

export interface ClientsAndCtaProps {
  clientsEyebrow: string;
  clientsTitle: string;
  clientsText: string;
  sectors: ClientSector[];
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  ctaHref: string;
  phone: string;
  phoneDisplay: string;
  contactsLabel: string;
  contacts: DirectContact[];
}

const sectorIcons = {
  building: Building2,
  layers: Layers,
  industry: Factory,
  users: Users,
};

export function ClientsAndCta({
  clientsEyebrow,
  clientsTitle,
  clientsText,
  sectors,
  ctaTitle,
  ctaText,
  ctaButton,
  ctaHref,
  phone,
  phoneDisplay,
  contactsLabel,
  contacts,
}: ClientsAndCtaProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative">
      {/* Clients sector matrix on asphalt obsidian */}
      <section className="asphalt-surface relative overflow-hidden border-t border-white/10 py-20 text-white lg:py-28">
        <div className="container-x relative z-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow !text-signal-400">{clientsEyebrow}</p>
            <InViewTitle
              text={clientsTitle}
              variant="word"
              as="h2"
              className="font-display-tight mt-4 text-[length:var(--text-section)] font-extrabold uppercase leading-[0.98] text-white"
            />
            <p className="mt-5 text-base leading-relaxed text-asphalt-300 sm:text-lg">
              {clientsText}
            </p>
          </div>

          <div className="grid gap-px overflow-hidden rounded-[3px] border border-white/10 bg-white/10 sm:grid-cols-2 lg:col-span-7">
            {sectors.map((s, idx) => {
              const IconComp = sectorIcons[s.icon];
              return (
                <motion.div
                  key={s.title}
                  initial={false}
                  whileInView={reduceMotion ? undefined : { y: [14, 0] }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.07,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative flex min-h-[12.5rem] flex-col justify-between bg-asphalt-900 p-7 transition-colors duration-300 hover:bg-asphalt-800/90"
                >
                  <div className="flex items-center justify-between">
                    <IconComp className="h-6 w-6 text-signal-400 transition-transform duration-300 group-hover:scale-110" />
                    <span className="font-mono text-[0.65rem] tracking-[0.2em] text-asphalt-500">
                      0{idx + 1}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display-tight text-2xl font-bold uppercase text-white sm:text-3xl">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-asphalt-300">{s.subtitle}</p>
                  </div>

                  <div
                    className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-signal-500 transition-transform duration-300 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Monumental CTA section with HorizonX EmberSun thermal WebGL backdrop */}
      <section className="relative isolate overflow-hidden border-t border-white/10 bg-asphalt-950 text-white">
        {/* HorizonX EmberSun — molten bitumen/infrared thermal glow positioned on the right */}
        <div
          className="pointer-events-none absolute -right-24 -top-24 -z-10 h-[36rem] w-[36rem] opacity-55 sm:-right-12 lg:h-[44rem] lg:w-[44rem]"
          aria-hidden="true"
        >
          <EmberSun
            size={0.3}
            flames={0.85}
            embers={0.65}
            ripples={0.4}
            speed={0.45}
            background="#0b0e12"
            core="#f5a814"
            interactive={false}
            paused={Boolean(reduceMotion)}
          />
        </div>
        {/* Soft vignette to ensure crisp text readability everywhere */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-asphalt-950 via-asphalt-950/90 to-asphalt-950/35"
          aria-hidden="true"
        />

        <div className="container-x relative z-10 py-20 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow !text-signal-400">J.J. ASFALCAT, S.L.</p>
              <InViewTitle
                text={ctaTitle}
                variant="word"
                as="h2"
                className="font-display-tight mt-4 text-4xl font-extrabold uppercase leading-[0.96] text-white sm:text-6xl"
              />
              <p className="mt-5 max-w-xl text-base leading-relaxed text-asphalt-300 sm:text-lg">
                {ctaText}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Magnetic strength={0.2}>
                  <a
                    href={ctaHref}
                    className="btn-primary group px-7 py-4 text-sm font-bold uppercase tracking-[0.1em]"
                  >
                    <span>{ctaButton}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </Magnetic>

                <Magnetic strength={0.16}>
                  <a
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="btn-ghost-light px-7 py-4 font-mono text-sm font-semibold tracking-[0.06em]"
                  >
                    <Phone className="h-4 w-4 text-signal-400" />
                    <span>{phoneDisplay}</span>
                  </a>
                </Magnetic>
              </div>
            </div>

            {/* Direct management contacts plate */}
            <div className="rounded-[3px] border border-white/12 bg-asphalt-950/75 p-7 backdrop-blur-md lg:col-span-5">
              <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-signal-400">
                {contactsLabel}
              </p>
              <ul className="mt-5 space-y-4">
                {contacts.map((c) => (
                  <li
                    key={c.name}
                    className="flex items-center justify-between gap-4 border-b border-white/10 pb-4 last:border-0 last:pb-0"
                  >
                    <span className="text-base font-semibold text-white">{c.name}</span>
                    <a
                      href={`tel:${c.phone.replace(/\s/g, "")}`}
                      className="font-mono text-sm font-semibold text-signal-400 transition-colors hover:text-white"
                    >
                      {c.phoneDisplay}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
