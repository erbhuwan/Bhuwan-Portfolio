import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

const SKELETON_CARDS = [0, 1, 2] as const;

/**
 * Uniform 3-column loading placeholder matching the Projects grid and category filters.
 */
export function ProjectsSkeleton() {
  return (
    <section
      id="projects"
      aria-label="Loading projects"
      className="bg-card py-12 sm:py-16"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-2xl flex-col items-center space-y-3 text-center">
          <Skeleton className="h-7 w-32 rounded-full" />
          <Skeleton className="h-9 w-72 sm:w-96" />
          <Skeleton className="h-5 w-80 max-w-full" />
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            <Skeleton className="h-8 w-16 rounded-full" />
            <Skeleton className="h-8 w-24 rounded-full" />
            <Skeleton className="h-8 w-28 rounded-full" />
            <Skeleton className="h-8 w-20 rounded-full" />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {SKELETON_CARDS.map((key) => (
            <Card
              key={key}
              className="flex flex-col gap-0 overflow-hidden rounded-2xl border border-border bg-card p-0 ring-0"
            >
              <Skeleton className="aspect-[16/10] w-full rounded-none" />
              <CardContent className="flex flex-1 flex-col p-4 sm:p-5">
                <Skeleton className="h-3.5 w-28" />
                <Skeleton className="mt-2.5 h-6 w-4/5" />
                <Skeleton className="mt-2 h-4 w-full" />
                <Skeleton className="mt-1.5 h-4 w-3/4" />
                <Separator className="mt-4 mb-3 bg-border/70" />
                <div className="flex items-center justify-between">
                  <div className="flex gap-1.5">
                    <Skeleton className="h-5 w-14 rounded-full" />
                    <Skeleton className="h-5 w-16 rounded-full" />
                  </div>
                  <Skeleton className="h-4 w-14" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
