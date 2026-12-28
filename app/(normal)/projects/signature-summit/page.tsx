import type { Metadata } from "next";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectDetails } from "@/components/projects/project-details";
import { imageUrl } from "@/lib/image-url";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/projects/signature-summit",
  },
  title: "Signature Summit by Mangalam Group: MEPF Design",
  description:
    "Retail and office spaces with landscaped terraces in Jaipur. Shreshtha Consultants worked on the MEPF services for Mangalam Group's Signature Summit.",
};

export default function SignatureSummitPage() {
  const projectInfo = [
    { label: "SERVICES PROVIDED", value: "MEPF" },
    { label: "LOCATION", value: "Jaipur" },
    { label: "ARCHITECT / PROMOTER", value: "Mangalam Group" },
  ];

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <ProjectHero
        title="Signature Summit"
        image={imageUrl("/Projects/Signature Summit/signature_summit_banner.webp")}
      />
      <ProjectDetails
        info={projectInfo}
        description="Signature Summit, developed by Mangalam Group, is a premium commercial destination in Jaipur planned around retail and contemporary office spaces. Shreshtha Consultants provided MEPF consultancy to support the integration of essential building services within a flexible commercial environment. With its contemporary architectural expression, expansive commercial frontages and landscaped terraces, the project calls for engineering that balances functionality, comfort and the overall user experience."
        images={[
          imageUrl("/Projects/Signature Summit/signature_summit_1.webp"),
          imageUrl("/Projects/Signature Summit/signature_summit_2.webp"),
          imageUrl("/Projects/Signature Summit/signature_summit_3.webp"),
        ]}
      />
    </main>
  );
}
