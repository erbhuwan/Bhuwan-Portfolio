"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useIconHover } from "@animateicons/react";
import {
  ArrowUpRightIcon,
  CodeIcon,
  FileTextIcon,
  FolderIcon,
  GithubIcon,
  MailIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
  UserIcon,
  XIcon,
} from "@animateicons/react/lucide";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useLoaderState } from "@/components/LoaderContext";
import type { NavIconKey, SiteSettingsData } from "@/lib/sanity/portfolio";
import { cn } from "@/lib/utils";

const NAV_ICON_MAP: Record<NavIconKey, typeof FolderIcon> = {
  folder: FolderIcon,
  code: CodeIcon,
  user: UserIcon,
  mail: MailIcon,
};

const emptySubscribe = () => () => {};

function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

interface NavLinkItemProps {
  label: string;
  href: string;
  iconKey: NavIconKey;
  variant?: "desktop" | "mobile";
  onNavigate?: () => void;
}

function NavLinkItem({
  label,
  href,
  iconKey,
  variant = "desktop",
  onNavigate,
}: NavLinkItemProps) {
  const { ref, triggerProps } = useIconHover();
  const Icon = NAV_ICON_MAP[iconKey] ?? FolderIcon;

  return (
    <Link
      href={href}
      onClick={onNavigate}
      {...triggerProps}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        variant === "desktop" ? "px-3 py-1.5" : "w-full px-3 py-2.5"
      )}
    >
      <Icon ref={ref} size={16} className="shrink-0 text-brand/75" />
      <span>{label}</span>
    </Link>
  );
}

interface ResumeLinkProps {
  href: string;
  className?: string;
  onNavigate?: () => void;
}

function ResumeLink({ href, className, onNavigate }: ResumeLinkProps) {
  const { icon, trigger } = useIconHover({
    trigger: [
      { icon: "file", trigger: "hover" },
      { icon: "arrow", trigger: "hover" },
    ],
  });

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onNavigate}
      {...trigger}
      className={cn(
        buttonVariants({ variant: "outline", size: "sm" }),
        "h-8 gap-1.5 rounded-full border-border bg-card px-3.5 text-xs font-medium text-brand shadow-xs hover:border-brand/40 hover:bg-muted",
        className
      )}
    >
      <FileTextIcon {...icon.file} size={15} className="text-brand" />
      <span>Resume</span>
      <ArrowUpRightIcon
        {...icon.arrow}
        size={13}
        className="text-muted-foreground"
      />
    </a>
  );
}

function GithubLink({ href, className }: { href: string; className?: string }) {
  const { ref, triggerProps } = useIconHover();

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            {...triggerProps}
            className={cn(
              buttonVariants({ variant: "ghost", size: "icon" }),
              "size-8 rounded-full text-brand hover:bg-muted",
              className
            )}
          >
            <GithubIcon ref={ref} size={17} />
          </a>
        }
      />
      <TooltipContent side="bottom" sideOffset={8}>
        GitHub
      </TooltipContent>
    </Tooltip>
  );
}

function ThemeToggle() {
  const isClient = useIsClient();
  const { resolvedTheme, setTheme } = useTheme();
  const { ref, triggerProps } = useIconHover({ trigger: "both" });

  const isDark = isClient && resolvedTheme === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  const handleToggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    triggerProps.onClick?.(event);
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={label}
            onMouseEnter={triggerProps.onMouseEnter}
            onMouseLeave={triggerProps.onMouseLeave}
            onClick={handleToggle}
            className="size-8 rounded-full text-brand hover:bg-muted"
          >
            {isDark ? (
              <SunIcon ref={ref} size={18} />
            ) : (
              <MoonIcon ref={ref} size={18} />
            )}
          </Button>
        }
      />
      <TooltipContent side="bottom" sideOffset={8}>
        {label}
      </TooltipContent>
    </Tooltip>
  );
}

interface MobileMenuToggleProps {
  isOpen: boolean;
  onToggle: () => void;
}

function MobileMenuToggle({ isOpen, onToggle }: MobileMenuToggleProps) {
  const { ref, triggerProps } = useIconHover({ trigger: "both" });

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    triggerProps.onClick?.(event);
    onToggle();
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
      aria-controls="mobile-nav-menu"
      onMouseEnter={triggerProps.onMouseEnter}
      onMouseLeave={triggerProps.onMouseLeave}
      onClick={handleClick}
      className="size-8 rounded-full text-brand hover:bg-muted md:hidden"
    >
      {isOpen ? <XIcon ref={ref} size={18} /> : <MenuIcon ref={ref} size={18} />}
    </Button>
  );
}

/**
 * Top navigation bar driven by Sanity site settings.
 */
export function Navbar({
  siteSettings,
}: {
  siteSettings: SiteSettingsData | null;
}) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { isLoaderDone, hasBrandLanded, navBrandRef } = useLoaderState();
  const shouldReduceMotion = useReducedMotion();

  const brandName = siteSettings?.brandName ?? "";
  const navLinks = siteSettings?.navLinks ?? [];
  const resumeUrl = siteSettings?.resumeUrl ?? null;
  const githubUrl = siteSettings?.githubUrl ?? null;
  const hasMobileDrawerItems =
    navLinks.length > 0 || Boolean(resumeUrl) || Boolean(githubUrl);

  useEffect(() => {
    if (!isMobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileOpen]);

  const closeMobileMenu = () => setIsMobileOpen(false);
  const toggleMobileMenu = () => setIsMobileOpen((prev) => !prev);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-card/90 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label={brandName ? `${brandName} — Home` : "Home"}
          onClick={closeMobileMenu}
          className="group inline-flex items-center rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {brandName ? (
            <span
              ref={navBrandRef}
              className={cn(
                "font-script inline-block whitespace-nowrap text-[28px] leading-[1.15] font-bold text-primary transition-transform duration-200 select-none group-hover:scale-[1.03] sm:text-[32px]",
                hasBrandLanded ? "opacity-100" : "opacity-0"
              )}
            >
              {brandName}
            </span>
          ) : null}
        </Link>

        {navLinks.length > 0 ? (
          <nav
            aria-label="Primary"
            className={cn(
              "hidden items-center gap-1 transition-all duration-500 ease-out md:flex",
              isLoaderDone
                ? "translate-y-0 opacity-100 delay-150"
                : "-translate-y-1 opacity-0"
            )}
          >
            {navLinks.map((item) => (
              <NavLinkItem
                key={`${item.label}-${item.href}`}
                label={item.label}
                href={item.href}
                iconKey={item.iconKey}
              />
            ))}
          </nav>
        ) : null}

        <div
          className={cn(
            "flex items-center gap-2 transition-all duration-500 ease-out",
            isLoaderDone
              ? "translate-y-0 opacity-100 delay-200"
              : "-translate-y-1 opacity-0"
          )}
        >
          {resumeUrl ? (
            <ResumeLink href={resumeUrl} className="hidden sm:inline-flex" />
          ) : null}
          {githubUrl ? <GithubLink href={githubUrl} /> : null}
          <ThemeToggle />
          {hasMobileDrawerItems ? (
            <MobileMenuToggle
              isOpen={isMobileOpen}
              onToggle={toggleMobileMenu}
            />
          ) : null}
        </div>
      </div>

      <AnimatePresence initial={false}>
        {isMobileOpen && hasMobileDrawerItems ? (
          <motion.div
            id="mobile-nav-menu"
            initial={
              shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }
            }
            animate={
              shouldReduceMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }
            }
            exit={
              shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }
            }
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border bg-card/95 backdrop-blur-md md:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6"
            >
              {navLinks.map((item) => (
                <NavLinkItem
                  key={`${item.label}-${item.href}`}
                  label={item.label}
                  href={item.href}
                  iconKey={item.iconKey}
                  variant="mobile"
                  onNavigate={closeMobileMenu}
                />
              ))}
              {resumeUrl || githubUrl ? (
                <div className="mt-2 flex items-center gap-2 border-t border-border/60 pt-3 sm:hidden">
                  {resumeUrl ? (
                    <ResumeLink
                      href={resumeUrl}
                      className="h-9 flex-1 justify-center text-sm"
                      onNavigate={closeMobileMenu}
                    />
                  ) : null}
                  {githubUrl ? (
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={closeMobileMenu}
                      className={cn(
                        buttonVariants({ variant: "outline", size: "sm" }),
                        "h-9 gap-1.5 rounded-full border-border bg-card px-3.5 text-sm font-medium text-brand shadow-xs hover:border-brand/40 hover:bg-muted"
                      )}
                    >
                      <GithubIcon size={15} className="text-brand" />
                      <span>GitHub</span>
                    </a>
                  ) : null}
                </div>
              ) : null}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
