import type { Metadata } from "next";
import React from "react";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectDetails } from "@/components/projects/project-details";
import { imageUrl } from "@/lib/image-url";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/projects/goyal-house",
  },
  title: "Goyal House MEP Project | Shreshtha Consultants",
  description:
    "MEP consultancy for Goyal House, Jaipur, Rajasthan. A landmark heritage-style residence with reliable electrical, HVAC & plumbing by Shreshtha Consultants.",
};

export default function GoyalHousePage() {
  const projectInfo = [
    { label: "SERVICES PROVIDED", value: "MEP" },
    { label: "LOCATION", value: "Jaipur" },
    { label: "ARCHITECT / PROMOTER", value: "Sanjay Puri Architect" },
    { label: "PROJECT SIZE", value: "20000sq.ft" },
  ];

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <ProjectHero
        title="Goyal House"
        image={imageUrl("/Projects/goyal house/goyal house_hero.webp")}
      />
      <ProjectDetails
        info={projectInfo}
        description="Goyal House is a landmark residence and community space blending heritage with modern living. Shreshtha Consultants delivered full MEP consultancy, integrating reliable electrical, HVAC, and plumbing systems that supported both daily living and social gatherings."
        images={[
          imageUrl("/Projects/goyal house/goyal house_img1.webp"),
          imageUrl("/Projects/goyal house/goyal house_img2.webp"),
          imageUrl("/Projects/goyal house/goyal house_img3.webp"),
        ]}
      />
    </main>
  );
}
