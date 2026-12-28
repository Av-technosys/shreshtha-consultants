import type { Metadata } from "next";
import React from "react";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectDetails } from "@/components/projects/project-details";
import { imageUrl } from "@/lib/image-url";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/projects/itc-jawai",
  },
  title: "ITC Jawai MEP Engineering Project | Shreshtha Consultants",
  description:
    "Shreshtha Consultants delivered MEP engineering for ITC Jawai, Rajasthan, a luxury sustainable retreat blending nature with premium hospitality. Know more.",
};

export default function SuryagarhPage() {
  const projectInfo = [
    { label: "SERVICES PROVIDED", value: "MEP" },
    { label: "LOCATION", value: "Jawai Rajasthan" },
  ];

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <ProjectHero 
        title="Itc jawai"
        image={imageUrl("/Projects/itc jawai/itc-jawai_hero.webp")}
      />
      <ProjectDetails    
        info={projectInfo}
        description="Nestled amidst the rugged landscapes of Rajasthan, ITC Jawai is a luxury retreat that blends sustainable hospitality with the region’s natural beauty. Shreshtha Consultants delivered MEP engineering solutions designed to support the resort’s premium guest experience, integrating efficient building services while preserving the architectural vision and ensuring long-term operational reliability. "
        images={[
          imageUrl("/Projects/itc jawai/itc-jawai-img1.webp"),
          imageUrl("/Projects/itc jawai/itc-jawai-img2.webp"),
          imageUrl("/Projects/itc jawai/itc-jawai-img3.webp")
        ]}
      />
    </main>
  );
}
