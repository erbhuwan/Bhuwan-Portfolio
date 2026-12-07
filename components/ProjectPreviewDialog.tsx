"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useIconHover } from "@animateicons/react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  FolderIcon,
  GithubIcon,
} from "@animateicons/react/lucide";
import { CurvedStroke } from "@/components/CurvedHighlight";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import type { ProjectCardData } from "@/lib/sanity/projects";
import { cn } from "@/lib/utils";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatProjectDate(value: string | null): string | null {
  if (!value) return null;
  const parsed = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return null;
  return dateFormatter.format(parsed);
}

interface GalleryArrowButtonProps {
  direction: "prev" | "next";
  onClick: () => void;
}

function GalleryArrowButton({ direction, onClick }: GalleryArrowButtonProps) {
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
      className="inline-flex size-8 items-center justify-center rounded-full border border-border bg-card/90 text-brand shadow-xs backdrop-blur-xs transition-colors hover:border-brand/40 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Icon ref={ref} size={15} />
    </button>
  );
}

interface ActionLinkProps {
  href: string;
  label: string;
  Icon: typeof ArrowUpRightIcon;
  variant: "default" | "outline";
}

function DialogActionLink({ href, label, Icon, variant }: ActionLinkProps) {
  const { ref, triggerProps } = useIconHover();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      {...triggerProps}
      className={cn(
        buttonVariants({ variant, size: "default" }),
        "h-10 gap-2 rounded-full px-5 text-sm font-medium"
      )}
    >
      <Icon ref={ref} size={15} />
      <span>{label}</span>
    </a>
  );
}

function ProjectPreviewBody({ project }: { project: ProjectCardData }) {
  const shouldReduceMotion = useReducedMotion();
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const images = project.gallery;
  const currentImage = images[activeImageIndex] ?? project.poster;
  const formattedDate = formatProjectDate(project.createdAt);
  const categoryLabel = project.categories[0] ?? "Full-Stack";

  useEffect(() => {
    if (images.length <= 1) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
      } else if (event.key === "ArrowRight") {
        setActiveImageIndex((prev) => (prev + 1) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [images.length]);

  const showPrevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const showNextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="space-y-5">
      <DialogHeader>
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs tracking-wider text-muted-foreground uppercase">
          {project.highlighted ? (
            <span className="inline-flex items-center gap-1.5 text-primary">
              <span className="size-1.5 rounded-full bg-primary" />
              Featured
            </span>
          ) : null}
          {project.highlighted ? <span className="text-border">·</span> : null}
          <span>{categoryLabel}</span>
          {formattedDate ? (
            <>
              <span className="size-1 rounded-full bg-primary" />
              <time dateTime={project.createdAt ?? undefined}>
                {formattedDate}
              </time>
            </>
          ) : null}
        </div>
        <DialogTitle className="mt-0.5 leading-snug">
          {project.title}
        </DialogTitle>
        <CurvedStroke
          variant="wave"
          strokeWidth={2}
          strokeClassName="stroke-primary/70"
          className="static mt-1 h-2 w-24"
        />
      </DialogHeader>

      {/* Main image stage blended directly onto dialog card surface at natural aspect ratio */}
      <div className="space-y-3">
        <div className="relative flex w-full items-center justify-center overflow-hidden rounded-xl">
          {currentImage ? (
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentImage.url}
                initial={shouldReduceMotion ? false : { opacity: 0.35 }}
                animate={{ opacity: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0.35 }}
                transition={{ duration: 0.2 }}
                className="flex w-full items-center justify-center"
              >
                <Image
                  src={currentImage.url}
                  alt={`${project.title} screenshot ${activeImageIndex + 1}`}
                  width={currentImage.width}
                  height={currentImage.height}
                  sizes="(max-width: 768px) 92vw, 720px"
                  className="h-auto max-h-[56vh] w-full rounded-xl object-contain"
                />
              </motion.div>
            </AnimatePresence>
          ) : (
            <div className="flex aspect-[16/10] w-full items-center justify-center text-muted-foreground">
              <FolderIcon size={32} />
            </div>
          )}

          {images.length > 1 ? (
            <>
              <div className="pointer-events-none absolute inset-x-2 top-1/2 flex -translate-y-1/2 items-center justify-between">
                <div className="pointer-events-auto">
                  <GalleryArrowButton direction="prev" onClick={showPrevImage} />
                </div>
                <div className="pointer-events-auto">
                  <GalleryArrowButton direction="next" onClick={showNextImage} />
                </div>
              </div>
              <div className="absolute right-2 bottom-2 rounded-full border border-border bg-card/90 px-2.5 py-0.5 font-mono text-[11px] text-brand shadow-xs backdrop-blur-xs">
                {activeImageIndex + 1} / {images.length}
              </div>
            </>
          ) : null}
        </div>

        {/* Clickable thumbnails for viewing all related project images */}
        {images.length > 1 ? (
          <div className="flex gap-2 overflow-x-auto py-1">
            {images.map((img, idx) => {
              const isSelected = idx === activeImageIndex;
              return (
                <button
                  key={img.url}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`View screenshot ${idx + 1} of ${images.length}`}
                  aria-pressed={isSelected}
                  className={cn(
                    "relative flex aspect-[16/10] w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-24",
                    isSelected
                      ? "ring-2 ring-primary opacity-100"
                      : "opacity-65 hover:opacity-100"
                  )}
                >
                  <Image
                    src={img.url}
                    alt={`${project.title} thumbnail ${idx + 1}`}
                    width={img.width}
                    height={img.height}
                    sizes="96px"
                    className="max-h-full w-auto max-w-full rounded-md object-contain"
                  />
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      {project.description ? (
        <DialogDescription className="whitespace-pre-line">
          {project.description}
        </DialogDescription>
      ) : null}

      {project.stack.length > 0 ? (
        <div className="space-y-2">
          <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
            Tech Stack
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <Badge
                key={tech}
                variant="secondary"
                className="rounded-full px-3 py-1 font-mono text-xs font-normal"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      ) : null}

      <Separator />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          {project.liveUrl ? (
            <DialogActionLink
              href={project.liveUrl}
              label="Visit Live Site"
              Icon={ArrowUpRightIcon}
              variant="default"
            />
          ) : null}
          {project.repoUrl ? (
            <DialogActionLink
              href={project.repoUrl}
              label="Source Code"
              Icon={GithubIcon}
              variant="outline"
            />
          ) : null}
          {!project.liveUrl && !project.repoUrl ? (
            <span className="font-mono text-xs tracking-wide text-muted-foreground">
              Hardware &amp; embedded engineering build
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}

interface ProjectPreviewDialogProps {
  project: ProjectCardData | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/**
 * Modal preview displaying full project description, complete tech stack,
 * demo/source links, and interactive gallery for all related project images.
 */
export function ProjectPreviewDialog({
  project,
  open,
  onOpenChange,
}: ProjectPreviewDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        {project ? (
          <ProjectPreviewBody key={project.id} project={project} />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
