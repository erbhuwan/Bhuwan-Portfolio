"use client";

import type { ComponentType } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useIconHover } from "@animateicons/react";
import {
  CodeIcon,
  CpuIcon,
  DatabaseIcon,
  ServerIcon,
  TerminalIcon,
} from "@animateicons/react/lucide";
import { CurvedStroke } from "@/components/CurvedHighlight";
import {
  BackendStageIllustration,
  DatabaseStageIllustration,
  EmbeddedStageIllustration,
  FrontendStageIllustration,
  ToolingStageIllustration,
} from "@/components/SkillsBentoArtwork";
import type {
  SkillArtworkKey,
  SkillGridSpan,
  SkillGroupData,
  SkillIconKey,
  SkillsSectionData,
} from "@/lib/sanity/portfolio";
import { cn } from "@/lib/utils";

const SKILL_ICON_MAP: Record<SkillIconKey, typeof CodeIcon> = {
  code: CodeIcon,
  server: ServerIcon,
  database: DatabaseIcon,
  cpu: CpuIcon,
  terminal: TerminalIcon,
};

const SKILL_ARTWORK_MAP: Record<SkillArtworkKey, ComponentType> = {
  frontend: FrontendStageIllustration,
  backend: BackendStageIllustration,
  database: DatabaseStageIllustration,
  embedded: EmbeddedStageIllustration,
  tooling: ToolingStageIllustration,
};

const GRID_SPAN_MAP: Record<SkillGridSpan, string> = {
  wide: "md:col-span-6 lg:col-span-7",
  narrow: "md:col-span-6 lg:col-span-5",
  tall: "md:col-span-6 lg:col-span-5 lg:row-span-2",
};

function SectionEyebrow({ label }: { label: string }) {
  const { ref, triggerProps } = useIconHover();

  return (
    <div
      {...triggerProps}
      className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card/90 px-3.5 py-1.5 shadow-2xs backdrop-blur-xs"
    >
      <TerminalIcon ref={ref} size={14} className="text-primary" />
      <span className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
        {label}
      </span>
    </div>
  );
}

function SkillTile({ skill }: { skill: { id: string; label: string } }) {
  return (
    <div className="group/skill inline-flex items-center gap-2 rounded-lg py-1 pr-1.5 transition-transform duration-200 hover:-translate-y-0.5">
      <Image
        src={`https://skillicons.dev/icons?i=${skill.id}&theme=light`}
        alt=""
        aria-hidden="true"
        width={28}
        height={28}
        unoptimized
        className="size-7 shrink-0 rounded-lg brightness-[1.04] contrast-[1.06] mix-blend-multiply transition-transform duration-200 group-hover/skill:scale-110 dark:hidden"
      />
      <Image
        src={`https://skillicons.dev/icons?i=${skill.id}&theme=dark`}
        alt=""
        aria-hidden="true"
        width={28}
        height={28}
        unoptimized
        className="hidden size-7 shrink-0 rounded-lg brightness-95 transition-transform duration-200 group-hover/skill:scale-110 dark:block"
      />
      <span className="text-xs font-medium text-brand/90 transition-colors group-hover/skill:text-primary sm:text-[13px]">
        {skill.label}
      </span>
    </div>
  );
}

function SkillBentoCell({
  group,
  index,
}: {
  group: SkillGroupData;
  index: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  const { ref, triggerProps } = useIconHover();
  const Icon = SKILL_ICON_MAP[group.iconKey] ?? CodeIcon;
  const Illustration =
    SKILL_ARTWORK_MAP[group.artworkKey] ?? FrontendStageIllustration;
  const gridSpanClass = GRID_SPAN_MAP[group.gridSpan] ?? GRID_SPAN_MAP.wide;
  const isSplit =
    group.bentoMode === "split-right" || group.bentoMode === "split-left";
  const isTopBanner = group.bentoMode === "top-banner";

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn("flex", gridSpanClass)}
    >
      <article
        {...triggerProps}
        className="group relative flex w-full overflow-hidden rounded-2xl border border-border/80 bg-card/85 p-5 backdrop-blur-xs transition-colors duration-300 hover:border-brand/40 sm:p-6"
      >
        <div
          className={cn(
            "relative z-10 w-full text-left",
            isSplit
              ? "grid grid-cols-1 items-center gap-5 sm:grid-cols-12"
              : "flex flex-col justify-between gap-5"
          )}
        >
          <div
            className={cn(
              "w-full overflow-hidden rounded-xl",
              isTopBanner && "lg:flex lg:h-[164px] lg:items-start",
              group.bentoMode === "split-right" && "sm:col-span-5 sm:order-2",
              group.bentoMode === "split-left" && "sm:col-span-5 sm:order-1"
            )}
          >
            <Illustration />
          </div>

          <div
            className={cn(
              "flex flex-col",
              isSplit ? "sm:col-span-7" : "",
              group.bentoMode === "split-right" && "sm:order-1",
              group.bentoMode === "split-left" && "sm:order-2"
            )}
          >
            <div>
              <div className="flex items-center gap-2.5">
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/80 bg-background/90 text-primary transition-colors duration-200 group-hover:border-primary/40">
                  <Icon ref={ref} size={16} />
                </span>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-brand">
                    {group.title}
                  </h3>
                  <CurvedStroke
                    variant={group.curve}
                    strokeWidth={1.8}
                    strokeClassName="stroke-primary/65"
                    className="static mt-1 h-1.5 w-14"
                  />
                </div>
              </div>
            </div>

            {group.skills.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 pt-1">
                {group.skills.map((skill) => (
                  <SkillTile key={`${skill.id}-${skill.label}`} skill={skill} />
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </article>
    </motion.div>
  );
}

/**
 * Editorial Bento Grid showcasing technical skills fetched dynamically from Sanity.
 */
export function SkillsSection({ data }: { data: SkillsSectionData | null }) {
  if (!data) {
    return null;
  }

  const hasHeading = Boolean(
    data.headingPrefix || data.headingHighlight || data.headingSuffix
  );

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden bg-background py-14 sm:py-18"
    >
      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          {data.eyebrow ? <SectionEyebrow label={data.eyebrow} /> : null}

          {hasHeading ? (
            <h2
              id="skills-heading"
              className="mt-4 text-3xl font-semibold tracking-tight text-brand sm:text-4xl"
            >
              {data.headingPrefix ? `${data.headingPrefix} ` : ""}
              {data.headingHighlight ? (
                <span className="relative isolate inline-block px-2 py-0.5 whitespace-nowrap">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 220 44"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 -z-10 h-full w-full overflow-visible"
                  >
                    <path
                      d="M4 9C58 5 162 4 215 7C219 16 219 28 214 37C156 40 60 41 6 38C1 29 1 18 4 9Z"
                      className="fill-primary/15 dark:fill-primary/22"
                    />
                  </svg>
                  {data.headingHighlight}
                </span>
              ) : null}
              {data.headingSuffix ?? ""}
            </h2>
          ) : null}

          {data.description ? (
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {data.description}
            </p>
          ) : null}
        </div>

        {data.groups.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-3.5 md:grid-cols-6 lg:grid-cols-12 lg:gap-4">
            {data.groups.map((group, index) => (
              <SkillBentoCell
                key={`${group.title}-${index}`}
                group={group}
                index={index}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
