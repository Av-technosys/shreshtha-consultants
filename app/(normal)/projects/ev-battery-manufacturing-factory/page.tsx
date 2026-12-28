import type { Metadata } from "next";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectDetails } from "@/components/projects/project-details";
import { imageUrl } from "@/lib/image-url";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/projects/ev-battery-manufacturing-factory",
  },
  title: "EV Battery Factory in China: MEPF and BIM Work",
  description:
    "Shreshtha Consultants supported a 1,200,000 sq. ft. EV battery manufacturing facility in China with MEPF consultancy and BIM coordination.",
};

export default function EvBatteryManufacturingFactoryPage() {
  const projectInfo = [
    { label: "SERVICES PROVIDED", value: "MEPF, BIM" },
    { label: "LOCATION", value: "China" },
    { label: "PROJECT SIZE", value: "1,200,000 sq. ft." },
  ];

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <ProjectHero
        title="EV Battery Manufacturing Factory"
        image={imageUrl("/Projects/EV Battery Manufacturing Factory/ev_battery_manufacturing_factory_banner.webp")}
      />
      <ProjectDetails
        info={projectInfo}
        description="This electric-vehicle battery manufacturing facility in China is a specialised industrial project where building services must support precise production and operational requirements. Shreshtha Consultants provided MEPF consultancy and BIM support, coordinating the engineering systems and digital model to help align the facility’s infrastructure with its manufacturing needs. The project highlights the role of integrated engineering in creating dependable environments for advanced industrial production."
        images={[
          imageUrl("/Projects/EV Battery Manufacturing Factory/ev_battery_manufacturing_factory_banner.webp"),
        ]}
      />
    </main>
  );
}
