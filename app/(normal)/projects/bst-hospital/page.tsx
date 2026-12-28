import type { Metadata } from "next";
import React from "react";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectDetails } from "@/components/projects/project-details";
import { imageUrl } from "@/lib/image-url";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/projects/bst-hospital",
  },
  title: "BST Hospital MEP Project | Shreshtha Consultants",
  description:
    "MEP consultancy for BST Hospital, Jaipur, HVAC, electrification & safety systems for reliable, affordable healthcare delivery by Shreshtha Consultants.",
};

export default function BstPage() {
  const projectInfo = [
    { label: "SERVICES PROVIDED", value: "MEP" },
    { label: "LOCATION", value: "Jaipur" },
    { label: "ARCHITECT / PROMOTER", value: "Sincere Architects Pvt Ltd." },
    { label: "PROJECT SIZE", value: "100000sq.ft" },
  ];

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <ProjectHero 
        title="BST Hospital"
        image={imageUrl("/Projects/bst/bst_hero.webp")}
      />
      <ProjectDetails 
        info={projectInfo}
        description="BST Hospital is a growing healthcare facility in Jaipur, committed to affordable and reliable patient care. Shreshtha Consultants executed full MEP consultancy, delivering modern HVAC solutions, optimized electrification, and safety systems tailored for hospitals, ensuring uninterrupted services and patient comfort."
        images={[
          imageUrl("/Projects/bst/bst_img1.webp"),
          imageUrl("/Projects/bst/bst_img2.webp"),
          imageUrl("/Projects/bst/bst_img3.webp")
        ]}
      />
    </main>
  );
}
