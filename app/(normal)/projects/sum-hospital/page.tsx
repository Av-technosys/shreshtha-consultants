import type { Metadata } from "next";
import React from "react";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectDetails } from "@/components/projects/project-details";
import { imageUrl } from "@/lib/image-url";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.shreshthaconsultants.com/projects/sum-hospital",
  },
  title: "SUM Hospital MEP Project | Shreshtha Consultants",
  description:
    "MEP consultancy for SUM Hospital, Odisha, a leading SOA University multispeciality institution. HVAC, electrification & utility systems by Shreshtha Consultants",
};

export default function SumHospitalPage() {
  const projectInfo = [
    { label: "SERVICES PROVIDED", value: "MEP" },
    { label: "LOCATION", value: "Jaipur" },
    { label: "ARCHITECT / PROMOTER", value: "Sincere Architects Pvt Ltd." },
    { label: "PROJECT SIZE", value: "100000sq.ft" },
  ];

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      <ProjectHero 
        title="SUM Hospital"
        image={imageUrl("/Projects/sum hospital/sum hospital_hero.webp")}
      />
      <ProjectDetails 
        info={projectInfo}
        description="SUM Hospital, part of SOA University, is one of Odisha's leading multispeciality institutions, combining advanced healthcare with education and research. Shreshtha Consultants delivered full MEP consultancy for the project, ensuring efficient air conditioning, reliable electrification, and robust utility systems that support both critical patient care and academic facilities."
        images={[
          imageUrl("/Projects/sum hospital/sum hospital_img1.webp"),
          imageUrl("/Projects/sum hospital/sum hospital_img2.webp"),
          imageUrl("/Projects/sum hospital/sum hospital_img3.webp")
        ]}
      />
    </main>
  );
}
