import type { Metadata } from "next";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectDetails } from "@/components/projects/project-details";
import { imageUrl } from "@/lib/image-url";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/projects/eternal-heart-care-center",
  },
  title: "Eternal Hospital (EHCC), Jaipur: MEPF Engineering",
  description:
    "Shreshtha Consultants did the MEPF design for Eternal Hospital (EHCC), a 500,000 sq. ft. multi-speciality hospital in Jaipur.",
};

export default function EternalHeartCareCenterPage() {
  const projectInfo = [
    { label: "SERVICES PROVIDED", value: "MEPF" },
    { label: "LOCATION", value: "Jaipur" },
    { label: "ARCHITECT / PROMOTER", value: "Sincere Architects" },
    { label: "PROJECT SIZE", value: "500,000 sq. ft." },
  ];

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <ProjectHero
        title="Eternal Heart Care Center"
        image={imageUrl("/Projects/EHCC/ehcc_banner.webp")}
        aspectRatio={1440 / 500}
      />
      <ProjectDetails
        info={projectInfo}
        description="Eternal Hospital, formerly known as Eternal Heart Care Centre and Research Institute (EHCC), is a multi-speciality healthcare facility in Jaipur. Shreshtha Consultants provided MEPF consultancy for the hospital, supporting the coordinated planning of critical building services across a demanding healthcare environment. The engineering design brings together essential systems that help support clinical operations, patient comfort, safety and dependable day-to-day functioning."
        images={[
          imageUrl("/Projects/EHCC/ehcc_1.webp"),
          imageUrl("/Projects/EHCC/ehcc_2.webp"),
          imageUrl("/Projects/EHCC/ehcc_3.webp"),
        ]}
      />
    </main>
  );
}
