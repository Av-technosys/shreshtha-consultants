import type { Metadata } from "next";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectDetails } from "@/components/projects/project-details";
import { imageUrl } from "@/lib/image-url";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/projects/panama-beach-hotel",
  },
  title: "Panama Beach Hotel: Beachfront Resort MEPF Design",
  description:
    "A 650,000 sq. ft. beachfront resort on the Gulf Coast in Panama City Beach, Florida. Shreshtha Consultants provided the MEPF consultancy.",
};

export default function PanamaBeachHotelPage() {
  const projectInfo = [
    { label: "SERVICES PROVIDED", value: "MEPF Consultancy" },
    { label: "LOCATION", value: "Panama City Beach, Florida, USA" },
    { label: "PROJECT SIZE", value: "650,000 sq. ft." },
  ];

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <ProjectHero
        title="Panama Beach Hotel"
        image={imageUrl("/Projects/Panama Beach Hotel/panama_beach_hotel_banner.webp")}
      />
      <ProjectDetails
        info={projectInfo}
        description="Panama Beach Hotel is a beachfront hospitality project in Panama City Beach, Florida, set along the Gulf Coast. Shreshtha Consultants provided MEPF consultancy for the resort, with an engineering approach shaped by the needs of a coastal hospitality destination. The building services are planned to support guest comfort, the reliable operation of hotel facilities and a relaxed beachfront experience."
        images={[
          imageUrl("/Projects/Panama Beach Hotel/panama_beach_hotel_1.webp"),
          imageUrl("/Projects/Panama Beach Hotel/panama_beach_hotel_2.webp"),
        ]}
      />
    </main>
  );
}

