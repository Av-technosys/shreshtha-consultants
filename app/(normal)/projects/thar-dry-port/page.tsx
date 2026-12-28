import type { Metadata } from "next";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectDetails } from "@/components/projects/project-details";
import { imageUrl } from "@/lib/image-url";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/projects/thar-dry-port",
  },
  title: "Thar Dry Port: MEPF for a Logistics Facility",
  description:
    "The Thar Dry Port is an inland container depot handling import and export cargo. Shreshtha Consultants provided MEPF consultancy for the facility.",
};

export default function TharDryPortPage() {
  const projectInfo = [
    { label: "SERVICES PROVIDED", value: "MEPF" },
  ];

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <ProjectHero
        title="Thar Dry Port"
        image={imageUrl("/Projects/Thar/thar_banner.webp")}
      />
      <ProjectDetails
        info={projectInfo}
        description="The Thar Dry Port is an inland container depot and logistics facility serving the movement of import and export cargo. Shreshtha Consultants provided MEPF consultancy to support the facility’s operational infrastructure, where dependable building services are essential to logistics, cargo handling and day-to-day operations. The engineering approach is shaped by the needs of a specialised logistics environment, with an emphasis on coordinated, robust and reliable services."
        images={[
          imageUrl("/Projects/Thar/thar_1.webp"),
          imageUrl("/Projects/Thar/thar_2.webp"),
          imageUrl("/Projects/Thar/thar_3.webp"),
        ]}
      />
    </main>
  );
}
