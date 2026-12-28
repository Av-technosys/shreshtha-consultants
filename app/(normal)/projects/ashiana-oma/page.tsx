import type { Metadata } from "next";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectDetails } from "@/components/projects/project-details";
import { imageUrl } from "@/lib/image-url";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/projects/ashiana-oma",
  },
  title: "Ashiana OMA: MEPF for a Residential Community",
  description:
    "Ashiana OMA is a 1,150,000 sq. ft. residential community by Ashiana Housing in Jaipur. Shreshtha Consultants did the MEPF consultancy for the project.",
};

export default function AshianaOmaPage() {
  const projectInfo = [
    { label: "SERVICES PROVIDED", value: "MEPF" },
    { label: "LOCATION", value: "Jaipur" },
    { label: "ARCHITECT / PROMOTER", value: "Ashiana Group" },
    { label: "PROJECT SIZE", value: "1,150,000 sq. ft." },
  ];

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <ProjectHero title="Ashiana OMA" image={imageUrl("/Projects/Ashiana OMA/ashiana_oma_banner.webp")} />
      <ProjectDetails
        info={projectInfo}
        description="Ashiana OMA is a premium residential community by Ashiana Housing in Jaipur, planned around spacious homes, landscaped open spaces and a range of lifestyle and wellness amenities. Shreshtha Consultants provided MEPF consultancy to integrate the building services required for comfortable and efficient residential living. The project’s emphasis on openness, greenery and community life is supported by carefully coordinated engineering systems that work in the background of the resident experience."
        images={[
          imageUrl("/Projects/Ashiana OMA/ashiana_oma_1.webp"),
          imageUrl("/Projects/Ashiana OMA/ashiana_oma_2.webp"),
          imageUrl("/Projects/Ashiana OMA/ashiana_oma_3.webp"),
        ]}
      />
    </main>
  );
}
