import type { Metadata } from "next";
import { ServicePage } from "@/components/services/service-page";
import { SAFETY_SECURITY_SERVICE } from "@/components/services/service-content";

export const metadata: Metadata = {
  title: "Shreshtha Consultants – Safety & Security Systems India",
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/safety-and-security",
  },
};

export default function Page() {
  return <ServicePage service={SAFETY_SECURITY_SERVICE} />;
}
