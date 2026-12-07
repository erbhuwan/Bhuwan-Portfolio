"use client";

import {
  FacebookIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  MessageCircleIcon,
  TwitterIcon,
} from "@animateicons/react/lucide";
import type { SocialPlatformId } from "@/lib/sanity/portfolio";

export const SOCIAL_ICON_MAP: Record<SocialPlatformId, typeof GithubIcon> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  x: TwitterIcon,
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  whatsapp: MessageCircleIcon,
};
