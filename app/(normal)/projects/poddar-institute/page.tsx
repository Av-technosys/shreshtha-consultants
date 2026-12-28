import type { Metadata } from "next";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectDetails } from "@/components/projects/project-details";
import { imageUrl } from "@/lib/image-url";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/projects/poddar-institute",
  },
  title: "Poddar Institute, Jaipur: Campus MEPF Consultancy",
  description:
    "Poddar Institute is a 1,000,000 sq. ft. institutional project in Jaipur. Shreshtha Consultants handled the MEPF design behind its daily campus operations.",
};

export default function PoddarInstitutePage() {
  const projectInfo = [
    { label: "SERVICES PROVIDED", value: "MEPF" },
    { label: "LOCATION", value: "Jaipur, Rajasthan" },
    { label: "ARCHITECT / PROMOTER", value: "Govt. of Rajasthan" },
    { label: "PROJECT SIZE", value: "1,000,000 sq. ft." },
  ];

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <ProjectHero
        title="Poddar Institute"
        image={imageUrl("/Projects/Poddar Institute/poddar_institute_banner.webp")}
      />
      <ProjectDetails
        info={projectInfo}
        description="Poddar Institute is an institutional development in Jaipur. Shreshtha Consultants provided MEPF consultancy, focusing on the coordination of essential building services to support the institute’s functional and operational requirements. The engineering approach is centred on creating a dependable environment for learning, research and everyday campus activity."
        images={[
          imageUrl("/Projects/Poddar Institute/poddar_institute_1.webp"),
          imageUrl("/Projects/Poddar Institute/poddar_institute_2.webp"),
          imageUrl("/Projects/Poddar Institute/poddar_institute_3.webp"),
        ]}
      />
    </main>
  );
}
