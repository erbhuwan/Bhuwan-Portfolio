"use client";

import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";

/**
 * Client wrapper mounting the embedded Sanity Studio at /studio.
 */
export function Studio() {
  return <NextStudio config={config} />;
}
