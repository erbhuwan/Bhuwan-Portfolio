"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useIconHover } from "@animateicons/react";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  FolderIcon,
  GithubIcon,
  ImageIcon,
} from "@animateicons/react/lucide";
import { CurvedStroke, type CurveVariant } from "@/components/CurvedHighlight";
import {
  formatProjectDate,
  ProjectPreviewDialog,
} from "@/components/ProjectPreviewDialog";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { LinkItem, ProjectsSectionData } from "@/lib/sanity/portfolio";
import type { ProjectCardData } from "@/lib/sanity/projects";
import { cn } from "@/lib/utils";

const CARD_TILTS = [
  "lg:-rotate-[1deg] lg:translate-y-1",
  "lg:rotate-[0.6deg] lg:-translate-y-1",
  "lg:rotate-[1deg] lg:translate-y-1",
] as const;

const CURVE_VARIANTS: readonly CurveVariant[] = ["arch", "wave", "tilt"];

function SectionEyebrow({ label }: { label: string }) {
  const { ref, triggerProps } = useIconHover();

  return (
    <div
      {...triggerProps}
      className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card/90 px-3.5 py-1.5 shadow-2xs backdrop-blur-xs"
    >
      <FolderIcon ref={ref} size={14} className="text-primary" />
      <span className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
        {label}
      </span>
    </div>
  );
}

interface CardExternalLinkProps {
  href: string;
  label: string;
  Icon: typeof ArrowUpRightIcon;
  variant: "default" | "outline" | "ghost";
  className?: string;
}

function CardExternalLink({
  href,
  label,
  Icon,
  variant,
  className,
}: CardExternalLinkProps) {
  const { ref, triggerProps } = useIconHover();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      {...triggerProps}
      className={cn(
        buttonVariants({ variant, size: "sm" }),
        "h-8 gap-1.5 rounded-full px-3.5 text-xs font-medium",
        className
      )}
    >
      <Icon ref={ref} size={14} />
      <span>{label}</span>
    </a>
  );
}

function SectionCalloutCta({ item }: { item: LinkItem }) {
  const { ref, triggerProps } = useIconHover();

  return (
    <Link
      href={item.href}
      {...triggerProps}
      className={cn(
        buttonVariants({ variant: "default", size: "lg" }),
        "h-11 shrink-0 gap-2 rounded-full px-6 text-sm font-medium shadow-xs"
      )}
    >
      <span>{item.label}</span>
      <ArrowRightIcon ref={ref} size={15} />
    </Link>
  );
}

interface ProjectCardProps {
  project: ProjectCardData;
  index: number;
  onSelect: (project: ProjectCardData) => void;
}

function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();

  const formattedDate = formatProjectDate(project.createdAt);
  const categoryLabel = project.categories[0] ?? "Full-Stack";
  const tiltClass = CARD_TILTS[index % CARD_TILTS.length];
  const curveVariant = CURVE_VARIANTS[index % CURVE_VARIANTS.length];

  return (
    <motion.article
      layout={!shouldReduceMotion}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index, 5) * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex"
    >
      <div
        className={cn(
          "flex w-full transition-all duration-300 ease-out hover:z-10 hover:translate-y-0 hover:rotate-0 lg:hover:-translate-y-1.5",
          tiltClass
        )}
      >
        <Card
          className={cn(
            "premium-card-shadow relative flex w-full flex-col gap-0 overflow-hidden rounded-2xl border bg-card/95 p-0 ring-0 backdrop-blur-xs transition-all duration-300",
            project.highlighted
              ? "border-primary/35 hover:border-primary/65"
              : "border-border/90 hover:border-brand/35"
          )}
        >
          {/* Clickable top area (image + title + description) opens preview dialog */}
          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`Preview ${project.title}`}
            className="group/preview flex w-full cursor-pointer flex-col text-left focus-visible:outline-none"
          >
            {/* Image fills full card width at its natural aspect ratio with zero sidebars or cropping */}
            <div className="relative w-full overflow-hidden">
              {project.poster ? (
                <Image
                  src={project.poster.url}
                  alt={project.title}
                  width={project.poster.width}
                  height={project.poster.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="block h-auto w-full transition-transform duration-500 ease-out group-hover/preview:scale-[1.02]"
                />
              ) : (
                <div className="flex aspect-[16/10] w-full items-center justify-center text-muted-foreground">
                  <FolderIcon size={28} />
                </div>
              )}

              {project.gallery.length > 1 ? (
                <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full border border-border bg-card/90 px-2 py-0.5 font-mono text-[11px] text-brand shadow-2xs backdrop-blur-xs">
                  <ImageIcon size={12} className="text-primary" />
                  {project.gallery.length}
                </span>
              ) : null}
            </div>

            <div className="px-4 pt-4 text-left sm:px-5">
              <div className="flex items-center justify-between gap-2 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                <span className="inline-flex items-center gap-1.5">
                  {project.highlighted ? (
                    <span className="size-1.5 rounded-full bg-primary" />
                  ) : null}
                  <span>{categoryLabel}</span>
                </span>
                {formattedDate ? (
                  <time dateTime={project.createdAt ?? undefined}>
                    {formattedDate}
                  </time>
                ) : null}
              </div>

              <h3 className="mt-2 line-clamp-2 text-base font-semibold tracking-tight text-brand transition-colors duration-200 group-hover/preview:text-primary sm:text-lg">
                {project.title}
              </h3>
              <CurvedStroke
                variant={curveVariant}
                strokeWidth={1.8}
                strokeClassName="stroke-primary/65"
                className="static mt-1.5 h-2 w-16"
              />

              {project.description ? (
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
              ) : null}
            </div>
          </button>

          {/* Full stack tags + card footer actions */}
          <CardContent className="flex flex-1 flex-col justify-between px-4 pt-3.5 pb-4 text-left sm:px-5 sm:pb-5">
            {project.stack.length > 0 ? (
              <div className="flex flex-wrap items-center gap-1.5">
                {project.stack.map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-normal"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            ) : (
              <div />
            )}

            {project.liveUrl || project.repoUrl ? (
              <div className="mt-4">
                <Separator className="mb-3 bg-border/70" />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {project.repoUrl ? (
                    <CardExternalLink
                      href={project.repoUrl}
                      label="Source Code"
                      Icon={GithubIcon}
                      variant="outline"
                    />
                  ) : null}
                  {project.liveUrl ? (
                    <CardExternalLink
                      href={project.liveUrl}
                      label="Live Preview"
                      Icon={ArrowUpRightIcon}
                      variant="default"
                      className="ml-auto"
                    />
                  ) : null}
                </div>
              </div>
            ) : null}
          </CardContent>
        </Card>
      </div>
    </motion.article>
  );
}

interface ProjectsSectionClientProps {
  section: ProjectsSectionData | null;
  projects: ProjectCardData[];
  categories: string[];
  hasError?: boolean;
}

/**
 * Editorial Projects showcase matching the Hero's curved accents, staggered card tilts,
 * category filtering, and interactive preview dialog.
 */
export function ProjectsSectionClient({
  section,
  projects,
  categories,
  hasError = false,
}: ProjectsSectionClientProps) {
  const allLabel = section?.allCategoryLabel ?? "";
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedProject, setSelectedProject] =
    useState<ProjectCardData | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const activeCategory = selectedCategory || allLabel;

  const filterOptions = useMemo(
    () => (allLabel ? [allLabel, ...categories] : categories),
    [allLabel, categories]
  );

  const filteredProjects = useMemo(() => {
    if (!activeCategory || (allLabel && activeCategory === allLabel)) {
      return projects;
    }
    return projects.filter((project) =>
      project.categories.includes(activeCategory)
    );
  }, [projects, activeCategory, allLabel]);

  const handleSelectProject = (project: ProjectCardData) => {
    setSelectedProject(project);
    setIsDialogOpen(true);
  };

  const hasHeading = Boolean(
    section?.headingPrefix || section?.headingHighlight || section?.headingSuffix
  );
  const hasCallout = Boolean(
    section?.calloutHeading || section?.calloutDescription || section?.calloutCta
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden bg-card py-14 sm:py-18"
    >
      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          {section?.eyebrow ? <SectionEyebrow label={section.eyebrow} /> : null}

          {hasHeading ? (
            <h2
              id="projects-heading"
              className="mt-4 text-3xl font-semibold tracking-tight text-brand sm:text-4xl"
            >
              {section?.headingPrefix ? `${section.headingPrefix} ` : ""}
              {section?.headingHighlight ? (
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
                  {section.headingHighlight}
                </span>
              ) : null}
              {section?.headingSuffix ?? ""}
            </h2>
          ) : null}

          {section?.description ? (
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {section.description}
            </p>
          ) : null}

          {filterOptions.length > 1 ? (
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="mt-6 flex flex-wrap items-center justify-center gap-2"
            >
              {filterOptions.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      "cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isActive
                        ? "border-brand bg-brand text-brand-foreground"
                        : "border-border bg-card/90 text-muted-foreground hover:border-brand/40 hover:text-brand"
                    )}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        {hasError ? (
          <div className="mt-10 rounded-2xl border border-border bg-card p-8 text-center">
            <p className="text-sm font-medium text-brand">
              Unable to load projects right now.
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Please check the Sanity connection or try refreshing in a moment.
            </p>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="mt-10 flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-8 text-center">
            <p className="text-sm text-muted-foreground">
              No projects found{activeCategory ? ` under “${activeCategory}”` : ""}.
            </p>
            {allLabel && activeCategory !== allLabel ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setSelectedCategory(allLabel)}
                className="rounded-full"
              >
                {allLabel}
              </Button>
            ) : null}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 pb-2 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={handleSelectProject}
              />
            ))}
          </div>
        )}

        {hasCallout ? (
          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-card/90 px-6 py-5 shadow-2xs backdrop-blur-xs sm:flex-row sm:items-center">
            <div className="space-y-1.5 text-left">
              {section?.calloutHeading ? (
                <p className="text-2xl leading-[0.95] font-bold tracking-tighter text-brand/28 uppercase select-none sm:text-4xl">
                  {section.calloutHeading}
                </p>
              ) : null}
              {section?.calloutDescription ? (
                <p className="text-sm text-muted-foreground">
                  {section.calloutDescription}
                </p>
              ) : null}
            </div>
            {section?.calloutCta ? (
              <SectionCalloutCta item={section.calloutCta} />
            ) : null}
          </div>
        ) : null}
      </div>

      <ProjectPreviewDialog
        project={selectedProject}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
      />
    </section>
  );
}
