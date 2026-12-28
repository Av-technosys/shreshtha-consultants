import type { Metadata } from "next";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectDetails } from "@/components/projects/project-details";
import { imageUrl } from "@/lib/image-url";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/projects/rajasthan-mandapam",
  },
  title: "Rajasthan Mandapam: MEPF for a 9 Million Sq. Ft. Hub",
  description:
    "Rajasthan Mandapam in Jaipur combines offices, retail and apartments across several buildings. Shreshtha Consultants handled the MEPF design for it.",
};

export default function RajasthanMandapamPage() {
  const projectInfo = [
    { label: "SERVICES PROVIDED", value: "MEPF" },
    { label: "LOCATION", value: "Jaipur" },
    { label: "ARCHITECT / PROMOTER", value: "Sincere Architects, Govt. of Rajasthan" },
    { label: "PROJECT SIZE", value: "9,000,000 sq. ft." },
  ];

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <ProjectHero
        title="Rajasthan Mandapam"
        image={imageUrl("/Projects/Rajasthan Mandapam/rajasthan_mandapam_banner.webp")}
      />
      <ProjectDetails
        info={projectInfo}
        description="Rajasthan Mandapam is envisioned as a large, mixed-use destination in Jaipur, bringing together a finance hub, commercial retail, offices, residential apartments, landscaped areas and supporting amenities. Shreshtha Consultants provided MEPF consultancy to coordinate the building services across its diverse uses and multiple buildings. The key engineering challenge is to create an integrated services framework that responds to the distinct needs of each component while allowing the development to function as one connected destination."
        images={[
          imageUrl("/Projects/Rajasthan Mandapam/rajasthan_mandapam_1.webp"),
          imageUrl("/Projects/Rajasthan Mandapam/rajasthan_mandapam_2.webp"),
          imageUrl("/Projects/Rajasthan Mandapam/rajasthan_mandapam_3.webp"),
        ]}
      />
    </main>
  );
}
