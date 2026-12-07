"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useIconHover } from "@animateicons/react";
import { MilestoneIcon } from "@animateicons/react/lucide";
import { CurvedStroke } from "@/components/CurvedHighlight";
import { cn } from "@/lib/utils";

export interface JourneyEntry {
  year: string;
  title: string;
  description: string;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function TimelineEyebrow() {
  const { ref, triggerProps } = useIconHover();

  return (
    <div
      {...triggerProps}
      className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card/90 px-3.5 py-1.5 shadow-2xs backdrop-blur-xs"
    >
      <MilestoneIcon ref={ref} size={14} className="text-primary" />
      <span className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
        Journey
      </span>
    </div>
  );
}

function TimelineMilestoneRow({
  item,
  index,
  isLatest,
  shouldReduceMotion,
}: {
  item: JourneyEntry;
  index: number;
  isLatest: boolean;
  shouldReduceMotion: boolean | null;
}) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const isInFocus = useInView(rowRef, {
    margin: "-32% 0px -32% 0px",
  });
  const isHighlighted = shouldReduceMotion || isInFocus || isLatest;
  const stepNumber = String(index + 1).padStart(2, "0");

  return (
    <div
      ref={rowRef}
      className={cn(
        "flex justify-start md:gap-10",
        index === 0 ? "pt-2 md:pt-4" : "pt-12 md:pt-20"
      )}
    >
      <div className="sticky top-28 z-20 flex max-w-xs flex-col self-start md:w-full md:flex-row md:items-center lg:max-w-sm">
        <div
          className={cn(
            "absolute left-0 flex size-10 items-center justify-center rounded-full border bg-card transition-all duration-300 md:size-11",
            isHighlighted
              ? "border-primary/50 shadow-sm ring-4 ring-primary/10"
              : "border-border/85"
          )}
        >
          <div
            className={cn(
              "size-3 rounded-full transition-all duration-300",
              isHighlighted
                ? "scale-105 bg-primary"
                : "bg-muted-foreground/30"
            )}
          />
        </div>

        <h4
          className={cn(
            "hidden pl-16 text-3xl font-bold tracking-tighter transition-colors duration-300 md:block md:pl-20 lg:text-[2.75rem]",
            isLatest
              ? "text-primary"
              : isHighlighted
                ? "text-brand"
                : "text-brand/25"
          )}
        >
          {item.year}
        </h4>
      </div>

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: EASE_OUT }}
        className={cn(
          "relative ml-8 w-full border-l-2 py-1 pr-2 pl-6 transition-colors duration-300 md:ml-2 md:pl-7",
          isHighlighted ? "border-primary/45" : "border-border/60"
        )}
      >
        <div className="mb-2 flex items-baseline justify-between gap-3 md:hidden">
          <h4
            className={cn(
              "text-2xl font-bold tracking-tight transition-colors duration-300",
              isLatest
                ? "text-primary"
                : isHighlighted
                  ? "text-brand"
                  : "text-brand/40"
            )}
          >
            {item.year}
          </h4>
          <span className="font-mono text-[11px] text-muted-foreground/60">
            {stepNumber}
          </span>
        </div>

        <div className="flex items-baseline justify-between gap-4">
          <h5 className="text-lg font-semibold tracking-tight text-brand sm:text-xl">
            {item.title}
          </h5>
          <span className="hidden shrink-0 font-mono text-[11px] font-medium text-muted-foreground/55 md:inline">
            {stepNumber}
          </span>
        </div>

        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {item.description}
        </p>
      </motion.div>
    </div>
  );
}

/**
 * Backup of the vertical scroll-beam timeline layout.
 */
export function JourneyTimelineBackup({
  entries,
}: {
  entries: readonly JourneyEntry[];
}) {
  const shouldReduceMotion = useReducedMotion();
  const listRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [lineHeight, setLineHeight] = useState(0);

  useEffect(() => {
    const node = listRef.current;
    if (!node) return;

    const updateHeight = () => {
      setLineHeight(node.getBoundingClientRect().height);
    };

    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 25%", "end 80%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });

  const progress = shouldReduceMotion ? scrollYProgress : smoothProgress;
  const heightTransform = useTransform(progress, [0, 1], [0, lineHeight]);
  const opacityTransform = useTransform(progress, [0, 0.06], [0, 1]);

  return (
    <div ref={containerRef} className="w-full">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <TimelineEyebrow />
          <h3 className="mt-4 text-2xl font-semibold tracking-tight text-brand sm:text-3xl">
            My journey from{" "}
            <span className="relative inline-block whitespace-nowrap">
              2019
              <CurvedStroke
                variant="arch"
                strokeWidth={2.1}
                className="-bottom-1 h-2"
              />
            </span>{" "}
            to present.
          </h3>
        </div>
        <span className="font-mono text-xs text-muted-foreground">
          2019 – 2026
        </span>
      </div>

      <div ref={listRef} className="relative mt-10 pb-8 sm:mt-12">
        {entries.map((item, index) => (
          <TimelineMilestoneRow
            key={item.year}
            item={item}
            index={index}
            isLatest={index === entries.length - 1}
            shouldReduceMotion={shouldReduceMotion}
          />
        ))}

        <div
          aria-hidden="true"
          style={{ height: lineHeight ? `${lineHeight}px` : undefined }}
          className="pointer-events-none absolute top-0 left-[19px] w-[2px] overflow-hidden bg-border/55 [mask-image:linear-gradient(to_bottom,transparent_0%,black_6%,black_94%,transparent_100%)] md:left-[21px]"
        >
          <motion.div
            style={{
              height: shouldReduceMotion ? lineHeight : heightTransform,
              opacity: shouldReduceMotion ? 1 : opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[2px] rounded-full bg-gradient-to-t from-primary via-primary/75 to-brand/25"
          />
          <motion.div
            style={{
              height: shouldReduceMotion ? lineHeight : heightTransform,
              opacity: shouldReduceMotion ? 0.5 : opacityTransform,
            }}
            className="absolute -inset-x-[2px] top-0 w-[6px] rounded-full bg-gradient-to-t from-primary/65 via-primary/25 to-transparent blur-[3px]"
          />
        </div>
      </div>
    </div>
  );
}
