import type { Metadata } from "next";
import React from "react";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectDetails } from "@/components/projects/project-details";
import { imageUrl } from "@/lib/image-url";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/projects/taj-pratap-mahal",
  },
  title: "Taj Pratap Mahal MEP Project | Shreshtha Consultants",
  description:
    "MEP consultancy for Taj Pratap Mahal, Pushkar, Rajasthan. A 125,000 sq. ft heritage-style property. Electrical, HVAC & plumbing design by Shreshtha Consultants.",
};

export default function TajPratapMahalPage() {
  const projectInfo = [
    { label: "SERVICES PROVIDED", value: "MEP" },
    { label: "LOCATION", value: "Pushkar, Rajasthan" },
    { label: "ARCHITECT / PROMOTER", value: "Taj Group" },
    { label: "PROJECT SIZE", value: "125000sq.ft" },
  ];

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <ProjectHero 
        title="Taj Pratap Mahal"
        image={imageUrl("/Projects/hotel suryagarh palace/Suryagargh_hero.webp")}
      />
      <ProjectDetails 
        info={projectInfo}
        description="MEP consultancy for Taj Pratap Mahal, Pushkar, Rajasthan. A 125,000 sq. ft heritage-style property with robust electrical, HVAC & plumbing design delivered by Shreshtha Consultants."
        images={[
          imageUrl("/Projects/hotel suryagarh palace/Suryagarh_img1.webp"),
          imageUrl("/Projects/hotel suryagarh palace/Suryagarh_img2.webp")
        ]}
      />
    </main>
  );
}
