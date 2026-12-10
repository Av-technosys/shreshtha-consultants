"use client";

import { usePathname } from "next/navigation";
import { PageSkeleton } from "@/components/common/page-skeleton";

export default function Loading() {
  const pathname = usePathname();
  const variant = pathname === "/" ? "home"
    : pathname === "/projects" ? "projects"
    : pathname.startsWith("/projects/") ? "project"
    : pathname === "/contact-us" || pathname === "/careers" ? "contact"
    : "content";

  return <PageSkeleton variant={variant} />;
}
