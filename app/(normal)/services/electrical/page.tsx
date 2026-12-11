import type { Metadata } from "next";
import { ServicePage } from "@/components/services/service-page";
import { ELECTRICAL_SERVICE } from "@/components/services/service-content";

export const metadata: Metadata = {
 title: "Electrical Design Consultants India | Shreshtha Consultants",
 description: "AI-powered electrical design consultants in India. Wiring plans, conduit layouts, DB SLDs and BOQs compliant with NBC 2016 and IS codes.",
 alternates: { canonical: "https://www.shreshthaconsultants.com/electrical" },
};

export default function Page() {
  return <ServicePage service={ELECTRICAL_SERVICE} />;
}
