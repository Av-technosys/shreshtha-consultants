import type { Metadata } from "next";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectDetails } from "@/components/projects/project-details";
import { imageUrl } from "@/lib/image-url";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/projects/matrix",
  },
  title: "Matrix: Commercial Building MEPF Services",
  description:
    "Matrix is a commercial building where Shreshtha Consultants coordinated the mechanical, electrical, plumbing and fire protection systems.",
};

export default function MatrixPage() {
  const projectInfo = [
    { label: "SERVICES PROVIDED", value: "MEPF" },
  ];

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <ProjectHero title="Matrix" image={imageUrl("/Projects/Matrix/matrix_banner.webp")} />
      <ProjectDetails
        info={projectInfo}
        description="Matrix is a contemporary commercial development designed to accommodate business and workplace activity. Shreshtha Consultants provided MEPF consultancy, coordinating mechanical, electrical, plumbing and fire-protection systems to support the building’s operational requirements. The focus is on creating a reliable and efficient services backbone that works discreetly behind a productive, comfortable commercial environment."
        images={[
          imageUrl("/Projects/Matrix/matrix_1.webp"),
          imageUrl("/Projects/Matrix/matrix_2.webp"),
          imageUrl("/Projects/Matrix/matrix_3.webp"),
        ]}
      />
    </main>
  );
}
