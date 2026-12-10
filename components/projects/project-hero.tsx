import React from "react";
import { ProjectImage } from "@/components/projects/project-image";
import { Container } from "@/components/common/container";

interface ProjectHeroProps {
  title: string;
  image?: string;
  aspectRatio?: number;
}

export function ProjectHero({ title, image, aspectRatio }: ProjectHeroProps) {
  return (
    <section
      className={`relative w-full ${aspectRatio ? "" : "h-[435px] md:h-[500px]"} flex flex-col justify-end bg-[#101418]`}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      {image && (
        <ProjectImage
          src={image}
          alt={title}
          fill
          sizes="100vw"
          className="object-cover"
          preload
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      <div className={`relative z-10 w-full ${aspectRatio ? "pb-[16px] sm:pb-[30px] md:pb-[50px]" : "pb-[40px] md:pb-[50px]"}`}>
        <Container className="max-lg:px-[4%]">
          <h1 className="font-sans font-medium text-[40px] md:text-[56px] lg:text-[70px] leading-[1.05] md:leading-[73.5px] tracking-[-1.5px] md:tracking-[-2.8px] text-[#FFFFFF]">
            {title}
          </h1>
        </Container>
      </div>
    </section>
  );
}
