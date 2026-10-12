import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { PageCta } from "@/components/page-cta";
import { SectionHeading } from "@/components/section-heading";
import { resources } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Roofing Resource Center",
  description: "Read practical Southwest Florida roofing guides covering replacement, repairs, materials, storm damage, inspections, and financing.",
  path: "/resources"
});

export default function ResourcesPage() {
  return (
    <>
      <section className="bg-black py-20 text-white md:py-28">
        <div className="container-shell">
          <p className="eyebrow text-[#ff4a50]">Roofing resource center</p>
          <h1 className="display mt-6 max-w-5xl text-6xl text-white md:text-8xl">Useful answers before the estimate.</h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-white/60">Decision-oriented content for property owners, managers, associations, builders, and commercial stakeholders.</p>
        </div>
      </section>
      <section className="bg-[#f7f7f5] py-24">
        <div className="container-shell">
          <SectionHeading eyebrow="Guides + checklists" title="Understand the options. Ask better questions." />
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {resources.map((resource,index) => (
              <Link key={resource.slug} href={`/resources/${resource.slug}`} className="group min-h-[390px] border border-black/10 bg-white p-7 transition hover:-translate-y-1 hover:border-[#d71920]">
                <div className="flex items-center justify-between"><p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#d71920]">{resource.category}</p><ArrowUpRight size={18} className="text-black/25 group-hover:text-[#d71920]" /></div>
                <p className="display mt-14 text-7xl text-black/[.06]">{String(index+1).padStart(2,"0")}</p>
                <h2 className="mt-4 text-2xl font-black tracking-[-0.05em]">{resource.title}</h2>
                <p className="mt-3 text-sm leading-7 text-black/55">{resource.description}</p>
                <p className="mt-7 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.14em] text-black/35"><Clock size={13} />{resource.readTime}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <PageCta />
    </>
  );
}
