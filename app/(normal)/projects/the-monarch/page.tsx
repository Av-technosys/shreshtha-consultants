import type { Metadata } from "next";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectDetails } from "@/components/projects/project-details";
import { imageUrl } from "@/lib/image-url";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/projects/the-monarch",
  },
  title: "The Monarch by Viraj Build Homes: MEPF Design",
  description:
    "Shreshtha Consultants designed the mechanical, electrical, plumbing and fire protection systems for The Monarch, a 200,000 sq. ft. Jaipur development.",
};

export default function TheMonarchPage() {
  const projectInfo = [
    { label: "SERVICES PROVIDED", value: "MEPF" },
    { label: "LOCATION", value: "Jaipur" },
    { label: "ARCHITECT / PROMOTER", value: "Viraj Build Homes" },
    { label: "PROJECT SIZE", value: "2,00,000" },
  ];

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <ProjectHero
        title="The Monarch"
        image={imageUrl("/Projects/The Monarch/the_monarch_banner.webp")}
      />
      <ProjectDetails
        info={projectInfo}
        description="The Monarch is a contemporary development in Jaipur by Viraj Build Homes. Shreshtha Consultants provided MEPF consultancy, bringing together the project’s mechanical, electrical, plumbing and fire-protection services through a coordinated engineering design. The services strategy is developed to support the project’s architectural intent while delivering reliable performance and a refined experience for its users."
        images={[
          imageUrl("/Projects/The Monarch/the_monarch_banner.webp"),
        ]}
      />
    </main>
  );
}
