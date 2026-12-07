"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  markOpeningLoaderPlayed,
  useLoaderState,
} from "@/components/LoaderContext";

const MIN_LOADER_MS = 4200;
const FADE_DURATION_MS = 700;
const FLIGHT_DURATION_S = 0.75;

interface BrandFlight {
  top: number;
  left: number;
  fontSize: string;
  deltaX: number;
  deltaY: number;
  scale: number;
}

interface SiteLoaderProps {
  brandName?: string;
  loaderRole?: string;
  portraitUrl?: string | null;
}

/**
 * Full-screen opening loader shown on initial site load.
 * Plays the portrait wipe, script signature, swash draw, and role fade,
 * then glides the brand wordmark into the left side of the navbar.
 */
export function SiteLoader({
  brandName,
  loaderRole,
  portraitUrl,
}: SiteLoaderProps) {
  const hasLoaderContent = Boolean(brandName || portraitUrl);
  const [isDone, setIsDone] = useState(!hasLoaderContent);
  const [isMounted, setIsMounted] = useState(hasLoaderContent);
  const [flight, setFlight] = useState<BrandFlight | null>(null);
  const loaderBrandRef = useRef<HTMLSpanElement | null>(null);
  const hasCompletedFlightRef = useRef(false);

  const {
    shouldSkipLoader,
    isLoaderDone,
    navBrandRef,
    markLoaderDone,
    markBrandLanded,
  } = useLoaderState();

  useEffect(() => {
    if (!hasLoaderContent) {
      markBrandLanded();
      markLoaderDone();
      return;
    }

    if (shouldSkipLoader || isLoaderDone) {
      return;
    }

    markOpeningLoaderPlayed();

    const start = performance.now();
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const minDuration = prefersReducedMotion ? 200 : MIN_LOADER_MS;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    let unmountTimer: ReturnType<typeof setTimeout> | undefined;
    let safetyLandTimer: ReturnType<typeof setTimeout> | undefined;

    const completeLanding = () => {
      if (hasCompletedFlightRef.current) return;
      hasCompletedFlightRef.current = true;
      markBrandLanded();
      setFlight(null);
    };

    const finishLoading = () => {
      const elapsed = performance.now() - start;
      const wait = Math.max(0, minDuration - elapsed);

      hideTimer = setTimeout(() => {
        const fromEl = loaderBrandRef.current;
        const toEl = navBrandRef.current;

        if (!prefersReducedMotion && fromEl && toEl) {
          const fromRect = fromEl.getBoundingClientRect();
          const toRect = toEl.getBoundingClientRect();

          if (fromRect.width > 0 && toRect.width > 0) {
            const computed = window.getComputedStyle(fromEl);
            setFlight({
              top: fromRect.top,
              left: fromRect.left,
              fontSize: computed.fontSize,
              deltaX: toRect.left - fromRect.left,
              deltaY: toRect.top - fromRect.top,
              scale: toRect.width / fromRect.width,
            });
            safetyLandTimer = setTimeout(
              completeLanding,
              FLIGHT_DURATION_S * 1000 + 250
            );
          } else {
            completeLanding();
          }
        } else {
          completeLanding();
        }

        setIsDone(true);
        markLoaderDone();
        document.body.style.overflow = previousOverflow;

        unmountTimer = setTimeout(
          () => {
            completeLanding();
            setIsMounted(false);
          },
          Math.max(FADE_DURATION_MS, FLIGHT_DURATION_S * 1000) + 150
        );
      }, wait);
    };

    if (document.readyState === "complete") {
      finishLoading();
    } else {
      window.addEventListener("load", finishLoading, { once: true });
    }

    return () => {
      window.removeEventListener("load", finishLoading);
      if (hideTimer) clearTimeout(hideTimer);
      if (unmountTimer) clearTimeout(unmountTimer);
      if (safetyLandTimer) clearTimeout(safetyLandTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [
    hasLoaderContent,
    shouldSkipLoader,
    isLoaderDone,
    markBrandLanded,
    markLoaderDone,
    navBrandRef,
  ]);

  const handleFlightComplete = () => {
    if (hasCompletedFlightRef.current) return;
    hasCompletedFlightRef.current = true;
    markBrandLanded();
    setFlight(null);
  };

  if (!hasLoaderContent || shouldSkipLoader || !isMounted) {
    return null;
  }

  return (
    <>
      <div
        id="site-loader"
        role="status"
        aria-label="Loading"
        aria-live="polite"
        className={cn(
          "loader-root fixed inset-0 z-50 grid place-items-center bg-background transition-all duration-700 ease-out",
          isDone
            ? "pointer-events-none invisible opacity-0"
            : "visible opacity-100"
        )}
      >
        <div className="flex flex-col items-center px-[5vw] pb-[4vh] text-center">
          {portraitUrl ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={portraitUrl}
              alt={brandName ? `Portrait of ${brandName}` : ""}
              fetchPriority="high"
              className="loader-portrait-wipe block h-[min(44vh,440px)] w-auto select-none"
            />
          ) : null}

          {brandName ? (
            <span
              ref={loaderBrandRef}
              className={cn(
                "loader-name-write font-script -mt-[1vh] inline-block whitespace-nowrap text-[clamp(56px,13vw,108px)] leading-[1.15] font-bold text-primary",
                flight && "opacity-0"
              )}
            >
              {brandName}
            </span>
          ) : null}

          <svg
            className="mt-[0.4vh] w-[min(52vw,300px)] overflow-visible"
            viewBox="0 0 300 24"
            aria-hidden="true"
          >
            <path
              pathLength={1}
              d="M4 16C60 4 120 22 180 12S270 6 296 10"
              className="loader-swash-draw fill-none stroke-primary [stroke-linecap:round] [stroke-width:2.2]"
            />
          </svg>

          {loaderRole ? (
            <p className="loader-role-fade mt-[2.2vh] indent-[0.32em] text-[13px] font-semibold tracking-[0.32em] text-muted-foreground uppercase">
              {loaderRole}
            </p>
          ) : null}
        </div>
      </div>

      {flight && brandName ? (
        <motion.span
          aria-hidden="true"
          initial={{ x: 0, y: 0, scale: 1 }}
          animate={{
            x: flight.deltaX,
            y: flight.deltaY,
            scale: flight.scale,
          }}
          transition={{
            duration: FLIGHT_DURATION_S,
            ease: [0.22, 1, 0.36, 1],
          }}
          onAnimationComplete={handleFlightComplete}
          style={{
            top: flight.top,
            left: flight.left,
            fontSize: flight.fontSize,
            transformOrigin: "top left",
          }}
          className="font-script pointer-events-none fixed z-[60] inline-block whitespace-nowrap leading-[1.15] font-bold text-primary select-none"
        >
          {brandName}
        </motion.span>
      ) : null}
    </>
  );
}
