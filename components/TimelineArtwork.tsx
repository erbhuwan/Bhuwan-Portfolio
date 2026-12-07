"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import type { JourneyEntry } from "@/components/JourneyTimelineBackup";
import { cn } from "@/lib/utils";

const CX = 160;
const CY = 148;
const ARC_RADIUS = 88;
const INNER_ORBIT_RADIUS = 56;
const TICK_INNER_RADIUS = 100;
const TICK_MINOR_OUTER = 105;
const TICK_MAJOR_OUTER = 109;
const LABEL_RADIUS = 124;

const START_DEG = 135;
const END_DEG = 405;
const SWEEP_DEG = END_DEG - START_DEG;
const TOTAL_TICKS = 36;

function polarToCartesian(radius: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: Number((CX + radius * Math.cos(rad)).toFixed(2)),
    y: Number((CY + radius * Math.sin(rad)).toFixed(2)),
  };
}

function formatCompactYear(year: string): string {
  const lower = year.toLowerCase();
  if (lower.includes("present")) {
    return "Now";
  }
  const match = year.match(/\d{4}/);
  if (match) {
    return `’${match[0].slice(2)}`;
  }
  return year.slice(0, 5);
}

const ARC_START = polarToCartesian(ARC_RADIUS, START_DEG);
const ARC_END = polarToCartesian(ARC_RADIUS, END_DEG);
const MAIN_ARC_PATH = `M ${ARC_START.x} ${ARC_START.y} A ${ARC_RADIUS} ${ARC_RADIUS} 0 1 1 ${ARC_END.x} ${ARC_END.y}`;

const OUTER_START = polarToCartesian(TICK_INNER_RADIUS - 3, START_DEG);
const OUTER_END = polarToCartesian(TICK_INNER_RADIUS - 3, END_DEG);
const OUTER_HAIRLINE_PATH = `M ${OUTER_START.x} ${OUTER_START.y} A ${TICK_INNER_RADIUS - 3} ${TICK_INNER_RADIUS - 3} 0 1 1 ${OUTER_END.x} ${OUTER_END.y}`;

const INNER_START = polarToCartesian(INNER_ORBIT_RADIUS, START_DEG);
const INNER_END = polarToCartesian(INNER_ORBIT_RADIUS, END_DEG);
const INNER_ORBIT_PATH = `M ${INNER_START.x} ${INNER_START.y} A ${INNER_ORBIT_RADIUS} ${INNER_ORBIT_RADIUS} 0 1 1 ${INNER_END.x} ${INNER_END.y}`;

interface TimelineJourneyIllustrationProps {
  entries?: readonly JourneyEntry[];
  activeIndex?: number;
  onSelectChapter?: (index: number) => void;
}

/**
 * Open-canvas architectural chronograph dial for the About Journey timeline.
 * Plots the 2019–Present progression along a 270-degree watchmaker arc with an animated
 * crimson sweep and sweeping needle—no boxed cards, no repeated text, and no desk figure.
 */
export function TimelineJourneyIllustration({
  entries = [],
  activeIndex = 0,
  onSelectChapter,
}: TimelineJourneyIllustrationProps) {
  const shouldReduceMotion = useReducedMotion();
  const total = entries.length;
  const safeIndex = total > 0 ? Math.min(Math.max(0, activeIndex), total - 1) : 0;
  const progressRatio = total > 1 ? safeIndex / (total - 1) : 1;
  const activeAngleDeg = START_DEG + progressRatio * SWEEP_DEG;

  const targetAngle = useMotionValue(activeAngleDeg);
  const springAngle = useSpring(targetAngle, {
    stiffness: 220,
    damping: 26,
    restDelta: 0.01,
  });

  useEffect(() => {
    if (shouldReduceMotion) {
      targetAngle.jump(activeAngleDeg);
      springAngle.jump(activeAngleDeg);
    } else {
      targetAngle.set(activeAngleDeg);
    }
  }, [activeAngleDeg, shouldReduceMotion, springAngle, targetAngle]);

  const stemEndX = useTransform(
    springAngle,
    (deg) => CX + (ARC_RADIUS - 25) * Math.cos((deg * Math.PI) / 180)
  );
  const stemEndY = useTransform(
    springAngle,
    (deg) => CY + (ARC_RADIUS - 25) * Math.sin((deg * Math.PI) / 180)
  );
  const accentStartX = useTransform(
    springAngle,
    (deg) => CX + (ARC_RADIUS - 26) * Math.cos((deg * Math.PI) / 180)
  );
  const accentStartY = useTransform(
    springAngle,
    (deg) => CY + (ARC_RADIUS - 26) * Math.sin((deg * Math.PI) / 180)
  );
  const tipX = useTransform(
    springAngle,
    (deg) => CX + (ARC_RADIUS - 11) * Math.cos((deg * Math.PI) / 180)
  );
  const tipY = useTransform(
    springAngle,
    (deg) => CY + (ARC_RADIUS - 11) * Math.sin((deg * Math.PI) / 180)
  );
  const tailEndX = useTransform(
    springAngle,
    (deg) => CX - 18 * Math.cos((deg * Math.PI) / 180)
  );
  const tailEndY = useTransform(
    springAngle,
    (deg) => CY - 18 * Math.sin((deg * Math.PI) / 180)
  );
  const tailCapX = useTransform(
    springAngle,
    (deg) => CX - 19 * Math.cos((deg * Math.PI) / 180)
  );
  const tailCapY = useTransform(
    springAngle,
    (deg) => CY - 19 * Math.sin((deg * Math.PI) / 180)
  );

  if (total === 0) {
    return null;
  }

  return (
    <div className="mt-4 w-full max-w-[330px]">
      <svg
        viewBox="0 0 320 260"
        fill="none"
        role="img"
        aria-label="Interactive journey progression dial from first milestone to present"
        className="h-auto w-full overflow-visible select-none"
      >
        {/* Subtle outer hairline & watchmaker degree ticks */}
        <path
          d={OUTER_HAIRLINE_PATH}
          className="stroke-border/65"
          strokeWidth="1"
        />

        {Array.from({ length: TOTAL_TICKS + 1 }).map((_, tickIdx) => {
          const tickAngle = START_DEG + (tickIdx / TOTAL_TICKS) * SWEEP_DEG;
          const isMajor = tickIdx % 6 === 0;
          const p1 = polarToCartesian(TICK_INNER_RADIUS, tickAngle);
          const p2 = polarToCartesian(
            isMajor ? TICK_MAJOR_OUTER : TICK_MINOR_OUTER,
            tickAngle
          );

          return (
            <line
              key={tickIdx}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              className={isMajor ? "stroke-brand/45" : "stroke-border"}
              strokeWidth={isMajor ? "1.3" : "1"}
              strokeLinecap="round"
            />
          );
        })}

        {/* Subtle inner dashed orbit & crosshairs */}
        <path
          d={INNER_ORBIT_PATH}
          className="stroke-border/80"
          strokeWidth="1.1"
          strokeDasharray="2 5"
          strokeLinecap="round"
        />
        <path
          d={`M ${CX - 16} ${CY} H ${CX + 16} M ${CX} ${CY - 16} V ${CY + 16}`}
          className="stroke-border/70"
          strokeWidth="1"
          strokeLinecap="round"
        />

        {/* Base trajectory arc */}
        <path
          d={MAIN_ARC_PATH}
          className="stroke-border"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Animated crimson progress arc */}
        <motion.path
          d={MAIN_ARC_PATH}
          className="stroke-primary"
          strokeWidth="2.4"
          strokeLinecap="round"
          initial={false}
          animate={{ pathLength: progressRatio }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 220, damping: 28 }
          }
        />

        {/* Sweeping precision indicator needle anchored directly at (CX, CY) */}
        <g>
          <motion.line
            x1={CX}
            y1={CY}
            x2={tailEndX}
            y2={tailEndY}
            className="stroke-brand/45"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <motion.circle
            cx={tailCapX}
            cy={tailCapY}
            r="2.2"
            className="fill-card stroke-brand/60"
            strokeWidth="1.2"
          />
          <motion.line
            x1={CX}
            y1={CY}
            x2={stemEndX}
            y2={stemEndY}
            className="stroke-brand"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <motion.line
            x1={accentStartX}
            y1={accentStartY}
            x2={tipX}
            y2={tipY}
            className="stroke-primary"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>

        {/* Center pivot cap */}
        <circle
          cx={CX}
          cy={CY}
          r="5.5"
          className="fill-card stroke-brand"
          strokeWidth="1.6"
        />
        <circle cx={CX} cy={CY} r="2.2" className="fill-primary" />

        {/* Clickable milestone nodes & radial year labels */}
        {entries.map((entry, idx) => {
          const ratio = total > 1 ? idx / (total - 1) : 1;
          const angle = START_DEG + ratio * SWEEP_DEG;
          const nodePos = polarToCartesian(ARC_RADIUS, angle);
          const labelPos = polarToCartesian(LABEL_RADIUS, angle);
          const isActive = idx === safeIndex;
          const isCompleted = idx < safeIndex;

          return (
            <g
              key={`${entry.year}-${idx}`}
              role="button"
              tabIndex={0}
              aria-label={`Jump to ${entry.year}: ${entry.title}`}
              aria-pressed={isActive}
              onClick={() => onSelectChapter?.(idx)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onSelectChapter?.(idx);
                }
              }}
              className="group cursor-pointer focus:outline-none"
            >
              {/* Invisible generous hit target */}
              <circle cx={nodePos.x} cy={nodePos.y} r="14" fill="transparent" />

              {/* Active halo & keyboard focus ring */}
              <circle
                cx={nodePos.x}
                cy={nodePos.y}
                r="8"
                className={cn(
                  "transition-opacity duration-200",
                  isActive
                    ? "fill-primary/14 stroke-primary/45 opacity-100"
                    : "fill-transparent stroke-ring opacity-0 group-focus-visible:opacity-100"
                )}
                strokeWidth="1.2"
              />

              {/* Milestone dot */}
              <circle
                cx={nodePos.x}
                cy={nodePos.y}
                r={isActive ? 4.2 : 3}
                className={cn(
                  "transition-all duration-200",
                  isActive
                    ? "fill-primary stroke-card"
                    : isCompleted
                      ? "fill-brand stroke-card group-hover:fill-primary"
                      : "fill-card stroke-brand/45 group-hover:stroke-brand"
                )}
                strokeWidth="1.4"
              />

              {/* Compact radial year tick */}
              <text
                x={labelPos.x}
                y={labelPos.y}
                textAnchor="middle"
                dominantBaseline="central"
                className={cn(
                  "font-mono text-[10px] tracking-tight tabular-nums transition-colors duration-200",
                  isActive
                    ? "fill-primary font-semibold"
                    : isCompleted
                      ? "fill-brand/75 group-hover:fill-brand"
                      : "fill-muted-foreground/75 group-hover:fill-brand"
                )}
              >
                {formatCompactYear(entry.year)}
              </text>
            </g>
          );
        })}

        {/* Quiet lower horizon span caption */}
        <line
          x1={CX - 48}
          y1={CY + 62}
          x2={CX + 48}
          y2={CY + 62}
          className="stroke-border/80"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <text
          x={CX}
          y={CY + 78}
          textAnchor="middle"
          className="fill-muted-foreground/80 font-mono text-[9.5px] tracking-[0.18em] uppercase"
        >
          Evolution Arc
        </text>
      </svg>
    </div>
  );
}
