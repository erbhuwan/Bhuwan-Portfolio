"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useIconHover } from "@animateicons/react";
import {
  BriefcaseIcon,
  GraduationCapIcon,
  UserIcon,
} from "@animateicons/react/lucide";
import { AboutTimeline } from "@/components/AboutTimeline";
import { CurvedStroke } from "@/components/CurvedHighlight";
import { InfiniteAboutGallery } from "@/components/InfiniteAboutGallery";
import { Separator } from "@/components/ui/separator";
import type {
  AboutSectionData,
  EducationItemData,
  ExperienceGroupData,
} from "@/lib/sanity/portfolio";
import { cn } from "@/lib/utils";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function SectionEyebrow({
  label,
  Icon,
}: {
  label: string;
  Icon: typeof UserIcon;
}) {
  const { ref, triggerProps } = useIconHover();

  return (
    <div
      {...triggerProps}
      className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card/90 px-3.5 py-1.5 shadow-2xs backdrop-blur-xs"
    >
      <Icon ref={ref} size={14} className="text-primary" />
      <span className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
        {label}
      </span>
    </div>
  );
}

function ExperienceStudioSpine({
  eyebrow,
  headingPrefix,
  headingHighlight,
  groups,
  shouldReduceMotion,
}: {
  eyebrow: string;
  headingPrefix: string;
  headingHighlight: string;
  groups: readonly ExperienceGroupData[];
  shouldReduceMotion: boolean | null;
}) {
  const [activeId, setActiveId] = useState<string | null>(null);

  if (groups.length === 0) return null;

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.48, ease: EASE_OUT }}
    >
      {eyebrow || headingPrefix || headingHighlight ? (
        <div>
          {eyebrow ? (
            <SectionEyebrow label={eyebrow} Icon={BriefcaseIcon} />
          ) : null}
          {headingPrefix || headingHighlight ? (
            <h3 className="mt-4 text-2xl font-semibold tracking-tight text-brand sm:text-3xl">
              {headingPrefix ? `${headingPrefix} ` : ""}
              {headingHighlight ? (
                <span className="relative inline-block whitespace-nowrap">
                  {headingHighlight}
                  <CurvedStroke
                    variant="wave"
                    strokeWidth={2.2}
                    className="-bottom-1 h-2"
                  />
                </span>
              ) : null}
            </h3>
          ) : null}
        </div>
      ) : null}

      <div
        onMouseLeave={() => setActiveId(null)}
        className="relative mt-9 ml-2 border-l border-border/85 pl-6 sm:mt-11 sm:ml-3 sm:pl-9"
      >
        <div className="space-y-8 sm:space-y-10">
          {groups.map((group) => (
            <div key={group.company} className="relative">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-2.5 -left-6 h-[2px] w-4 sm:-left-9 sm:w-6",
                  group.isCurrent ? "bg-primary" : "bg-border"
                )}
              />

              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h4 className="text-sm font-semibold tracking-wide text-brand uppercase">
                  {group.company}
                </h4>
                {group.context ? (
                  <span className="text-sm font-medium text-foreground/75">
                    {group.context}
                  </span>
                ) : null}
              </div>

              {group.roles.length > 0 ? (
                <div className="mt-2.5 divide-y divide-border/65 border-y border-border/65">
                  {group.roles.map((role) => {
                    const isActive = activeId === role.id;

                    return (
                      <div
                        key={role.id}
                        tabIndex={0}
                        onMouseEnter={() => setActiveId(role.id)}
                        onFocus={() => setActiveId(role.id)}
                        onBlur={() => setActiveId(null)}
                        className="group relative -mx-3 px-3 py-3.5 outline-none sm:-mx-4 sm:px-4"
                      >
                        {isActive && !shouldReduceMotion ? (
                          <motion.div
                            layoutId="studio-experience-highlight"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 34,
                            }}
                            className="pointer-events-none absolute inset-y-1 inset-x-0 rounded-lg bg-background/85"
                          />
                        ) : null}

                        <div className="relative z-10 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                            <h5 className="text-base font-semibold tracking-tight text-brand transition-colors group-hover:text-primary sm:text-lg">
                              {role.position}
                            </h5>
                            {role.meta ? (
                              <span className="text-sm font-medium text-foreground/70">
                                {role.meta}
                              </span>
                            ) : null}
                          </div>

                          <span className="shrink-0 text-sm font-semibold tabular-nums text-primary">
                            {role.period}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function EducationEditorialBand({
  eyebrow,
  headingPrefix,
  headingHighlight,
  watermark,
  items,
  shouldReduceMotion,
}: {
  eyebrow: string;
  headingPrefix: string;
  headingHighlight: string;
  watermark: string;
  items: readonly EducationItemData[];
  shouldReduceMotion: boolean | null;
}) {
  if (items.length === 0) return null;

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.48, ease: EASE_OUT }}
    >
      {eyebrow ? (
        <SectionEyebrow label={eyebrow} Icon={GraduationCapIcon} />
      ) : null}

      {headingPrefix || headingHighlight ? (
        <h3 className="mt-4 text-2xl font-semibold tracking-tight text-brand sm:text-3xl">
          {headingPrefix ? `${headingPrefix} ` : ""}
          {headingHighlight ? (
            <span className="relative inline-block whitespace-nowrap">
              {headingHighlight}
              <CurvedStroke
                variant="tilt"
                strokeWidth={2.2}
                className="-bottom-1 h-2"
              />
            </span>
          ) : null}
        </h3>
      ) : null}

      <div className="mt-7 divide-y divide-border/75 border-y border-border/75">
        {items.map((item, idx) => (
          <div
            key={`${item.degree}-${idx}`}
            className="grid grid-cols-1 items-baseline gap-4 py-6 sm:py-7 lg:grid-cols-12 lg:gap-8"
          >
            <div className="hidden lg:col-span-3 lg:block">
              {watermark ? (
                <span className="text-2xl font-bold tracking-tight text-brand/30 select-none sm:text-3xl">
                  {watermark}
                </span>
              ) : null}
            </div>

            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline sm:gap-6 lg:col-span-9">
              <div>
                <h4 className="text-lg font-semibold tracking-tight text-brand sm:text-xl">
                  {item.degree}
                </h4>
                <p className="mt-1 text-sm font-medium text-foreground/75 sm:text-base">
                  {item.institution}
                </p>
              </div>

              {item.period ? (
                <span className="shrink-0 text-sm font-semibold tabular-nums text-primary">
                  {item.period}
                </span>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

/**
 * Editorial About section driven dynamically by Sanity `aboutSection`.
 */
export function AboutSection({ data }: { data: AboutSectionData | null }) {
  const shouldReduceMotion = useReducedMotion();

  if (!data) {
    return null;
  }

  const hasIntro = Boolean(
    data.eyebrow ||
      data.headingPrefix ||
      data.headingHighlight ||
      data.paragraphs.length > 0 ||
      data.galleryPhotos.length > 0
  );
  const hasCredentials =
    data.experienceGroups.length > 0 || data.educationItems.length > 0;
  const hasJourney = data.journeyTimeline.length > 0;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-x-clip bg-card py-14 sm:py-20"
    >
      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {hasIntro ? (
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className={cn(
                "flex flex-col text-left lg:order-1",
                data.galleryPhotos.length > 0 ? "lg:col-span-6" : "lg:col-span-12"
              )}
            >
              {data.eyebrow ? (
                <SectionEyebrow label={data.eyebrow} Icon={UserIcon} />
              ) : null}

              {data.headingPrefix || data.headingHighlight ? (
                <h2
                  id="about-heading"
                  className="mt-4 text-3xl font-semibold tracking-tight text-brand sm:text-4xl"
                >
                  {data.headingPrefix ? `${data.headingPrefix} ` : ""}
                  {data.headingHighlight ? (
                    <span className="relative inline-block whitespace-nowrap">
                      {data.headingHighlight}
                      <CurvedStroke
                        variant="swoop"
                        strokeWidth={2.4}
                        className="-bottom-1.5 h-2.5"
                      />
                    </span>
                  ) : null}
                </h2>
              ) : null}

              {data.paragraphs.length > 0 ? (
                <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {data.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              ) : null}
            </motion.div>

            {data.galleryPhotos.length > 0 ? (
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
                className="lg:order-2 lg:col-span-6"
              >
                <InfiniteAboutGallery photos={data.galleryPhotos} />
              </motion.div>
            ) : null}
          </div>
        ) : null}

        {hasIntro && hasCredentials ? (
          <Separator className="my-12 bg-border/75 sm:my-16" />
        ) : null}

        {hasCredentials ? (
          <div className="space-y-14 sm:space-y-16">
            <ExperienceStudioSpine
              eyebrow={data.experienceEyebrow}
              headingPrefix={data.experienceHeadingPrefix}
              headingHighlight={data.experienceHeadingHighlight}
              groups={data.experienceGroups}
              shouldReduceMotion={shouldReduceMotion}
            />
            <EducationEditorialBand
              eyebrow={data.educationEyebrow}
              headingPrefix={data.educationHeadingPrefix}
              headingHighlight={data.educationHeadingHighlight}
              watermark={data.educationWatermark}
              items={data.educationItems}
              shouldReduceMotion={shouldReduceMotion}
            />
          </div>
        ) : null}

        {(hasIntro || hasCredentials) && hasJourney ? (
          <Separator className="my-12 bg-border/75 sm:my-16" />
        ) : null}

        {hasJourney ? (
          <AboutTimeline
            eyebrow={data.journeyEyebrow}
            headingPrefix={data.journeyHeadingPrefix}
            headingHighlight={data.journeyHeadingHighlight}
            headingSuffix={data.journeyHeadingSuffix}
            entries={data.journeyTimeline}
          />
        ) : null}
      </div>
    </section>
  );
}
