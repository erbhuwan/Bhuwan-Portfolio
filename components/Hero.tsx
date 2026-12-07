"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type RefObject,
} from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useAnimationControls,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { useIconHover } from "@animateicons/react";
import {
  ArrowRightIcon,
  FolderIcon,
  TerminalIcon,
} from "@animateicons/react/lucide";
import { TextMorph } from "torph/react";
import { CurvedHighlight } from "@/components/CurvedHighlight";
import {
  BackendArtwork,
  EmbeddedArtwork,
  FrontendArtwork,
} from "@/components/SpecialtyArtwork";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLoaderState } from "@/components/LoaderContext";
import type {
  HeroSectionData,
  HeroSpecialtyData,
  LinkItem,
  SpecialtyArtworkKey,
} from "@/lib/sanity/portfolio";
import { cn } from "@/lib/utils";

const ARTWORK_MAP: Record<SpecialtyArtworkKey, ComponentType> = {
  frontend: FrontendArtwork,
  backend: BackendArtwork,
  embedded: EmbeddedArtwork,
};

const SPECIALTY_OFFSETS = [
  { offsetClass: "md:translate-y-2", restRotate: -2 },
  { offsetClass: "md:-translate-y-1.5", restRotate: 0.75 },
  { offsetClass: "md:translate-y-2", restRotate: 2 },
] as const;

const MORPH_INTERVAL_MS = 3000;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const heroContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};

const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT },
  },
};

const cardsGridVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.25,
    },
  },
};

const cardItemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

function PrimaryCtaLink({ item }: { item: LinkItem }) {
  const { ref, triggerProps } = useIconHover();

  return (
    <Link
      href={item.href}
      {...triggerProps}
      className={cn(
        buttonVariants({ variant: "default", size: "lg" }),
        "h-11 gap-2 rounded-full px-6 text-sm font-medium shadow-sm"
      )}
    >
      <span>{item.label}</span>
      <ArrowRightIcon ref={ref} size={16} />
    </Link>
  );
}

function SecondaryCtaLink({ item }: { item: LinkItem }) {
  const { ref, triggerProps } = useIconHover();

  return (
    <Link
      href={item.href}
      {...triggerProps}
      className={cn(
        buttonVariants({ variant: "outline", size: "lg" }),
        "h-11 gap-2 rounded-full px-6 text-sm font-medium"
      )}
    >
      <FolderIcon ref={ref} size={16} className="text-brand" />
      <span>{item.label}</span>
    </Link>
  );
}

function RoleEyebrow({ label }: { label: string }) {
  const { ref, triggerProps } = useIconHover();

  return (
    <div
      {...triggerProps}
      className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card/90 px-3.5 py-1.5 shadow-2xs backdrop-blur-xs"
    >
      <TerminalIcon ref={ref} size={14} className="text-primary" />
      <span className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
        {label}
      </span>
    </div>
  );
}

const PIN = "var(--primary)";

const mix = (pct: number, other: "white" | "black") =>
  `color-mix(in oklab, ${PIN} ${pct}%, ${other})`;

function CardWallPin({ pinRef }: { pinRef: RefObject<HTMLDivElement | null> }) {
  const uid = useId();
  const dome = `${uid}-dome`;
  const body = `${uid}-body`;
  const metal = `${uid}-metal`;
  const blur = `${uid}-blur`;
  const blurSm = `${uid}-blur-sm`;

  return (
    <div
      ref={pinRef}
      aria-hidden="true"
      className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-[37.5%]"
    >
      <svg viewBox="0 0 64 66" fill="none" className="h-14 w-14 overflow-visible">
        <defs>
          <radialGradient id={dome} cx="30%" cy="25%" r="90%">
            <stop offset="0%" style={{ stopColor: mix(55, "white") }} />
            <stop offset="40%" style={{ stopColor: PIN }} />
            <stop offset="100%" style={{ stopColor: mix(55, "black") }} />
          </radialGradient>

          <linearGradient id={body} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" style={{ stopColor: mix(75, "white") }} />
            <stop offset="35%" style={{ stopColor: PIN }} />
            <stop offset="100%" style={{ stopColor: mix(50, "black") }} />
          </linearGradient>

          <linearGradient id={metal} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#9aa1ab" />
            <stop offset="40%" stopColor="#f4f6f8" />
            <stop offset="100%" stopColor="#7b828c" />
          </linearGradient>

          <filter id={blur} x="-50%" y="-100%" width="200%" height="300%">
            <feGaussianBlur stdDeviation="1.8" />
          </filter>
          <filter id={blurSm} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="0.6" />
          </filter>
        </defs>

        <ellipse cx="38" cy="61" rx="17" ry="3.2" fill="black" opacity="0.2" filter={`url(#${blur})`} />
        <ellipse cx="25" cy="60.5" rx="3.2" ry="1" fill="black" opacity="0.55" filter={`url(#${blurSm})`} />

        <g transform="translate(-6 0) rotate(24 30 60)">
          <path d="M28.8 46 H31.2 L30.4 60 H29.6 Z" fill={`url(#${metal})`} />

          <path
            d="M15 41 C15 34.5 21 31.5 30 31.5 C39 31.5 45 34.5 45 41 C45 46.5 39 50 30 50 C21 50 15 46.5 15 41 Z"
            fill={`url(#${dome})`}
          />
          <ellipse
            cx="20.5"
            cy="38.5"
            rx="1.9"
            ry="3.4"
            transform="rotate(25 20.5 38.5)"
            fill="white"
            opacity="0.65"
            filter={`url(#${blurSm})`}
          />
          <path
            d="M24 48.2 C28 49.4 34 49.2 38 47.6"
            stroke="white"
            strokeOpacity="0.2"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <ellipse cx="30" cy="35" rx="7" ry="1.8" fill="black" opacity="0.3" />

          <path
            d="M23.5 36 C25 29 23.5 22 22 15 H38 C36.5 22 35 29 36.5 36 Z"
            fill={`url(#${body})`}
          />

          <path d="M15 13 V15.5 A15 5.5 0 0 0 45 15.5 V13 Z" fill={`url(#${body})`} />
          <path d="M15 13 V15.5 A15 5.5 0 0 0 45 15.5 V13 Z" fill="black" opacity="0.12" />
          <ellipse cx="30" cy="13" rx="15" ry="5.5" fill={`url(#${dome})`} />
          <ellipse
            cx="22.5"
            cy="11.6"
            rx="2.6"
            ry="1.3"
            transform="rotate(-18 22.5 11.6)"
            fill="white"
            opacity="0.8"
            filter={`url(#${blurSm})`}
          />
        </g>
      </svg>
    </div>
  );
}

function useIsMd() {
  const [isMd, setIsMd] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsMd(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isMd;
}

const PIN_PIVOT = "50% 15px";

function SpecialtyCard({
  item,
  index,
  pinRef,
}: {
  item: HeroSpecialtyData;
  index: number;
  pinRef: RefObject<HTMLDivElement | null>;
}) {
  const Artwork = ARTWORK_MAP[item.artworkKey] ?? FrontendArtwork;
  const layout = SPECIALTY_OFFSETS[index % SPECIALTY_OFFSETS.length];
  const isMd = useIsMd();
  const shouldReduceMotion = useReducedMotion();
  const controls = useAnimationControls();
  const rest = isMd ? layout.restRotate : 0;

  useEffect(() => {
    controls.set({ rotate: rest });
  }, [controls, rest]);

  const swing = () => {
    if (shouldReduceMotion) return;
    controls.start({
      rotate: [null, rest + 4, rest - 3, rest + 2, rest - 1, rest],
      transition: { duration: 1.8, ease: "easeInOut" },
    });
  };

  return (
    <motion.div variants={cardItemVariants} className="flex">
      <div
        onMouseEnter={swing}
        className={cn(
          "group relative flex w-full hover:z-10",
          layout.offsetClass
        )}
      >
        <CardWallPin pinRef={pinRef} />

        <motion.div
          animate={controls}
          initial={{ rotate: 0 }}
          style={{ transformOrigin: PIN_PIVOT }}
          className="flex w-full will-change-transform"
        >
          <Card className="premium-card-shadow relative flex w-full flex-col gap-0 overflow-hidden rounded-2xl border border-border/90 bg-card/95 p-4 ring-0 backdrop-blur-sm transition-colors duration-300 group-hover:border-brand/35 sm:p-5">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-border/80 bg-muted/35 p-2">
              <Artwork />
            </div>

            <CardContent className="flex flex-1 flex-col px-0.5 pt-4 pb-0 text-left">
              <h2 className="text-lg font-semibold tracking-tight text-primary sm:text-xl">
                {item.title}
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-foreground">
                {item.description}
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}

/**
 * Editorial hero driven dynamically by Sanity `heroSection`.
 */
export function Hero({ data }: { data: HeroSectionData | null }) {
  const { isLoaderDone } = useLoaderState();
  const shouldReduceMotion = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const avatarRef = useRef<HTMLDivElement | null>(null);
  const pin0Ref = useRef<HTMLDivElement | null>(null);
  const pin1Ref = useRef<HTMLDivElement | null>(null);
  const pin2Ref = useRef<HTMLDivElement | null>(null);
  const pinRefs = useMemo(() => [pin0Ref, pin1Ref, pin2Ref] as const, []);

  const phrases = data?.morphPhrases ?? [];

  useEffect(() => {
    if (!isLoaderDone || shouldReduceMotion || phrases.length <= 1) return;

    const timer = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    }, MORPH_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [isLoaderDone, shouldReduceMotion, phrases.length]);

  if (!data) {
    return null;
  }

  const activePhrase =
    phrases.length > 0 ? phrases[phraseIndex % phrases.length] : "";
  const animateState = isLoaderDone || shouldReduceMotion ? "visible" : "hidden";
  const hasBio =
    data.bio.prefix ||
    data.bio.fullName ||
    data.bio.location ||
    data.bio.degree ||
    data.bio.suffix;

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex flex-1 flex-col justify-center overflow-hidden bg-background py-10 sm:py-12 lg:py-14"
    >
      <div
        ref={containerRef}
        className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <motion.div
          variants={heroContainerVariants}
          initial={shouldReduceMotion ? "visible" : "hidden"}
          animate={animateState}
          className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center"
        >
          {data.portraitUrl || data.roleEyebrow ? (
            <motion.div
              variants={heroItemVariants}
              className="flex flex-col items-center gap-3"
            >
              {data.portraitUrl ? (
                <div
                  ref={avatarRef}
                  className="size-18 overflow-hidden rounded-full border border-border bg-card p-1 shadow-xs sm:size-20"
                >
                  <div className="h-full w-full overflow-hidden rounded-full bg-background dark:bg-brand">
                    <Image
                      src={data.portraitUrl}
                      alt={data.portraitAlt}
                      width={640}
                      height={787}
                      priority
                      className="h-full w-full object-cover object-top select-none"
                    />
                  </div>
                </div>
              ) : null}
              {data.roleEyebrow ? <RoleEyebrow label={data.roleEyebrow} /> : null}
            </motion.div>
          ) : null}

          {data.headlinePrefix || activePhrase ? (
            <motion.h1
              id="hero-heading"
              variants={heroItemVariants}
              className="mt-5 w-full text-[clamp(1.375rem,5.8vw,2.25rem)] leading-[1.18] font-semibold tracking-tight text-brand sm:text-5xl sm:leading-[1.14] lg:text-[3.25rem] lg:leading-[1.12]"
            >
              {data.headlinePrefix ? (
                <span className="block">{data.headlinePrefix}</span>
              ) : null}
              {activePhrase ? (
                <span className="relative isolate mt-1.5 inline-block max-w-full whitespace-nowrap px-2.5 py-0.5 sm:px-3">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 240 44"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 -z-10 h-full w-full overflow-visible"
                  >
                    <path
                      d="M4 9C62 5 178 4 235 7C239 16 239 28 234 37C172 40 66 41 6 38C1 29 1 18 4 9Z"
                      className="fill-primary/15 dark:fill-primary/22"
                    />
                  </svg>
                  <TextMorph
                    as="span"
                    duration={450}
                    className="inline-block max-w-full"
                  >
                    {activePhrase}
                  </TextMorph>
                </span>
              ) : null}
            </motion.h1>
          ) : null}

          {hasBio ? (
            <motion.p
              variants={heroItemVariants}
              className="mt-5 max-w-xl text-sm leading-[1.9] text-muted-foreground sm:text-base sm:leading-[1.95]"
            >
              {data.bio.prefix}{" "}
              {data.bio.fullName ? (
                <CurvedHighlight variant="arch">
                  {data.bio.fullName}
                </CurvedHighlight>
              ) : null}
              {data.bio.betweenNameAndLocation
                ? ` ${data.bio.betweenNameAndLocation} `
                : " "}
              {data.bio.location ? (
                <CurvedHighlight variant="tilt">
                  {data.bio.location}
                </CurvedHighlight>
              ) : null}
              {data.bio.betweenLocationAndDegree
                ? `${data.bio.betweenLocationAndDegree} `
                : " "}
              {data.bio.degree ? (
                <CurvedHighlight variant="wave">
                  {data.bio.degree}
                </CurvedHighlight>
              ) : null}
              {data.bio.suffix ? ` ${data.bio.suffix}` : ""}
            </motion.p>
          ) : null}

          {data.primaryCta || data.secondaryCta ? (
            <motion.div
              variants={heroItemVariants}
              className="mt-6 flex flex-wrap items-center justify-center gap-3.5"
            >
              {data.primaryCta ? <PrimaryCtaLink item={data.primaryCta} /> : null}
              {data.secondaryCta ? (
                <SecondaryCtaLink item={data.secondaryCta} />
              ) : null}
            </motion.div>
          ) : null}
        </motion.div>

        {data.specialties.length > 0 ? (
          <motion.div
            variants={cardsGridVariants}
            initial={shouldReduceMotion ? "visible" : "hidden"}
            animate={animateState}
            className="relative z-10 mt-12 grid grid-cols-1 gap-11 pb-4 sm:mt-14 sm:gap-12 md:mt-12 md:grid-cols-3 md:gap-5 lg:gap-7"
          >
            {data.specialties.map((item, idx) => (
              <SpecialtyCard
                key={`${item.title}-${idx}`}
                item={item}
                index={idx}
                pinRef={pinRefs[idx % pinRefs.length]}
              />
            ))}
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
