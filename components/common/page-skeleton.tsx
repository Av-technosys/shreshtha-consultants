import { Container } from "@/components/common/container";
import { Skeleton } from "@/components/common/skeleton";

type PageSkeletonVariant = "home" | "content" | "projects" | "project" | "contact";

function TextLines({ dark = false }: { dark?: boolean }) {
  return (
    <div className="space-y-3">
      <Skeleton dark={dark} className="h-4 w-full rounded" />
      <Skeleton dark={dark} className="h-4 w-11/12 rounded" />
      <Skeleton dark={dark} className="h-4 w-3/4 rounded" />
    </div>
  );
}

export function ProjectGridSkeleton() {
  return (
    <div role="status" aria-busy="true" className="bg-[#F7F6F2] py-12 lg:py-20">
      <span className="sr-only">Loading projects…</span>
      <Container>
        <div className="mb-6 flex items-center justify-between gap-6">
          <Skeleton className="h-7 w-40 rounded" />
          <Skeleton className="h-4 w-32 rounded" />
        </div>
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="relative aspect-[1.3] overflow-hidden rounded-2xl bg-[#101418] md:aspect-[1.2] lg:h-80 lg:aspect-auto">
              <Skeleton dark className="absolute inset-0 bg-[#1c2026]" />
              <div className="absolute inset-x-6 bottom-6 space-y-3">
                <Skeleton dark className="h-3 w-24 rounded" />
                <Skeleton dark className="h-6 w-3/4 rounded" />
                <Skeleton dark className="h-3 w-1/2 rounded" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

export function PageSkeleton({ variant = "content" }: { variant?: PageSkeletonVariant }) {
  const project = variant === "project";
  const listing = variant === "projects";

  return (
    <div role="status" aria-busy="true" className="overflow-hidden bg-[#F7F6F2]">
      <span className="sr-only">Loading page…</span>
      {variant === "home" ? (
        <Container className="grid items-center gap-10 pb-16 pt-20 md:grid-cols-[1.15fr_0.85fr] md:gap-[70px] md:pt-32">
          <div>
            <div className="mb-7 space-y-4">
              <Skeleton className="h-10 w-full rounded-md md:h-16" />
              <Skeleton className="h-10 w-11/12 rounded-md md:h-16" />
              <Skeleton className="h-10 w-4/5 rounded-md md:h-16" />
            </div>
            <TextLines />
            <Skeleton className="mt-9 h-12 w-44 rounded-full" />
          </div>
          <Skeleton className="aspect-[4/4.6] w-full rounded-[18px]" />
        </Container>
      ) : project || listing ? (
        <section className={`flex flex-col justify-end bg-[#101418] ${project ? "h-[435px] pb-10 md:h-[500px] md:pb-12" : "py-14 md:py-20"}`}>
          <Container>
            <Skeleton dark className="mb-5 h-4 w-32 rounded" />
            <Skeleton dark className="h-12 w-4/5 max-w-[640px] rounded-md md:h-[70px]" />
            {listing && (
              <div className="mt-10 flex flex-wrap gap-3 border-t border-white/10 pt-6">
                {Array.from({ length: 6 }, (_, index) => <Skeleton key={index} dark className="h-10 w-28 rounded-full" />)}
              </div>
            )}
          </Container>
        </section>
      ) : (
        <Container className="py-16 md:py-28">
          <div className="mx-auto flex max-w-[850px] flex-col items-center">
            <Skeleton className="mb-6 h-3 w-32 rounded" />
            <Skeleton className="h-12 w-full rounded-md md:h-[72px]" />
            <Skeleton className="mt-4 h-12 w-2/3 rounded-md md:h-[72px]" />
            <div className="mt-7 w-full max-w-[520px]"><TextLines /></div>
          </div>
        </Container>
      )}

      {listing ? <ProjectGridSkeleton /> : project ? (
        <Container className="grid gap-10 py-14 md:grid-cols-[280px_1fr] lg:gap-24 lg:py-24">
          <div className="space-y-7">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="space-y-4 border-t border-black/10 pt-5">
                <Skeleton className="h-3 w-24 rounded" />
                <Skeleton className="h-5 w-3/4 rounded" />
              </div>
            ))}
            <Skeleton className="h-14 w-full rounded-full" />
          </div>
          <div className="space-y-12">
            <TextLines />
            <div className="grid gap-6 sm:grid-cols-2">
              <Skeleton className="aspect-[1.3] rounded-2xl" />
              <Skeleton className="aspect-[1.3] rounded-2xl" />
            </div>
            <Skeleton className="aspect-[2/1] rounded-2xl" />
          </div>
        </Container>
      ) : variant === "contact" ? (
        <Container className="space-y-14 pb-24">
          <div className="grid gap-6 md:grid-cols-3">
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className="rounded-xl border border-black/5 bg-white p-6">
                <Skeleton className="mb-5 size-12 rounded-xl" />
                <TextLines />
              </div>
            ))}
          </div>
          <div className="mx-auto max-w-[850px] rounded-2xl bg-white p-6 md:p-10">
            <Skeleton className="mb-8 h-8 w-2/3 rounded" />
            <div className="grid gap-6 sm:grid-cols-2">
              {Array.from({ length: 4 }, (_, index) => <Skeleton key={index} className="h-14 rounded-lg" />)}
              <Skeleton className="h-36 rounded-lg sm:col-span-2" />
            </div>
            <Skeleton className="mt-6 h-12 w-40 rounded-full" />
          </div>
        </Container>
      ) : (
        <Container className="space-y-12 pb-24">
          <div className="flex flex-wrap justify-between gap-8 border-y border-black/10 py-8">
            {Array.from({ length: 4 }, (_, index) => <Skeleton key={index} className="h-10 w-28 rounded" />)}
          </div>
          <Skeleton className="h-9 w-2/3 max-w-[440px] rounded" />
          <div className="grid gap-6 md:grid-cols-3">
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className="space-y-6 rounded-2xl bg-white p-6">
                <Skeleton className="aspect-[4/3] rounded-xl" />
                <Skeleton className="h-6 w-3/4 rounded" />
                <TextLines />
              </div>
            ))}
          </div>
        </Container>
      )}
    </div>
  );
}
