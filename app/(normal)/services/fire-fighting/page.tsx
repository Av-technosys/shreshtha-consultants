import type { Metadata } from "next";
import { ServicePage } from "@/components/services/service-page";
import { FIRE_FIGHTING_SERVICE } from "@/components/services/service-content";

export const metadata: Metadata = {
  title: "Shreshtha Consultants – Fire Fighting System Design Experts India",
  description:
    "Professional fire protection & firefighting system design by Shreshtha Consultants — safety-focused solutions for buildings across India.",
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/fire-fighting",
  },
};

export default function Page() {
  return <ServicePage service={FIRE_FIGHTING_SERVICE} />;
}
