"use client";

import React, { useRef, Suspense } from "react";
import Link from "next/link";
import { ProjectImage } from "@/components/projects/project-image";
import { useSearchParams } from "next/navigation";
import { Container } from "@/components/common/container";
import { ProjectGridSkeleton } from "@/components/common/page-skeleton";
import { imageUrl } from "@/lib/image-url";

const projects = [
  {
    id: "one8-commune",
    category: "HOSPITALITY",
    title: "One8 Commune",
    details: "Jaipur · 13,000 sq.ft",
    image: imageUrl("/Projects/one8 Commune/one8 Commune.webp"),
    link: "/projects/one8-commune",
  },
  {
    id: "gt-central",
    category: "COMMERCIAL",
    title: "GT Central",
    details: "Jaipur",
    image: imageUrl("/Projects/gt Central/gt Central.webp"),
    link: "/projects/gt-central",
  },
  {
    id: "dot-square",
    category: "COMMERCIAL",
    title: "Dot Square",
    details: "Jaipur",
    image: imageUrl("/Projects/dot square/dot square.webp"),
    link: "/projects/dot-square",
  },
  {
    id: "urban-square",
    category: "COMMERCIAL",
    title: "Urban Square Mall",
    details: "Jaipur",
    image: imageUrl("/Projects/urban square/urban square.webp"),
    link: "/projects/urban-square",
  },
  {
    id: "gt-landmark",
    category: "COMMERCIAL",
    title: "GT Landmark",
    details: "Jaipur",
    image: imageUrl("/Projects/gt Landmark/gt Landmark.webp"),
    link: "/projects/gt-landmark",
  },
   {
    id: "world-trade-park",
    category: "COMMERCIAL",
    title: "World Trade Park",
    details: "Jaipur",
    image: imageUrl("/Projects/world trade park/wtp-hero.webp"),
    link: "/projects/world-trade-park",
  },
  {
    id: "rajasthan-mandapam",
    category: "COMMERCIAL",
    title: "Rajasthan Mandapam",
    details: "Jaipur · 9,000,000 sq. ft.",
    image: imageUrl("/Projects/Rajasthan Mandapam/rajasthan_mandapam_banner.webp"),
    link: "/projects/rajasthan-mandapam",
  },
  {
    id: "matrix",
    category: "COMMERCIAL",
    title: "Matrix",
    details: "",
    image: imageUrl("/Projects/Matrix/matrix_banner.webp"),
    link: "/projects/matrix",
  },
  {
    id: "signature-summit",
    category: "COMMERCIAL",
    title: "Signature Summit",
    details: "Jaipur",
    image: imageUrl("/Projects/Signature Summit/signature_summit_4.webp"),
    link: "/projects/signature-summit",
  },
  {
    id: "thar-dry-port",
    category: "COMMERCIAL",
    title: "Thar Dry Port",
    details: "",
    image: imageUrl("/Projects/Thar/thar_4.webp"),
    link: "/projects/thar-dry-port",
  },
  {
    id: "top-town-plaza",
    category: "COMMERCIAL",
    title: "Top Town Plaza",
    details: "Australia · 500,000 sq. ft.",
    image: imageUrl("/Projects/Top Town Plaza/top_town_plaza_2.webp"),
    link: "/projects/top-town-plaza",
  },
  {
    id: "panama-beach-hotel",
    category: "HOSPITALITY",
    title: "Panama Beach Hotel",
    details: "Panama City Beach, Florida, USA · 650,000 sq. ft.",
    image: imageUrl("/Projects/Panama Beach Hotel/panama_beach_hotel_banner.webp"),
    link: "/projects/panama-beach-hotel",
  },
  {
    id: "ev-battery-manufacturing-factory",
    category: "INDUSTRIAL",
    title: "EV Battery Manufacturing Factory",
    details: "China · 1,200,000 sq. ft.",
    image: imageUrl("/Projects/EV Battery Manufacturing Factory/ev_battery_manufacturing_factory_banner.webp"),
    link: "/projects/ev-battery-manufacturing-factory",
  },
  {
    id: "poddar-institute",
    category: "INSTITUTIONAL",
    title: "Poddar Institute",
    details: "Jaipur, Rajasthan · 1,000,000 sq. ft.",
    image: imageUrl("/Projects/Poddar Institute/poddar_institute_banner.webp"),
    link: "/projects/poddar-institute",
  },
  {
    id: "ashiana-oma",
    category: "RESIDENTIAL",
    title: "Ashiana OMA",
    details: "Jaipur · 1,150,000 sq. ft.",
    image: imageUrl("/Projects/Ashiana OMA/ashiana_oma_banner.webp"),
    link: "/projects/ashiana-oma",
  },
  {
    id: "briz-paras",
    category: "RESIDENTIAL",
    title: "Briz Paras",
    details: "Bhilwara · 60,000",
    image: imageUrl("/Projects/Brij Paras/briz_paras_banner.webp"),
    link: "/projects/briz-paras",
  },
  {
    id: "mahima-ecovista",
    category: "RESIDENTIAL",
    title: "Mahima Ecovista",
    details: "Jaipur · 550,000 sq. ft.",
    image: imageUrl("/Projects/Mahima Ecovista/mahima_ecovista_4.webp"),
    link: "/projects/mahima-ecovista",
  },
  {
    id: "maia-casa-sia",
    category: "RESIDENTIAL",
    title: "Maia Casa Sia",
    details: "Chennai · 200,000 sq. ft.",
    image: imageUrl("/Projects/MAIA Casacia/maia_casacia_banner.webp"),
    link: "/projects/maia-casa-sia",
  },
  {
    id: "the-monarch",
    category: "RESIDENTIAL",
    title: "The Monarch",
    details: "Jaipur · 2,00,000",
    image: imageUrl("/Projects/The Monarch/the_monarch_banner.webp"),
    link: "/projects/the-monarch",
  },
  {
    id: "trizila-villas",
    category: "RESIDENTIAL",
    title: "Trizila Villas",
    details: "Dubai · 520,000 sq. ft.",
    image: imageUrl("/Projects/Trizila Villas/trizila_villas_banner.webp"),
    link: "/projects/trizila-villas",
  },
  {
    id: "valmiki-residence",
    category: "RESIDENTIAL",
    title: "Valmiki Residence",
    details: "Jaipur · 35,000",
    image: imageUrl("/Projects/Valmiki Residence/valmiki_residence_banner.webp"),
    link: "/projects/valmiki-residence",
  },
  {
    id: "eternal-heart-care-center",
    category: "HEALTHCARE",
    title: "Eternal Heart Care Center",
    details: "Jaipur · 500,000 sq. ft.",
    image: imageUrl("/Projects/EHCC/ehcc_4.webp"),
    link: "/projects/eternal-heart-care-center",
  },
  {
    id: "rajasthan-hospital",
    category: "HEALTHCARE",
    title: "Rajasthan Hospital",
    details: "Jaipur",
    image: imageUrl("/Projects/rajasthan hospital/rajasthan hospital.webp"),
    link: "/projects/rajasthan-hospital",
  },
  {
    id: "sum-hospital",
    category: "HEALTHCARE",
    title: "SUM Hospital",
    details: "Bhubaneswar",
    image: imageUrl("/Projects/sum hospital/sum hospital.webp"),
    link: "/projects/sum-hospital",
  },
  {
    id: "jims",
    category: "HEALTHCARE",
    title: "JIMS",
    details: "Greater Noida",
    image: imageUrl("/Projects/jims/jims.webp"),
    link: "/projects/jims-hospital",
  },
  {
    id: "bst",
    category: "HEALTHCARE",
    title: "BST",
    details: "Jaipur",
    image: imageUrl("/Projects/bst/bst.webp"),
    link: "/projects/bst-hospital",
  },
  {
    id: "suryagarh",
    category: "HOSPITALITY",
    title: "Hotel Suryagarh Palace",
    details: "Jaisalmer",
    image: imageUrl("/Projects/hotel suryagarh palace/suryagarh.webp"),
    link: "/projects/hotel-suryagarh-palace",
  },
  {
    id: "rambagh",
    category: "HOSPITALITY",
    title: "Hotel Rambagh Palace",
    details: "Jaipur",
    image: imageUrl("/Projects/hotel rambagh palace/rambagh.webp"),
    link: "/projects/hotel-rambagh-palace",
  },
  {
    id: "umaid-bhawan",
    category: "HOSPITALITY",
    title: "Umaid Bhawan Palace",
    details: "Jodhpur",
    image: imageUrl("/Projects/umaid bhawan palace/umaid bhawan.webp"),
    link: "/projects/umaid-bhawan-palace",
  },
  {
    id: "itc-jawai",
    category: "HOSPITALITY",
    title: "ITC Jawai",
    details: "Jawai, Rajasthan",
    image: imageUrl("/Projects/itc jawai/itc-jawai.webp"),
    link: "/projects/itc-jawai",
  },
  {
    id: "anantara",
    category: "HOSPITALITY",
    title: "Anantara Jewel Bagh",
    details: "Jaipur",
    image: imageUrl("/Projects/anantara jewel bagh/anantara jewels.webp"),
    link: "/projects/jewel-bagh",
  },
  {
    id: "savio",
    category: "INDUSTRIAL",
    title: "Savio Factory",
    details: "Jaipur · 30,000 sq.ft",
    image: imageUrl("/Projects/savio factory/Savio factory.webp"),
    link: "/projects/savio-factory",
  },
  {
    id: "gurukripa",
    category: "INDUSTRIAL",
    title: "Gurukripa Factory",
    details: "Jaipur",
    image: imageUrl("/Projects/gurukripa factory/gurukripa.webp"),
    link: "/projects/gurukripa-factory",
  },
  {
    id: "salasar",
    category: "INDUSTRIAL",
    title: "Salasar Balaji Creation",
    details: "Jaipur",
    image: imageUrl("/Projects/salasar balaji creation/salasar balaji creation.webp"),
    link: "/projects/salasar-balaji-creation",
  },
  {
    id: "jaswant",
    category: "INSTITUTIONAL",
    title: "Jaswant Gargh School",
    details: "Rajasthan",
    image: imageUrl("/Projects/jaswant gargh school/jaswant gargh school.webp"),
    link: "/projects/jaswant-gargh-school",
  },
  {
    id: "gsis",
    category: "INSTITUTIONAL",
    title: "GSIS School",
    details: "Jaipur",
    image: imageUrl("/Projects/gsis school/gsis school_png.webp"),
    link: "/projects/gsis-school",
  },
  {
    id: "dwps",
    category: "INSTITUTIONAL",
    title: "DWPS",
    details: "Delhi",
    image: imageUrl("/Projects/dwps/dwps.webp"),
    link: "/projects/delhi-world-public-school",
  },
  {
    id: "nokha",
    category: "INSTITUTIONAL",
    title: "Nokha Library",
    details: "Jaipur · 25,000 sq.ft",
    image: imageUrl("/Projects/nokha library/nokha library.webp"),
    link: "/projects/nokha-library",
  },
  {
    id: "narsi-villa",
    category: "RESIDENTIAL",
    title: "Narsi Villa",
    details: "Jaipur",
    image: imageUrl("/Projects/narsi villa/narsi villa.webp"),
    link: "/projects/narsi-villa",
  },
  {
    id: "kgk-amulya",
    category: "RESIDENTIAL",
    title: "KGK Amulya",
    details: "Jaipur",
    image: imageUrl("/Projects/kgk amulya/kgk amulya.webp"),
    link: "/projects/kgk-amulya",
  },
  {
    id: "acl-green",
    category: "RESIDENTIAL",
    title: "ACL Green",
    details: "Jaipur",
    image: imageUrl("/Projects/ACL green/ACL green.webp"),
    link: "/projects/acl-greens",
  },
  {
    id: "goyal-house",
    category: "RESIDENTIAL",
    title: "Goyal House",
    details: "Jaipur · 20,000 sq.ft",
    image: imageUrl("/Projects/goyal house/goyal house.webp"),
    link: "/projects/goyal-house",
  },
];

const PROJECTS_PER_PAGE = 9;

function ProjectsGridContent() {
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") || "All Projects";

  const resultsRef = useRef<HTMLElement>(null);

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter((p) => {
          if (activeCategory === "Industrial / Infrastructure") {
            return p.category === "INDUSTRIAL";
          }
          return p.category.toUpperCase() === activeCategory.toUpperCase();
        });

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE));
  const requestedPage = Number(searchParams.get("page") || "1");
  const currentPage = Number.isSafeInteger(requestedPage)
    ? Math.min(totalPages, Math.max(1, requestedPage))
    : 1;
  const startIndex = (currentPage - 1) * PROJECTS_PER_PAGE;
  const visibleProjects = filteredProjects.slice(startIndex, startIndex + PROJECTS_PER_PAGE);

  function pageHref(page: number) {
    const params = new URLSearchParams(searchParams.toString());
    if (page === 1) params.delete("page");
    else params.set("page", String(page));
    return `/projects${params.size ? `?${params.toString()}` : ""}`;
  }

  function scrollToResults() {
    resultsRef.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      block: "start",
    });
  }

  return (
    <section ref={resultsRef} aria-label="Project results" className="w-full scroll-mt-[100px] bg-[#F7F6F2] pb-[80px] lg:pb-[120px] pt-[48px] lg:pt-[80px] font-inter text-[16px] font-normal leading-[25.6px] text-[#101418]">
      <Container className="max-lg:px-[4%]">
        <div className="mb-[24px] flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-archivo text-[20px] font-semibold md:text-[24px]">
            {activeCategory}
          </h2>
          <p aria-live="polite" aria-atomic="true" className="text-[13px] text-[#5C6570]">
            Showing {filteredProjects.length ? startIndex + 1 : 0}–{Math.min(startIndex + PROJECTS_PER_PAGE, filteredProjects.length)} of {filteredProjects.length} projects
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[28px]">
          {visibleProjects.map((project, index) => (
            <Link
              key={project.id}
              href={project.link}
              className="group block relative w-full aspect-[1.3] md:aspect-[1.2] lg:h-[320px] lg:aspect-auto rounded-[16px] overflow-hidden bg-[#101418]"
            >
              {project.image && (
                <ProjectImage
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 33vw"
                  loading={index < 3 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-[#101418]/90 via-[#101418]/20 to-transparent" />

              <div className="absolute bottom-0 left-0 w-full p-[24px] flex flex-col items-start z-10">
                {project.category && (
                  <span className="mb-[4px] uppercase font-archivo text-[11px] md:text-[12px] font-semibold leading-[1.6] tracking-[1.92px] text-[#ED2967]">
                    {project.category}
                  </span>
                )}
                <h3 className="mb-[4px] font-archivo text-[20px] md:text-[23px] font-bold leading-[1.15] tracking-[-0.69px] text-[#FFFFFF]">
                  {project.title}
                </h3>
                {project.details && (
                  <p className="font-inter text-[12px] md:text-[13.5px] font-normal leading-[1.6] text-white/65">
                    {project.details}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>

        {totalPages > 1 && (
          <nav aria-label="Project pages" className="mt-[40px] flex flex-wrap items-center justify-center gap-2 border-t border-black/10 pt-[28px] md:mt-[48px]">
            {currentPage > 1 ? (
              <Link href={pageHref(currentPage - 1)} scroll={false} onClick={scrollToResults} rel="prev" className="rounded-full border border-black/15 px-4 py-3 font-archivo text-[13px] font-semibold transition-colors hover:border-[#101418] hover:bg-[#101418] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ED2967]">
                &larr; Previous
              </Link>
            ) : (
              <span aria-disabled="true" className="rounded-full border border-black/10 px-4 py-3 font-archivo text-[13px] font-semibold text-black/30">&larr; Previous</span>
            )}
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
              <Link
                key={page}
                href={pageHref(page)}
                scroll={false}
                onClick={scrollToResults}
                aria-label={`Page ${page}`}
                aria-current={page === currentPage ? "page" : undefined}
                className={`flex h-11 w-11 items-center justify-center rounded-full border font-archivo text-[14px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ED2967] ${page === currentPage ? "border-[#ED2967] bg-[#ED2967] text-white" : "border-black/15 hover:border-[#101418] hover:bg-[#101418] hover:text-white"}`}
              >
                {page}
              </Link>
            ))}
            {currentPage < totalPages ? (
              <Link href={pageHref(currentPage + 1)} scroll={false} onClick={scrollToResults} rel="next" className="rounded-full border border-black/15 px-4 py-3 font-archivo text-[13px] font-semibold transition-colors hover:border-[#101418] hover:bg-[#101418] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ED2967]">
                Next &rarr;
              </Link>
            ) : (
              <span aria-disabled="true" className="rounded-full border border-black/10 px-4 py-3 font-archivo text-[13px] font-semibold text-black/30">Next &rarr;</span>
            )}
          </nav>
        )}
      </Container>
    </section>
  );
}

export function ProjectsGrid() {
  return (
    <Suspense fallback={<ProjectGridSkeleton />}>
      <ProjectsGridContent />
    </Suspense>
  );
}
