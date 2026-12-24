import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Container } from "@/components/common/container";

const locations = [
  {
    title: "MEP Consultants in Delhi NCR",
    subtitle: "Delhi, Gurugram & Noida",
    href: "/location/delhi",
  },
  {
    title: "MEP Consultants in Mumbai",
    subtitle: "Offices, High-Rise & Hospitals",
    href: "/location/mumbai",
  },
  {
    title: "MEP Consultants in Bangalore",
    subtitle: "Bengaluru · IT Campuses & Residential",
    href: "/location/bangalore",
  },
  {
    title: "MEP Consultants in Hyderabad",
    subtitle: "IT Parks, Pharma Labs & Commercial",
    href: "/location/hyderabad",
  },
  {
    title: "MEP Consultants in Chennai",
    subtitle: "Coastal, Industrial & Commercial",
    href: "/location/chennai",
  },
  {
    title: "MEP Consultants in Ahmedabad",
    subtitle: "Commercial, Industrial & Residential",
    href: "/location/ahmedabad",
  },
];

export function LocationsSection() {
  return (
    <section className="pb-[110px] max-[760px]:pb-16">
      <Container>
        <div className="mb-7 sm:mb-10">
          <div className="font-archivo flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-[#5c6570] before:h-0.5 before:w-[26px] before:bg-[#ed2967]">
            Our Presence
          </div>
          <h2 className="font-archivo mt-4 text-[28px] font-bold leading-[1.08] tracking-[-0.03em] sm:mt-5 sm:text-[36px] md:text-[44px]">
        MEP Engineering Consultants in India

          </h2>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#5c6570] sm:text-base">
            Shreshtha Consultants is an MEP engineering firm with 25+ years of experience in HVAC, electrical, plumbing and fire protection design across India.
          </p>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {locations.map((loc) => (
            <Link
              key={loc.href}
              href={loc.href}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-[#e3e0d8] bg-white p-4 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#ed2967]/40 hover:shadow-[0_12px_30px_rgb(16_20_24_/_0.06)] sm:gap-4 sm:rounded-[18px] sm:p-6"
            >
              <div className="flex min-w-0 items-start gap-3 sm:gap-3.5">
                <span className="mt-0.5 grid size-9 flex-none place-items-center rounded-xl bg-[#101418] text-[#ed2967] transition-colors duration-200 group-hover:bg-[#ed2967] group-hover:text-white sm:size-10">
                  <MapPin className="size-4 sm:size-[18px]" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-archivo text-[15.5px] font-bold leading-snug text-[#101418] transition-colors duration-200 group-hover:text-[#ed2967] sm:text-[17px]">
                    {loc.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#5c6570] sm:mt-1">{loc.subtitle}</p>
                </div>
              </div>

              <ArrowUpRight className="size-[18px] flex-none text-[#5c6570] transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ed2967] sm:size-5" />
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
