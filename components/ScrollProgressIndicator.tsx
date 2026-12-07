"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { useIconHover } from "@animateicons/react";
import { ArrowUpIcon } from "@animateicons/react/lucide";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const SHOW_AFTER_PX = 48;

/**
 * Floating bottom-right radial scroll progress indicator that fills clockwise
 * as the page scrolls and acts as a quick scroll-to-top control.
 */
export function ScrollProgressIndicator() {
  const { scrollY, scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const { ref, triggerProps } = useIconHover();
  const [isVisible, setIsVisible] = useState(false);
  const [percent, setPercent] = useState(0);

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsVisible(latest > SHOW_AFTER_PX);
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setPercent(Math.min(100, Math.max(0, Math.round(latest * 100))));
  });

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-4 bottom-4 z-30 sm:right-6 sm:bottom-6"
        >
          <Tooltip>
            <TooltipTrigger
              render={
                <button
                  type="button"
                  onClick={handleScrollTop}
                  aria-label={`Scroll to top (${percent}% read)`}
                  {...triggerProps}
                  className="group relative flex size-11 items-center justify-center rounded-full bg-card/90 shadow-md backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 44 44"
                    className="pointer-events-none absolute inset-0 size-full -rotate-90"
                  >
                    <circle
                      cx="22"
                      cy="22"
                      r="19"
                      fill="none"
                      strokeWidth="2"
                      className="stroke-border/80"
                    />
                    <motion.circle
                      cx="22"
                      cy="22"
                      r="19"
                      fill="none"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      className="stroke-primary"
                      style={{
                        pathLength: shouldReduceMotion
                          ? scrollYProgress
                          : smoothProgress,
                      }}
                    />
                  </svg>

                  <span className="font-mono text-[10px] font-semibold tabular-nums text-brand transition-opacity duration-150 group-hover:opacity-0">
                    {percent}%
                  </span>
                  <ArrowUpIcon
                    ref={ref}
                    size={15}
                    className="absolute text-primary opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                  />
                </button>
              }
            />
            <TooltipContent side="left" sideOffset={10}>
              Back to top · {percent}%
            </TooltipContent>
          </Tooltip>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
