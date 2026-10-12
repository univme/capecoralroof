import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { PageCta } from "@/components/page-cta";
import { services } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Roofing Services",
  description: "Explore roof repair, replacement, inspection, storm damage, metal, tile, shingle, flat, commercial, maintenance, and general-contractor request pathways across Southwest Florida.",
  path: "/services"
});

export default function ServicesPage() {
  return (
    <>
      <section className="bg-black py-20 text-white md:py-28">
        <div className="container-shell">
          <p className="eyebrow text-[#ff4a50]">Service architecture</p>
          <h1 className="display mt-6 max-w-5xl text-6xl text-white md:text-8xl">Roofing help organized around the property.</h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-white/60">Choose the closest service path. A Kancor Companies will confirm fit, availability, inspection terms, and scope.</p>
        </div>
      </section>
      <section className="bg-[#f7f7f5] py-24">
        <div className="container-shell">
          <SectionHeading eyebrow="All services" title={`${services.length} ways to start the right conversation.`} />
          <div className="mt-16 grid gap-x-8 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service,index) => <ServiceCard key={service.slug} service={service} index={index} />)}
          </div>
        </div>
      </section>
      <PageCta />
    </>
  );
}
