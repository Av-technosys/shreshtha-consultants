import type { Metadata } from "next";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectDetails } from "@/components/projects/project-details";
import { imageUrl } from "@/lib/image-url";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/projects/mahima-ecovista",
  },
  title: "Mahima Ecovista: Apartment Complex MEPF in Jaipur",
  description:
    "Mahima Ecovista is a 550,000 sq. ft. apartment development in Jaipur by Mahima Group. Shreshtha Consultants provided the MEPF consultancy.",
};

export default function MahimaEcovistaPage() {
  const projectInfo = [
    { label: "SERVICES PROVIDED", value: "MEPF" },
    { label: "LOCATION", value: "Jaipur" },
    { label: "ARCHITECT / PROMOTER", value: "Mahima Group" },
    { label: "PROJECT SIZE", value: "550,000 sq. ft." },
  ];

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <ProjectHero
        title="Mahima Ecovista"
        image={imageUrl("/Projects/Mahima Ecovista/mahima_ecovista_banner.jpg")}
      />
      <ProjectDetails
        info={projectInfo}
        description="Mahima Ecovista is a residential apartment development in Jaipur by Mahima Group. Shreshtha Consultants provided MEPF consultancy, coordinating the building services required to support efficient and reliable day-to-day operations. A considered services strategy helps create a comfortable residential environment while supporting the long-term performance of the development."
        images={[
          imageUrl("/Projects/Mahima Ecovista/mahima_ecovista_1.webp"),
          imageUrl("/Projects/Mahima Ecovista/mahima_ecovista_2.webp"),
          imageUrl("/Projects/Mahima Ecovista/mahima_ecovista_3.jpg"),
        ]}
      />
    </main>
  );
}
