import type { Metadata } from "next";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectDetails } from "@/components/projects/project-details";
import { imageUrl } from "@/lib/image-url";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/projects/maia-casa-sia",
  },
  title: "Casa Sia, Chennai: Luxury Homes MEPF Engineering",
  description:
    "Casa Sia by MAIA Estates is a luxury residential project near Poes Garden, Chennai. Shreshtha Consultants handled its MEPF consultancy.",
};

export default function MaiaCasaSiaPage() {
  const projectInfo = [
    { label: "SERVICES PROVIDED", value: "MEPF" },
    { label: "LOCATION", value: "Chennai" },
    { label: "ARCHITECT / PROMOTER", value: "MAIA Estate" },
    { label: "PROJECT SIZE", value: "200,000 sq. ft." },
  ];

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <ProjectHero
        title="Maia Casa Sia"
        image={imageUrl("/Projects/MAIA Casacia/maia_casacia_banner.webp")}
      />
      <ProjectDetails
        info={projectInfo}
        description="Casa Sia by MAIA Estates is a luxury residential development in Central Chennai, near Poes Garden, conceived as a collection of bespoke homes with an emphasis on thoughtful design and craftsmanship. Shreshtha Consultants provided MEPF consultancy for the project, integrating essential building services with the residential design. The engineering is planned to complement the project’s premium character while supporting comfort, efficiency and the considered details of contemporary urban living."
        images={[
          imageUrl("/Projects/MAIA Casacia/maia_casacia_1.webp"),
          imageUrl("/Projects/MAIA Casacia/maia_casacia_2.webp"),
        ]}
      />
    </main>
  );
}
