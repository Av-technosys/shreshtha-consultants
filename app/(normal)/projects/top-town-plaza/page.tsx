import type { Metadata } from "next";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectDetails } from "@/components/projects/project-details";
import { imageUrl } from "@/lib/image-url";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/projects/top-town-plaza",
  },
  title: "Top Town Plaza: Office Building MEPF and BIM",
  description:
    "Shreshtha Consultants handled MEPF design and BIM coordination for Top Town Plaza, a 500,000 sq. ft. commercial office building.",
};

export default function TopTownPlazaPage() {
  const projectInfo = [
    { label: "SERVICES PROVIDED", value: "MEPF, BIM" },
    { label: "LOCATION", value: "Australia" },
    { label: "PROJECT SIZE", value: "500,000 sq. ft." },
  ];

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <ProjectHero
        title="Top Town Plaza"
        image={imageUrl("/Projects/Top Town Plaza/top_town_plaza_banner.webp")}
      />
      <ProjectDetails
        info={projectInfo}
        description="Top Town Plaza is a commercial office development designed to provide a functional workplace environment for businesses. Shreshtha Consultants provided MEPF consultancy and BIM support, bringing building-services design and digital coordination together. The focus is on integrating essential services in a way that supports occupant comfort, operational efficiency and clear coordination through the design process."
        images={[
          imageUrl("/Projects/Top Town Plaza/top_town_plaza_1.webp"),
          imageUrl("/Projects/Top Town Plaza/top_town_plaza_2.webp"),
        ]}
      />
    </main>
  );
}
