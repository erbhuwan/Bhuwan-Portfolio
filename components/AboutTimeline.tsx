"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { useIconHover } from "@animateicons/react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  MilestoneIcon,
} from "@animateicons/react/lucide";
import { TextMorph } from "torph/react";
import { CurvedStroke } from "@/components/CurvedHighlight";
import type { JourneyEntry } from "@/components/JourneyTimelineBackup";
import { TimelineJourneyIllustration } from "@/components/TimelineArtwork";
import { cn } from "@/lib/utils";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function TimelineEyebrow({ label }: { label: string }) {
  const { ref, triggerProps } = useIconHover();

  return (
    <div
      {...triggerProps}
      className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card/90 px-3.5 py-1.5 shadow-2xs backdrop-blur-xs"
    >
      <MilestoneIcon ref={ref} size={14} className="text-primary" />
      <span className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
        {label}
      </span>
    </div>
  );
}

function StepButton({
  direction,
  disabled,
  onClick,
}: {
  direction: "prev" | "next";
  disabled: boolean;
  onClick: () => void;
}) {
  const { ref, triggerProps } = useIconHover();
  const Icon = direction === "prev" ? ArrowLeftIcon : ArrowRightIcon;

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous milestone" : "Next milestone"}
      {...triggerProps}
      className="inline-flex size-8 items-center justify-center rounded-md border border-border/85 text-brand transition-colors hover:border-brand/40 hover:bg-background disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Icon ref={ref} size={14} />
    </button>
  );
}

interface AboutTimelineProps {
  eyebrow?: string;
  headingPrefix?: string;
  headingHighlight?: string;
  headingSuffix?: string;
  entries: readonly JourneyEntry[];
}

/**
 * Natural-scroll editorial chronicle timeline: all milestones flow naturally without empty scroll gaps,
 * while a sticky architectural spotlight morphs the active year, chapter, and title via Torph on scroll.
 */
export function AboutTimeline({
  eyebrow,
  headingPrefix,
  headingHighlight,
  headingSuffix,
  entries,
}: AboutTimelineProps) {
  const shouldReduceMotion = useReducedMotion();
  const listRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const programmaticLockUntilRef = useRef<number>(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const total = entries.length;
  const safeIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0;
  const activeEntry = entries[safeIndex];
  const isLatest = safeIndex === total - 1;
  const chapterLabel = String(safeIndex + 1).padStart(2, "0");
  const totalLabel = String(total).padStart(2, "0");

  const { scrollY } = useScroll();
  const { scrollYProgress: listProgress } = useScroll({
    target: listRef,
    offset: ["start 35%", "end 55%"],
  });

  const smoothProgress = useSpring(listProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const syncActiveFromScroll = useCallback(() => {
    if (performance.now() < programmaticLockUntilRef.current) return;

    const listEl = listRef.current;
    if (!listEl) return;

    const vh = window.innerHeight;
    const listRect = listEl.getBoundingClientRect();
    const atDocBottom =
      window.scrollY + vh >= document.documentElement.scrollHeight - 24;

    if (listRect.top > vh * 0.44) {
      setActiveIndex((prev) => (prev === 0 ? prev : 0));
      return;
    }

    if (atDocBottom || listRect.bottom <= vh * 0.44) {
      setActiveIndex((prev) => (prev === total - 1 ? prev : total - 1));
      return;
    }

    const focalY = vh * 0.36;
    let bestIndex = 0;
    let bestDistance = Number.POSITIVE_INFINITY;

    for (let i = 0; i < total; i += 1) {
      const node = itemRefs.current[i];
      if (!node) continue;
      const rect = node.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const distance = Math.abs(center - focalY);
      if (distance < bestDistance) {
        bestDistance = distance;
        bestIndex = i;
      }
    }

    setActiveIndex((prev) => (prev === bestIndex ? prev : bestIndex));
  }, [total]);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(syncActiveFromScroll);
    window.addEventListener("resize", syncActiveFromScroll);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", syncActiveFromScroll);
    };
  }, [syncActiveFromScroll]);

  useMotionValueEvent(scrollY, "change", syncActiveFromScroll);

  const scrollToChapter = (index: number) => {
    const safeIndex = Math.max(0, Math.min(total - 1, index));
    programmaticLockUntilRef.current =
      performance.now() + (shouldReduceMotion ? 50 : 650);
    setActiveIndex(safeIndex);

    const node = itemRefs.current[safeIndex];
    if (!node) return;

    const rect = node.getBoundingClientRect();
    const targetY = window.scrollY + rect.top - window.innerHeight * 0.3;

    window.scrollTo({
      top: Math.max(0, targetY),
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  };

  if (total === 0 || !activeEntry) {
    return null;
  }

  const hasHeading = Boolean(
    headingPrefix || headingHighlight || headingSuffix
  );

  return (
    <div className="w-full">
      {eyebrow || hasHeading ? (
        <div className="max-w-2xl">
          {eyebrow ? <TimelineEyebrow label={eyebrow} /> : null}
          {hasHeading ? (
            <h3 className="mt-4 text-2xl font-semibold tracking-tight text-brand sm:text-3xl">
              {headingPrefix ? `${headingPrefix} ` : ""}
              {headingHighlight ? (
                <span className="relative inline-block whitespace-nowrap">
                  {headingHighlight}
                  <CurvedStroke
                    variant="arch"
                    strokeWidth={2.1}
                    className="-bottom-1 h-2"
                  />
                </span>
              ) : null}
              {headingSuffix ? ` ${headingSuffix}` : ""}
            </h3>
          ) : null}
        </div>
      ) : null}

      {/* Mobile Compact Sticky Morphed Chapter Bar */}
      <div className="sticky top-16 z-20 -mx-4 mt-6 border-y border-border/75 bg-card/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <span className="inline-flex items-baseline text-xs font-semibold tracking-wider text-foreground/70 uppercase tabular-nums">
              <TextMorph
                as="span"
                duration={280}
                className="inline-block align-baseline text-brand"
              >
                {chapterLabel}
              </TextMorph>
              <span>/{totalLabel}</span>
            </span>
            <span
              className={cn(
                "text-lg font-bold tracking-tight transition-colors",
                isLatest ? "text-primary" : "text-brand"
              )}
            >
              <TextMorph as="span" duration={360} className="inline-block">
                {activeEntry.year}
              </TextMorph>
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <StepButton
              direction="prev"
              disabled={safeIndex === 0}
              onClick={() => scrollToChapter(safeIndex - 1)}
            />
            <StepButton
              direction="next"
              disabled={safeIndex === total - 1}
              onClick={() => scrollToChapter(safeIndex + 1)}
            />
          </div>
        </div>
      </div>

      {/* Natural Two-Column Split: Content Left + Sticky Date & Illustration Right */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Natural Flowing Milestones List (Content) */}
        <div
          ref={listRef}
          className="relative divide-y divide-border/75 border-y border-border/75 lg:order-1 lg:col-span-7"
        >
          {/* Subtle scroll-progress rail along the right edge facing the sticky column */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-[2px] bg-border/50 lg:block"
          >
            <motion.div
              style={{
                scaleY: shouldReduceMotion ? listProgress : smoothProgress,
              }}
              className="h-full w-full origin-top bg-primary/45"
            />
          </div>
          {entries.map((entry, index) => {
            const isActive = index === safeIndex;
            const isEntryLatest = index === total - 1;
            const stepNumber = String(index + 1).padStart(2, "0");

            return (
              <motion.div
                key={entry.year}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                onClick={() => scrollToChapter(index)}
                className="group relative cursor-pointer py-7 transition-colors sm:py-9"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-7 bottom-7 left-0 w-[2px] transition-colors duration-300 sm:top-9 sm:bottom-9 lg:right-0 lg:left-auto",
                    isActive
                      ? "bg-primary"
                      : "bg-transparent group-hover:bg-border"
                  )}
                />

                <div className="pl-5 sm:pl-6 lg:pr-6 lg:pl-0">
                  <div className="flex items-baseline justify-between gap-4">
                    <span
                      className={cn(
                        "text-sm font-semibold tabular-nums transition-colors duration-300",
                        isEntryLatest || isActive
                          ? "text-primary"
                          : "text-foreground/70 group-hover:text-brand"
                      )}
                    >
                      {entry.year}
                    </span>

                    <span className="text-xs font-medium tabular-nums text-muted-foreground/80">
                      {stepNumber}
                    </span>
                  </div>

                  <h4
                    className={cn(
                      "mt-2 text-lg font-semibold tracking-tight transition-colors duration-300 sm:text-xl",
                      isActive
                        ? "text-brand"
                        : "text-brand/80 group-hover:text-brand"
                    )}
                  >
                    {entry.title}
                  </h4>

                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {entry.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Right Desktop Sticky Date Spotlight & Single Illustration */}
        <div className="hidden lg:order-2 lg:col-span-5 lg:sticky lg:top-20 lg:flex lg:flex-col lg:self-start lg:py-2">
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-baseline gap-1.5 text-xs font-semibold tracking-wider text-foreground/70 uppercase tabular-nums">
              <span>Chapter</span>
              <TextMorph
                as="span"
                duration={320}
                className="inline-block align-baseline text-brand"
              >
                {chapterLabel}
              </TextMorph>
              <span>/ {totalLabel}</span>
            </span>

            <div className="flex items-center gap-1.5">
              <StepButton
                direction="prev"
                disabled={safeIndex === 0}
                onClick={() => scrollToChapter(safeIndex - 1)}
              />
              <StepButton
                direction="next"
                disabled={safeIndex === total - 1}
                onClick={() => scrollToChapter(safeIndex + 1)}
              />
            </div>
          </div>

          <div className="mt-6">
            <p
              className={cn(
                "max-w-full text-4xl leading-[1.08] font-bold tracking-tighter transition-colors duration-300 xl:text-5xl",
                isLatest ? "text-primary" : "text-brand"
              )}
            >
              <TextMorph
                as="span"
                duration={420}
                className="inline-block max-w-full"
              >
                {activeEntry.year}
              </TextMorph>
            </p>

            <h4 className="mt-4 max-w-full text-xl leading-snug font-semibold tracking-tight text-brand">
              <TextMorph
                as="span"
                duration={380}
                className="inline-block max-w-full"
              >
                {activeEntry.title}
              </TextMorph>
            </h4>
          </div>

          <TimelineJourneyIllustration
            entries={entries}
            activeIndex={safeIndex}
            onSelectChapter={scrollToChapter}
          />
        </div>
      </div>
    </div>
  );
}
