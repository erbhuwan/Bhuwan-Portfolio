"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type RefObject,
} from "react";

const LOADER_SESSION_KEY = "bhuwan:loader-played";
const emptySubscribe = () => () => {};

let cachedInitialSkip: boolean | null = null;

function shouldSkipOpeningLoader(): boolean {
  if (typeof window === "undefined") return false;
  if (cachedInitialSkip !== null) return cachedInitialSkip;

  try {
    const navEntry = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;

    if (navEntry?.type === "reload") {
      cachedInitialSkip = false;
    } else {
      cachedInitialSkip =
        window.sessionStorage.getItem(LOADER_SESSION_KEY) === "1";
    }
  } catch {
    cachedInitialSkip = false;
  }

  return cachedInitialSkip;
}

export function markOpeningLoaderPlayed(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(LOADER_SESSION_KEY, "1");
  } catch {
    // Ignore storage access errors in restricted browsing contexts.
  }
}

interface LoaderContextValue {
  shouldSkipLoader: boolean;
  isLoaderDone: boolean;
  hasBrandLanded: boolean;
  navBrandRef: RefObject<HTMLSpanElement | null>;
  markLoaderDone: () => void;
  markBrandLanded: () => void;
}

const LoaderContext = createContext<LoaderContextValue | null>(null);

/**
 * Coordinates the opening SiteLoader transition with the Navbar brand slot
 * so the loader runs only on initial page load / reload and never on navigation.
 */
export function LoaderProvider({ children }: { children: ReactNode }) {
  const shouldSkipLoader = useSyncExternalStore(
    emptySubscribe,
    shouldSkipOpeningLoader,
    () => false
  );
  const [isLoaderDone, setIsLoaderDone] = useState(false);
  const [hasBrandLanded, setHasBrandLanded] = useState(false);
  const navBrandRef = useRef<HTMLSpanElement | null>(null);

  const markLoaderDone = useCallback(() => {
    setIsLoaderDone(true);
  }, []);

  const markBrandLanded = useCallback(() => {
    setHasBrandLanded(true);
  }, []);

  const value = useMemo(
    () => ({
      shouldSkipLoader,
      isLoaderDone: shouldSkipLoader || isLoaderDone,
      hasBrandLanded: shouldSkipLoader || hasBrandLanded,
      navBrandRef,
      markLoaderDone,
      markBrandLanded,
    }),
    [
      shouldSkipLoader,
      isLoaderDone,
      hasBrandLanded,
      markLoaderDone,
      markBrandLanded,
    ]
  );

  return (
    <LoaderContext.Provider value={value}>{children}</LoaderContext.Provider>
  );
}

export function useLoaderState() {
  const ctx = useContext(LoaderContext);
  if (!ctx) {
    throw new Error("useLoaderState must be used within a LoaderProvider");
  }
  return ctx;
}
