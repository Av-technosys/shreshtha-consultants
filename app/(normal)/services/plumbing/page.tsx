import type { Metadata } from "next";
import { ServicePage } from "@/components/services/service-page";
import { PLUMBING_SERVICE } from "@/components/services/service-content";

export const metadata: Metadata = {
  title: "Shreshtha Consultants – Expert Plumbing Consultants India",
  description:
    "Top plumbing design & drainage services by Shreshtha Consultants — efficient water supply, compliant systems & cost-effective solutions across India.",
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/plumbing",
  },
};

export default function Page() {
  return <ServicePage service={PLUMBING_SERVICE} />;
}
