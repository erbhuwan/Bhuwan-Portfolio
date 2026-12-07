"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useIconHover } from "@animateicons/react";
import {
  ArrowUpIcon,
  ArrowUpRightIcon,
  MailIcon,
} from "@animateicons/react/lucide";
import { ContactDeskIllustration } from "@/components/ContactArtwork";
import { SOCIAL_ICON_MAP } from "@/components/SocialIcon";
import { Separator } from "@/components/ui/separator";
import type {
  ContactSectionData,
  SiteSettingsData,
  SocialLinkData,
} from "@/lib/sanity/portfolio";

function BackToTopButton() {
  const { ref, triggerProps } = useIconHover();
  const shouldReduceMotion = useReducedMotion();

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label="Scroll to top"
      title="Scroll to top"
      {...triggerProps}
      className="group inline-flex size-10 items-center justify-center rounded-full bg-brand text-brand-foreground shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <ArrowUpIcon ref={ref} size={17} />
    </button>
  );
}

function DirectEmailLink({ email }: { email: string }) {
  const { ref, triggerProps } = useIconHover();

  return (
    <a
      href={`mailto:${email}`}
      {...triggerProps}
      className="group inline-flex w-fit max-w-full items-center gap-2.5 text-base font-semibold tracking-tight text-brand transition-colors hover:text-primary sm:text-xl"
    >
      <MailIcon
        ref={ref}
        size={18}
        className="shrink-0 text-primary transition-transform duration-200 group-hover:scale-110"
      />
      <span className="break-all underline decoration-primary/45 underline-offset-4 transition-colors group-hover:decoration-primary">
        {email}
      </span>
    </a>
  );
}

function SocialPillLink({ item }: { item: SocialLinkData }) {
  const { ref, triggerProps } = useIconHover();
  const Icon = SOCIAL_ICON_MAP[item.id];

  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      {...triggerProps}
      className="group inline-flex items-center gap-2 rounded-full border border-border/90 bg-card px-4 py-2 text-xs font-medium tracking-wider whitespace-nowrap text-brand uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Icon
        ref={ref}
        size={14}
        className="shrink-0 text-brand/80 transition-colors group-hover:text-primary"
      />
      <span>{item.label}</span>
    </a>
  );
}

/**
 * Contact & Footer showcase driven dynamically by Sanity `contactSection` and `siteSettings`.
 */
export function ContactFooter({
  contact,
  siteSettings,
}: {
  contact: ContactSectionData | null;
  siteSettings: SiteSettingsData | null;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (!contact && !siteSettings) {
    return null;
  }

  const brandName = siteSettings?.brandName ?? "";
  const navLinks = siteSettings?.navLinks ?? [];
  const resumeUrl = siteSettings?.resumeUrl ?? null;

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-background pb-8 sm:pb-10"
    >
      <Separator className="bg-border/80" />

      <div className="relative mx-auto w-full max-w-6xl px-4 pt-10 sm:px-6 sm:pt-12 lg:px-8">
        {/* Top Architectural Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {brandName ? (
              <Link
                href="/#home"
                className="inline-flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="font-script text-[26px] leading-[1.15] font-bold text-primary select-none">
                  {brandName}
                </span>
              </Link>
            ) : null}

            {navLinks.length > 0 || resumeUrl ? (
              <nav
                aria-label="Footer navigation"
                className="hidden flex-wrap items-center gap-6 sm:flex"
              >
                {navLinks.map((item) => (
                  <Link
                    key={`${item.label}-${item.href}`}
                    href={item.href}
                    className="text-sm font-medium text-muted-foreground transition-colors hover:text-brand"
                  >
                    {item.label}
                  </Link>
                ))}
                {resumeUrl ? (
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-brand"
                  >
                    <span>Resume</span>
                    <ArrowUpRightIcon size={13} />
                  </a>
                ) : null}
              </nav>
            ) : null}
          </div>

          <BackToTopButton />
        </div>

        <Separator className="bg-border/60" />

        {/* Main Center Stage */}
        <div className="grid grid-cols-1 items-center gap-10 py-10 lg:grid-cols-12 lg:gap-12 lg:py-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center lg:col-span-5"
          >
            <ContactDeskIllustration />
          </motion.div>

          {contact ? (
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col text-left lg:col-span-7"
            >
              {contact.eyebrow ? (
                <p className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
                  {contact.eyebrow}
                </p>
              ) : null}

              {contact.heading ? (
                <h2
                  id="contact-heading"
                  className="mt-2 text-5xl leading-[0.9] font-bold tracking-tighter text-brand/28 uppercase select-none sm:text-7xl lg:text-[5.25rem]"
                >
                  {contact.heading}
                </h2>
              ) : null}

              {contact.description ? (
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {contact.description}
                </p>
              ) : null}

              {contact.email ? (
                <div className="mt-5">
                  <DirectEmailLink email={contact.email} />
                </div>
              ) : null}
            </motion.div>
          ) : null}
        </div>

        {/* Bottom Strip: Socials + Copyright */}
        {contact && (contact.socialLinks.length > 0 || contact.copyrightText) ? (
          <>
            <Separator className="bg-border/60" />

            <div className="flex flex-col gap-5 pt-7 lg:flex-row lg:items-center lg:justify-between">
              {contact.socialLinks.length > 0 ? (
                <div className="flex flex-wrap items-center gap-2.5">
                  {contact.socialLinks.map((item, idx) => (
                    <SocialPillLink
                      key={`${item.id}-${item.label}-${idx}`}
                      item={item}
                    />
                  ))}
                </div>
              ) : (
                <div />
              )}

              {contact.copyrightText ? (
                <p className="text-xs text-muted-foreground lg:text-right">
                  {contact.copyrightText}
                </p>
              ) : null}
            </div>
          </>
        ) : null}
      </div>
    </footer>
  );
}
