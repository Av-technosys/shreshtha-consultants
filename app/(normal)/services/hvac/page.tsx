import type { Metadata } from "next";
import { ServicePage } from "@/components/services/service-page";
import { HVAC_SERVICE } from "@/components/services/service-content";

export const metadata: Metadata = {
  title: "HVAC Consulting & System Design Services | Shreshtha",
  description:
    "HVAC consulting and system design, including ductwork layouts, copper piping, chiller plans, ventilation and bill of quantities.",
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/hvac",
  },
};

export default function Page() {
  return <ServicePage service={HVAC_SERVICE} />;
}
