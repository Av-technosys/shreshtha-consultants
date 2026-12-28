import type { Metadata } from "next";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectDetails } from "@/components/projects/project-details";
import { imageUrl } from "@/lib/image-url";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/projects/trizila-villas",
  },
  title: "Trizila Villas, Dubai: MEPF and Outdoor Utilities",
  description:
    "Luxury villa community in Dubai. Shreshtha Consultants handled MEPF and BIM, including external MEP infrastructure and landscape utility services.",
};

export default function TrizilaVillasPage() {
  const projectInfo = [
    { label: "SERVICES PROVIDED", value: "MEPF, BIM" },
    { label: "LOCATION", value: "Dubai" },
    { label: "PROJECT SIZE", value: "520,000 sq. ft." },
  ];

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <ProjectHero
        title="Trizila Villas"
        image={imageUrl("/Projects/Trizila Villas/trizila_villas_banner.webp")}
      />
      <ProjectDetails
        info={projectInfo}
        description="Trizila Villas is a luxury villa community in Dubai, bringing together private residences within a thoughtfully planned residential setting. Shreshtha Consultants provided MEPF and BIM consultancy, including the design coordination of external MEP infrastructure and landscape utility services. The work extends beyond the individual villas to the shared infrastructure that connects the development and supports its overall living environment."
        images={[
          imageUrl("/Projects/Trizila Villas/trizila_villas_1.webp"),
        ]}
      />
    </main>
  );
}
