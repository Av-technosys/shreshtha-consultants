import type { Metadata } from "next";
import React from "react";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectDetails } from "@/components/projects/project-details";
import { imageUrl } from "@/lib/image-url";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/projects/savio-factory",
  },
  title: "Savio Factory MEP Project | Shreshtha Consultants",
  description:
    "MEP consultancy for Savio Factory, Jaipur, Rajasthan. Advanced HVAC, STP/ETP water recovery & sustainable industrial design solutions by Shreshtha Consultants.",
};

export default function SavioFactoryPage() {
  const projectInfo = [
    { label: "SERVICES PROVIDED", value: "MEP" },
    { label: "LOCATION", value: "Jaipur" },
    { label: "ARCHITECT / PROMOTER", value: "Sandeep Khandelwal" },
    { label: "PROJECT SIZE", value: "30000sq.ft" },
  ];

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <ProjectHero 
        title="Savio Factory"
        image={imageUrl("/Projects/savio factory/Savio factory_hero.webp")}
      />
      <ProjectDetails 
        info={projectInfo}
        description="Savio Factory is a state-of-the-art manufacturing facility focused on precision, quality, and innovation. Shreshtha Consultants provided complete MEP consultancy, designing advanced air conditioning systems and specialized recovery filters for gold and silver particles. Wastewater from processes was routed through STP and recovery tanks, where valuable particles were reclaimed before the balance was treated in the ETP. Both STP and ETP-treated water were reused in flushing systems, reducing water consumption. Along with improved drainage, our solutions combined environmental responsibility with operational efficiency, setting a benchmark in sustainable industrial design."
        images={[
          imageUrl("/Projects/savio factory/Savio factory_img1.webp"),
          imageUrl("/Projects/savio factory/Savio factory_img2.webp"),
          imageUrl("/Projects/savio factory/Savio factory_img3.webp")
        ]}
      />
    </main>
  );
}
