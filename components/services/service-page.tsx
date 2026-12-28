import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronDown, FileText } from "lucide-react";
import { Children, isValidElement, type ReactNode } from "react";
import { Container } from "@/components/common/container";
import { ResendForm } from "@/components/forms/resend-form";
import { ServiceTabs } from "@/components/services/service-tabs";
import type { ServiceContent } from "@/components/services/service-content";
import { imageUrl } from "@/lib/image-url";

const heading = "font-archivo text-[30px] font-bold leading-[1.1] tracking-[-0.03em] md:text-[46px]";
const paragraph = "text-[16px] leading-[1.8] text-[#5c6570]";
const button = "font-archivo group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[13px] font-bold transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ed2967]";
const services = [
  { title: "Electrical", href: "/electrical" },
  { title: "HVAC", href: "/hvac" },
  { title: "Plumbing", href: "/plumbing" },
  { title: "Fire Fighting", href: "/fire-fighting" },
  { title: "Safety and Security", href: "/safety-and-security" },
  { title: "BOQ", href: "/boq" },
  { title: "BIM", href: "/bim" },
];
const projects = [
  { title: "Hotel Rambagh Palace", category: "Hospitality · Jaipur", image: imageUrl("/Projects/hotel rambagh palace/rambagh_hero.webp"), href: "/projects/hotel-rambagh-palace" },
  { title: "ITC Jawai", category: "Hospitality · Rajasthan", image: imageUrl("/Projects/itc jawai/itc-jawai_hero.webp"), href: "/projects/itc-jawai" },
  { title: "World Trade Park", category: "Commercial · Jaipur", image: imageUrl("/Projects/world trade park/wtp-hero.webp"), href: "/projects/world-trade-park" },
];

function Kicker({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <p className={`font-archivo mb-4 flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.25em] before:h-px before:w-[26px] before:shrink-0 before:bg-[#ed2967] ${dark ? "text-white/60" : "text-[#5c6570]"}`}>{children}</p>;
}

function faqAnswerText(answer: ReactNode): string {
  return Children.toArray(answer).map((child) => {
    if (typeof child === "string" || typeof child === "number") return String(child);
    if (isValidElement<{ children?: ReactNode }>(child)) return faqAnswerText(child.props.children);
    return "";
  }).join(" ").replace(/\s+/g, " ").trim();
}

function Drawing({ src, title, caption }: { src: string; title: string; caption?: string }) {
  return (
    <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title} drawing in a new tab`} className="group relative block aspect-[4/3] overflow-hidden border-b border-[#e3e0d8] bg-white focus-visible:outline-2 focus-visible:outline-[#ed2967]">
      <Image src={src} alt={title} fill sizes="(max-width: 760px) 92vw, (max-width: 1024px) 70vw, 45vw" className="object-contain p-4 transition-transform duration-500 group-hover:scale-[1.03]" />
      <span className="absolute right-4 top-4 rounded-full bg-[#f7f6f2] p-2 text-[#101418]"><ArrowUpRight aria-hidden="true" className="size-4" /></span>
      {caption && <span className="absolute inset-x-4 bottom-3 rounded-lg bg-[#f7f6f2]/95 px-3 py-2 text-center text-[11px] font-medium text-[#5c6570]">{caption}</span>}
    </a>
  );
}

export function ServicePage({ service }: { service: ServiceContent }) {
  return (
    <div className="overflow-hidden bg-[#f7f6f2] font-inter text-[#101418]">
      {service.slug === "electrical" && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org", "@type": "FAQPage",
          mainEntity: service.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faqAnswerText(faq.answer) } })),
        }).replace(/</g, "\\u003c") }} />
      )}

      <section className="bg-[#111419] py-20 md:py-[100px]">
        <Container>
          <div className="max-w-[940px]">
            <Kicker dark>{service.heroKicker ?? `Our services · ${service.name} design`}</Kicker>
            <h1 className="font-archivo max-w-[900px] text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white md:text-[46px]">{service.title}</h1>
            <div className="mt-6 max-w-[780px] space-y-4 text-[16px] leading-[1.8] text-white/65">{service.description}</div>
            <ul className="my-8 grid gap-3">
              {service.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-3 text-[14px] leading-[1.7] text-white/85"><Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#ed2967]" />{highlight}</li>
              ))}
            </ul>
            <Link href="#cta" className={`${button} bg-white text-[#101418] hover:bg-[#ed2967] hover:text-white`}>Request Proposal <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" /></Link>
          </div>
        </Container>
      </section>

      <section className="pt-16 md:pt-[90px]">
        <Container>
          <div className="mb-9 max-w-[850px]">
            <Kicker>What we deliver</Kicker>
            <h2 className={heading}>{service.deliverablesTitle}</h2>
            <div className={`mt-5 space-y-4 ${paragraph}`}>{service.deliverablesIntro}</div>
          </div>
          <ServiceTabs label={`${service.name} design deliverables`} vertical items={service.deliverables.map((item) => ({
            label: item.title,
            content: (
              <article className="overflow-hidden rounded-[18px] border border-[#e3e0d8] bg-white">
                {item.imageSrc ? <Drawing src={item.imageSrc} title={item.imageLabel ?? item.title} caption={item.imageLabel} /> : (
                  <div className="flex min-h-[220px] flex-col items-center justify-center gap-5 bg-[#eeede8] px-6 py-10 text-center">
                    <FileText aria-hidden="true" className="size-12 stroke-1 text-[#5c6570]" />
                    <p className="font-archivo text-[20px] font-bold">{item.title}</p>
                  </div>
                )}
                <div className="p-6 md:p-8">
                  <h3 className="font-archivo text-[22px] font-bold tracking-[-0.02em] md:text-[24px]">{item.title}</h3>
                  {item.description && <p className={`mt-3 ${paragraph}`}>{item.description}</p>}
                  {item.tags && <ul className="mt-5 flex flex-wrap gap-2">{item.tags.map((tag) => <li key={tag} className="rounded-full border border-[#e3e0d8] bg-[#f7f6f2] px-3 py-1.5 text-[12px] text-[#5c6570]">{tag}</li>)}</ul>}
                </div>
              </article>
            ),
          }))} />
        </Container>
      </section>

      <section id="compare" className="pt-16 md:pt-[90px]">
        <Container>
          <Kicker>Design & documentation</Kicker>
          <h2 id={`${service.slug}-comparison-heading`} className={heading}>{service.comparisonTitle}</h2>
          <div className={`mb-7 mt-5 max-w-[850px] space-y-4 ${paragraph}`}>{service.comparisonIntro}</div>
          <ServiceTabs label={`${service.name} design workflow`} items={service.comparisons.map((comparison) => ({
            label: comparison.title,
            content: (
              <div role="region" aria-label={`${comparison.title} comparison cards`} tabIndex={0} className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-3 focus-visible:outline-2 focus-visible:outline-[#ed2967] md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:pb-0">
                {[comparison.left, comparison.right].map((card, index) => (
                  <figure key={card.label} className={`w-[86%] shrink-0 snap-start overflow-hidden rounded-[18px] border bg-white md:w-auto ${index === 1 ? "border-[#ed2967]" : "border-[#e3e0d8]"}`}>
                    <div className={`font-archivo border-b border-[#e3e0d8] px-6 py-4 text-[11px] font-bold uppercase tracking-[0.16em] ${index === 1 ? "text-[#ed2967]" : "text-[#5c6570]"}`}>{card.label}</div>
                    {card.imageSrc && <Drawing src={card.imageSrc} title={card.imageLabel ?? card.caption} caption={card.imageLabel} />}
                    <figcaption className={`flex min-h-[150px] items-center gap-5 p-6 text-[17px] leading-[1.7] ${index === 1 ? "font-semibold" : "text-[#5c6570]"}`}>
                      {!card.imageSrc && <FileText aria-hidden="true" className="size-8 shrink-0 stroke-1" />}{card.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            ),
          }))} />
        </Container>
      </section>

      <section className="pt-16 md:pt-[90px]">
        <Container>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
            <div><Kicker>Portfolio</Kicker><h2 className={heading}>Some of our projects</h2></div>
            <Link href="/projects" className="font-archivo inline-flex items-center gap-2 text-[13px] font-bold transition-colors hover:text-[#ed2967]">Explore More <ArrowUpRight aria-hidden="true" className="size-4" /></Link>
          </div>
          <div role="region" aria-label="Project carousel" tabIndex={0} className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-3 focus-visible:outline-2 focus-visible:outline-[#ed2967] md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
            {projects.map((project) => (
              <Link key={project.href} href={project.href} className="group w-[86%] shrink-0 snap-start overflow-hidden rounded-[18px] border border-[#e3e0d8] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0_0_0_/_0.04)] md:w-auto">
                <div className="relative aspect-[4/3] overflow-hidden"><Image src={project.image} alt={project.title} fill sizes="(max-width: 767px) 92vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" /></div>
                <div className="p-6"><p className="text-[11px] uppercase tracking-[0.1em] text-[#5c6570]">{project.category}</p><h3 className="font-archivo mt-2 text-[20px] font-bold tracking-[-0.02em]">{project.title}</h3><p className="mt-2 text-[14px] text-[#5c6570]">MEP consultancy</p></div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section id="about" className="pt-16 md:pt-[90px]">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <div><Kicker>About the service</Kicker><h2 className={heading}>{service.aboutTitle}</h2></div>
          <div className={`min-w-0 space-y-7 ${paragraph}`}>
            {service.about.map((item, index) => <div key={item.title ?? index}>{item.title && <h3 className="font-archivo mb-3 text-[20px] font-bold leading-[1.4] tracking-[-0.02em] text-[#101418]">{item.title}</h3>}<div className="space-y-4">{typeof item.text === "string" ? <p>{item.text}</p> : item.text}</div></div>)}
          </div>
        </Container>
      </section>

      <section className="pt-16 md:pt-[90px]">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <div><Kicker>Your questions answered</Kicker><h2 className={heading}>Frequently asked questions</h2><p className={`mt-5 ${paragraph}`}>Can&apos;t find an answer? <Link href="#cta" className="font-semibold text-[#101418] underline decoration-[#ed2967] underline-offset-4">Talk to an engineer.</Link></p></div>
          <div className="min-w-0 space-y-3">
            {service.faqs.map((faq) => (
              <details key={faq.question} name={`${service.slug}-faqs`} className="group rounded-[14px] border border-[#e3e0d8] bg-white">
                <summary className="font-archivo flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 rounded-[14px] px-6 py-5 text-[16px] font-bold leading-[1.6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ed2967] [&::-webkit-details-marker]:hidden">{faq.question}<ChevronDown aria-hidden="true" className="size-5 shrink-0 transition-transform group-open:rotate-180" /></summary>
                <div className={`space-y-4 px-6 pb-6 ${paragraph}`}>{typeof faq.answer === "string" ? <p>{faq.answer}</p> : faq.answer}</div>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section id="cta" className="scroll-mt-28 py-16 md:py-[90px]">
        <Container>
          <div className="rounded-[24px] bg-[#111419] p-6 text-white sm:p-10 lg:p-14">
            <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
              <div><Kicker dark>Get started</Kicker><h2 className="font-archivo text-[28px] font-bold leading-[1.15] tracking-[-0.03em] md:text-[36px]">{service.ctaTitle ?? <>We are the MEP consultants for <span className="text-[#ed2967]">speedy site execution</span> and lower project costs.</>}</h2><p className="mt-5 text-[16px] leading-[1.8] text-white/60">{service.ctaDescription ?? "Send your drawings — we'll reply with scope, timeline and fee."}</p><Link href="/contact-us" className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-white/80 transition-colors hover:text-white">Contact our team <ArrowUpRight aria-hidden="true" className="size-4" /></Link></div>
              <ResendForm formType="Service Inquiry" className="min-w-0">
                <input type="hidden" name="service" value={service.name} />
                <div className="grid gap-5 sm:grid-cols-2">
                  {[{ name: "name", label: "Name", type: "text", placeholder: "Your full name" }, { name: "email", label: "Email", type: "email", placeholder: "you@company.com" }, { name: "phone", label: "Phone", type: "tel", placeholder: "+91" }].map((field) => (
                    <label key={field.name} className={`flex min-w-0 flex-col gap-2 text-[13px] font-semibold ${field.name === "phone" ? "sm:col-span-2" : ""}`}>
                      {field.label} *
                      <input required type={field.type} name={field.name} autoComplete={field.name === "phone" ? "tel" : field.name} placeholder={field.placeholder} className="min-h-12 w-full min-w-0 rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-[14px] font-normal text-white outline-none transition focus:border-[#ed2967] focus:ring-2 focus:ring-[#ed2967]/20" />
                    </label>
                  ))}
                </div>
                <button type="submit" className={`${button} mt-6 w-full bg-white text-[#101418] hover:bg-[#ed2967] hover:text-white`}>{service.ctaText}<ArrowUpRight aria-hidden="true" className="size-4 shrink-0" /></button>
              </ResendForm>
            </div>
          </div>
          <nav aria-label="Other MEP services" className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {services.filter((item) => item.href !== `/${service.slug}`).map((item) => <Link key={item.href} href={item.href} className="inline-flex min-h-11 items-center gap-2 text-[13px] font-semibold text-[#5c6570] transition-colors hover:text-[#ed2967]">{item.title}<ArrowUpRight aria-hidden="true" className="size-3.5" /></Link>)}
          </nav>
        </Container>
      </section>
    </div>
  );
}
