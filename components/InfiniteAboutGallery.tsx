"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useIconHover } from "@animateicons/react";
import { ArrowLeftIcon, ArrowRightIcon } from "@animateicons/react/lucide";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export interface AboutPhotoItem {
  src: string;
  alt: string;
}

const CARD_WIDTH = 158;
const CARD_HEIGHT = 172;
const CARD_GAP = 10;
const STEP_X = CARD_WIDTH + CARD_GAP;
const STEP_Y = CARD_HEIGHT + CARD_GAP;
const STAGGER_Y = Math.round(STEP_Y * 0.42);
const OVERSCAN = 160;
const SLANT_RAD = (-7 * Math.PI) / 180;
const COS_INV = Math.cos(-SLANT_RAD);
const SIN_INV = Math.sin(-SLANT_RAD);
const DRAG_THRESHOLD_PX = 6;
const FRICTION = 0.93;
const IDLE_DRIFT_X = -0.25;
const IDLE_DRIFT_Y = -0.14;

interface PreviewNavButtonProps {
  direction: "prev" | "next";
  onClick: () => void;
}

function PreviewNavButton({ direction, onClick }: PreviewNavButtonProps) {
  const { ref, triggerProps } = useIconHover({ trigger: "both" });
  const Icon = direction === "prev" ? ArrowLeftIcon : ArrowRightIcon;

  return (
    <button
      type="button"
      aria-label={direction === "prev" ? "Previous image" : "Next image"}
      onMouseEnter={triggerProps.onMouseEnter}
      onMouseLeave={triggerProps.onMouseLeave}
      onClick={(event) => {
        triggerProps.onClick?.(event);
        onClick();
      }}
      className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-card/95 text-brand shadow-sm backdrop-blur-xs transition-colors hover:border-brand/45 hover:bg-card hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Icon ref={ref} size={17} />
    </button>
  );
}

interface PhotoPreviewDialogProps {
  photos: readonly AboutPhotoItem[];
  activeIndex: number | null;
  onIndexChange: (nextIndex: number | null) => void;
}

function PhotoPreviewDialog({
  photos,
  activeIndex,
  onIndexChange,
}: PhotoPreviewDialogProps) {
  const shouldReduceMotion = useReducedMotion();
  const isOpen = activeIndex !== null;
  const total = photos.length;
  const safeIndex = activeIndex ?? 0;
  const current = photos[safeIndex];

  const handlePrev = () => {
    if (activeIndex === null) return;
    onIndexChange((activeIndex - 1 + total) % total);
  };

  const handleNext = () => {
    if (activeIndex === null) return;
    onIndexChange((activeIndex + 1) % total);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onIndexChange((safeIndex - 1 + total) % total);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        onIndexChange((safeIndex + 1) % total);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onIndexChange, safeIndex, total]);

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onIndexChange(null);
      }}
    >
      <DialogContent className="max-w-xl overflow-hidden border-border bg-card/98 p-3 backdrop-blur-md sm:p-4">
        <DialogTitle className="sr-only">{current.alt}</DialogTitle>

        <div className="relative flex items-center justify-center overflow-hidden rounded-none bg-muted/35 p-2 sm:p-4">
          <div className="relative flex h-[340px] w-full items-center justify-center overflow-hidden rounded-none sm:h-[430px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.src}
                initial={
                  shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.96 }
                }
                transition={{ duration: 0.2 }}
                className="relative flex h-full w-full items-center justify-center"
              >
                <Image
                  src={current.src}
                  alt={current.alt}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 90vw, 560px"
                  className="object-contain"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {total > 1 ? (
            <>
              <div className="absolute top-1/2 left-3 z-10 -translate-y-1/2">
                <PreviewNavButton direction="prev" onClick={handlePrev} />
              </div>
              <div className="absolute top-1/2 right-3 z-10 -translate-y-1/2">
                <PreviewNavButton direction="next" onClick={handleNext} />
              </div>
            </>
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Borderless endless 2D Infinite Photo Grid rendered directly as the ambient left-side canvas.
 * Clicking any image opens a clean minimalist preview with single left/right navigation.
 */
export function InfiniteAboutGallery({
  photos,
}: {
  photos: readonly AboutPhotoItem[];
}) {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [viewport, setViewport] = useState({ width: 520, height: 420 });
  const [offset, setOffset] = useState({ x: -24, y: -28 });
  const [isDragging, setIsDragging] = useState(false);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);

  const offsetRef = useRef({ x: -24, y: -28 });
  const velocityRef = useRef({ vx: 0, vy: 0 });
  const isDraggingRef = useRef(false);
  const isHoveredRef = useRef(false);
  const isPreviewOpenRef = useRef(false);
  const dragDistanceRef = useRef(0);
  const suppressClickRef = useRef(false);
  const pointerCaptureActiveRef = useRef(false);
  const activePointerIdRef = useRef<number | null>(null);
  const lastPointerRef = useRef({ x: 0, y: 0, time: 0 });

  useEffect(() => {
    isPreviewOpenRef.current = previewIndex !== null;
  }, [previewIndex]);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const updateSize = () => {
      const rect = node.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setViewport({ width: rect.width, height: rect.height });
      }
    };
    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      if (!isDraggingRef.current && !isPreviewOpenRef.current) {
        const { vx, vy } = velocityRef.current;
        const speed = Math.hypot(vx, vy);

        if (speed >= 0.12) {
          offsetRef.current = {
            x: offsetRef.current.x + vx,
            y: offsetRef.current.y + vy,
          };
          velocityRef.current = {
            vx: vx * FRICTION,
            vy: vy * FRICTION,
          };
          setOffset(offsetRef.current);
        } else {
          velocityRef.current = { vx: 0, vy: 0 };
          if (!isHoveredRef.current && !shouldReduceMotion) {
            offsetRef.current = {
              x: offsetRef.current.x + IDLE_DRIFT_X,
              y: offsetRef.current.y + IDLE_DRIFT_Y,
            };
            setOffset(offsetRef.current);
          }
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [shouldReduceMotion]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    isDraggingRef.current = true;
    setIsDragging(true);
    dragDistanceRef.current = 0;
    suppressClickRef.current = false;
    pointerCaptureActiveRef.current = false;
    activePointerIdRef.current = event.pointerId;
    velocityRef.current = { vx: 0, vy: 0 };
    lastPointerRef.current = {
      x: event.clientX,
      y: event.clientY,
      time: performance.now(),
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || activePointerIdRef.current !== event.pointerId) {
      return;
    }

    const dx = event.clientX - lastPointerRef.current.x;
    const dy = event.clientY - lastPointerRef.current.y;
    dragDistanceRef.current += Math.hypot(dx, dy);

    if (dragDistanceRef.current >= DRAG_THRESHOLD_PX) {
      suppressClickRef.current = true;
      if (!pointerCaptureActiveRef.current && containerRef.current) {
        pointerCaptureActiveRef.current = true;
        try {
          containerRef.current.setPointerCapture(event.pointerId);
        } catch {
          // Ignore synthetic pointer capture error
        }
      }
    }

    if (suppressClickRef.current) {
      const localDx = dx * COS_INV - dy * SIN_INV;
      const localDy = dx * SIN_INV + dy * COS_INV;

      offsetRef.current = {
        x: offsetRef.current.x + localDx,
        y: offsetRef.current.y + localDy,
      };
      setOffset(offsetRef.current);

      const now = performance.now();
      const dt = Math.max(8, now - lastPointerRef.current.time);
      const scale = 16 / dt;
      velocityRef.current = {
        vx: Math.max(-24, Math.min(24, localDx * scale)),
        vy: Math.max(-24, Math.min(24, localDy * scale)),
      };
    }

    lastPointerRef.current = {
      x: event.clientX,
      y: event.clientY,
      time: performance.now(),
    };
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || activePointerIdRef.current !== event.pointerId) {
      return;
    }
    isDraggingRef.current = false;
    setIsDragging(false);
    activePointerIdRef.current = null;

    if (pointerCaptureActiveRef.current && containerRef.current) {
      try {
        containerRef.current.releasePointerCapture(event.pointerId);
      } catch {
        // Ignore release error
      }
    }
    pointerCaptureActiveRef.current = false;
  };

  const total = photos.length;
  const minCol = Math.floor((-offset.x - OVERSCAN) / STEP_X);
  const maxCol = Math.ceil((viewport.width - offset.x + OVERSCAN) / STEP_X);
  const minRow = Math.floor((-offset.y - OVERSCAN) / STEP_Y);
  const maxRow = Math.ceil((viewport.height - offset.y + OVERSCAN) / STEP_Y);

  const visibleTiles: {
    key: string;
    x: number;
    y: number;
    photoIndex: number;
    photo: AboutPhotoItem;
  }[] = [];

  for (let col = minCol; col <= maxCol; col += 1) {
    const isOddCol = ((col % 2) + 2) % 2 === 1;
    const colStagger = isOddCol ? STAGGER_Y : 0;

    for (let row = minRow; row <= maxRow; row += 1) {
      const photoIndex = (((col * 3 + row * 5) % total) + total) % total;
      visibleTiles.push({
        key: `${col}:${row}`,
        x: col * STEP_X + offset.x,
        y: row * STEP_Y + colStagger + offset.y,
        photoIndex,
        photo: photos[photoIndex],
      });
    }
  }

  return (
    <>
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
        }}
        className={cn(
          "relative h-[360px] w-full overflow-hidden rounded-none select-none touch-none sm:h-[430px]",
          isDragging ? "cursor-grabbing" : "cursor-grab"
        )}
      >
        {/* Slanted endless 2D virtual grid inside an upright squared window */}
        <div className="relative h-full w-full origin-center -rotate-7">
          {visibleTiles.map((tile) => (
            <button
              key={tile.key}
              type="button"
              onClick={() => {
                if (suppressClickRef.current) {
                  suppressClickRef.current = false;
                  return;
                }
                setPreviewIndex(tile.photoIndex);
              }}
              aria-label={`View image ${tile.photoIndex + 1}`}
              style={{
                width: CARD_WIDTH,
                height: CARD_HEIGHT,
                transform: `translate3d(${tile.x}px, ${tile.y}px, 0)`,
              }}
              className="group/tile absolute top-0 left-0 overflow-hidden rounded-none border border-border/80 bg-card shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-primary/50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Image
                src={tile.photo.src}
                alt={tile.photo.alt}
                fill
                unoptimized
                draggable={false}
                sizes="180px"
                className="pointer-events-none object-cover grayscale contrast-[1.03] transition-[filter,transform] duration-300 group-hover/tile:scale-105 group-hover/tile:grayscale-0"
              />
            </button>
          ))}
        </div>

        {/* Soft edge fade so drifting tiles dissolve cleanly into the section surface */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 shadow-[inset_0_0_48px_20px_var(--card)]"
        />
      </div>

      <PhotoPreviewDialog
        photos={photos}
        activeIndex={previewIndex}
        onIndexChange={setPreviewIndex}
      />
    </>
  );
}
