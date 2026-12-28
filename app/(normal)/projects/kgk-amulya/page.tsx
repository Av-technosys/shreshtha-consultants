import type { Metadata } from "next";
import React from "react";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectDetails } from "@/components/projects/project-details";
import { imageUrl } from "@/lib/image-url";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/projects/kgk-amulya",
  },
  title: "KGK Amulya MEP Project | Shreshtha Consultants",
  description:
    "MEP consultancy for KGK Amulya, Jaipur, Rajasthan. Luxury residential MEP design for the globally renowned KGK Group by Shreshtha Consultants.",
};

export default function KgkAmulyaPage() {
  const projectInfo = [
    { label: "SERVICES PROVIDED", value: "MEP" },
    { label: "LOCATION", value: "Jaipur" },
    { label: "ARCHITECT / PROMOTER", value: "Tushar Sogani" },
    { label: "PROJECT SIZE", value: "2,90,000sq.ft" },
  ];

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <ProjectHero 
        title="KGK Amulya"
        image={imageUrl("/Projects/kgk amulya/kgk amulya_hero.webp")}
      />
      <ProjectDetails 
        info={projectInfo}
        description="For the globally renowned KGK Group, Shreshtha Consultants provided complete MEP consultancy across its residential projects. Our designs emphasized energy efficiency, safety, and sustainability while matching the luxury standards of one of the world's leading names in gems, jewellery, and real estate."
        images={[
          imageUrl("/Projects/kgk amulya/kgk amulya_img1.webp"),
          imageUrl("/Projects/kgk amulya/kgk amulya_img2.webp"),
          imageUrl("/Projects/kgk amulya/kgk amulya_img3.webp")
        ]}
      />
    </main>
  );
}
