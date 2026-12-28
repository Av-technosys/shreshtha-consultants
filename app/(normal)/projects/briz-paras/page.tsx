import type { Metadata } from "next";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectDetails } from "@/components/projects/project-details";
import { imageUrl } from "@/lib/image-url";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/projects/briz-paras",
  },
  title: "Briz Paras, Bhilwara: MEPF Consultancy Project",
  description:
    "Shreshtha Consultants worked on the MEPF services for Briz Paras in Bhilwara, a 60,000 sq. ft. project with architecture by Ar. Sanjay Puri.",
};

export default function BrizParasPage() {
  const projectInfo = [
    { label: "SERVICES PROVIDED", value: "MEPF" },
    { label: "LOCATION", value: "Bhilwara" },
    { label: "ARCHITECT / PROMOTER", value: "Ar. Sanjay Puri" },
    { label: "PROJECT SIZE", value: "60,000" },
  ];

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <ProjectHero
        title="Briz Paras"
        image={imageUrl("/Projects/Brij Paras/briz_paras_banner.webp")}
      />
      <ProjectDetails
        info={projectInfo}
        description="Shreshtha Consultants provided MEPF consultancy for Briz Paras in Bhilwara, with architectural design by Ar. Sanjay Puri. The consultancy focused on coordinating the project’s mechanical, electrical, plumbing and fire-protection services as part of an integrated design approach. The engineering works alongside the architectural vision, helping bring the project’s spatial character and essential building systems together."
        images={[
          imageUrl("/Projects/Brij Paras/briz_paras_1.webp"),
        ]}
      />
    </main>
  );
}
