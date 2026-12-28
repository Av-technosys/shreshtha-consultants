import type { Metadata } from "next";
import React from "react";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectDetails } from "@/components/projects/project-details";
import { imageUrl } from "@/lib/image-url";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/projects/gurukripa-factory",
  },
  title: "Gurukripa Factory MEP Project | Shreshtha Consultants",
  description:
    "MEP consultancy for Gurukripa Factory, Jaipur. Precious metal recovery systems, STP/ETP water reuse & sustainable industrial design by Shreshtha Consultants.",
};

export default function GurukripaFactoryPage() {
  const projectInfo = [
    { label: "SERVICES PROVIDED", value: "MEP" },
    { label: "LOCATION", value: "Jaipur" },
    { label: "ARCHITECT / PROMOTER", value: "Sandeep Khandelwal" },
    { label: "PROJECT SIZE", value: "27000sq.ft" },
  ];

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <ProjectHero 
        title="Gurukripa Factory"
        image={imageUrl("/Projects/gurukripa factory/gurukripa_hero.webp")}
      />
      <ProjectDetails 
        info={projectInfo}
        description="Gurukripa Factory is recognized for its reliable and efficient manufacturing operations. Shreshtha Consultants delivered full MEP consultancy, implementing air conditioning systems integrated with recovery filters for gold and silver. We designed systems to capture precious particles from wastewater through a recovery tank, before further treatment in the STP and ETP. Recycled water was reused for flushing, while drainage systems were optimized for smooth plant operations. This holistic design approach ensured both resource recovery and sustainable industrial practices."
        images={[
          imageUrl("/Projects/gurukripa factory/gurukripa_img1.webp"),
          imageUrl("/Projects/gurukripa factory/gurukripa_img2.webp"),
          imageUrl("/Projects/gurukripa factory/gurukripa_img3.webp")
        ]}
      />
    </main>
  );
}
