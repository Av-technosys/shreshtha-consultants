import { TopLoader } from "@/components/common/top-loader";
import { PageSkeleton } from "@/components/common/page-skeleton";
import { Skeleton } from "@/components/common/skeleton";
import { Container } from "@/components/common/container";

export default function Loading() {
  return (
    <>
      <TopLoader />
      <div className="border-b border-black/5 bg-[#F7F6F2] py-5" aria-hidden="true">
        <Container className="flex items-center justify-between gap-8">
          <Skeleton className="h-10 w-36 rounded" />
          <div className="hidden gap-7 md:flex">
            {Array.from({ length: 5 }, (_, index) => <Skeleton key={index} className="h-4 w-16 rounded" />)}
          </div>
          <Skeleton className="h-10 w-24 rounded-full" />
        </Container>
      </div>
      <PageSkeleton variant="home" />
    </>
  );
}
