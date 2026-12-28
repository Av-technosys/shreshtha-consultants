import type { Metadata } from "next";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectDetails } from "@/components/projects/project-details";
import { imageUrl } from "@/lib/image-url";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/projects/valmiki-residence",
  },
  title: "Valmiki Residence: MEPF for a Luxury Jaipur Home",
  description:
    "A large private home in Jaipur designed by Ar. Ronak Singhvi. Shreshtha Consultants planned the MEPF systems around the home's design.",
};

export default function ValmikiResidencePage() {
  const projectInfo = [
    { label: "SERVICES PROVIDED", value: "MEPF" },
    { label: "LOCATION", value: "Jaipur" },
    { label: "ARCHITECT / PROMOTER", value: "Ar. Ronak Singhvi" },
    { label: "PROJECT SIZE", value: "35,000" },
  ];

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <ProjectHero
        title="Valmiki Residence"
        image={imageUrl("/Projects/Valmiki Residence/valmiki_residence_banner.webp")}
      />
      <ProjectDetails
        info={projectInfo}
        description="Valmiki Residence is a large private luxury home in Jaipur, designed by Ar. Ronak Singhvi. Shreshtha Consultants provided MEPF consultancy, coordinating the mechanical, electrical, plumbing and fire-protection systems to respond to the specific needs of a high-end residence. The engineering is tailored to the home’s architecture and lifestyle requirements, ensuring essential services are thoughtfully integrated into the living experience."
        images={[
          imageUrl("/Projects/Valmiki Residence/valmiki_residence_1.webp"),
          imageUrl("/Projects/Valmiki Residence/valmiki_residence_2.webp"),
          imageUrl("/Projects/Valmiki Residence/valmiki_residence_3.webp"),
        ]}
      />
    </main>
  );
}
