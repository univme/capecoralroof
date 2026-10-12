import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { PageCta } from "@/components/page-cta";
import { SectionHeading } from "@/components/section-heading";
import { locations } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Roofing Service Areas",
  description: "Explore roofing inquiry service areas across Cape Coral, Fort Myers, Naples, Charlotte County, coastal islands, and Southwest Florida.",
  path: "/service-areas"
});

export default function ServiceAreasPage() {
  return (
    <>
      <section className="bg-black py-20 text-white md:py-28">
        <div className="container-shell">
          <p className="eyebrow text-[#ff4a50]">Southwest Florida coverage</p>
          <h1 className="display mt-6 max-w-5xl text-6xl text-white md:text-8xl">Local context at every ZIP code.</h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-white/60">Submit a request across the regional network. Participating contractors confirm exact coverage, service fit, scheduling, and terms.</p>
        </div>
      </section>
      <section className="bg-[#f7f7f5] py-24">
        <div className="container-shell">
          <SectionHeading eyebrow="Coverage directory" title={`${locations.length} priority communities.`} body="Each page adds property, roof-system, access, coastal, storm, and market context." />
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {locations.map((location,index) => (
              <Link key={location.slug} href={`/service-areas/${location.slug}`} className="group min-h-[290px] border border-black/10 bg-white p-7 transition hover:-translate-y-1 hover:border-[#d71920]">
                <div className="flex items-center justify-between"><MapPin size={20} className="text-[#d71920]" /><ArrowUpRight size={18} className="text-black/25 group-hover:text-[#d71920]" /></div>
                <p className="mt-10 text-[10px] font-black uppercase tracking-[0.18em] text-black/35">{location.county} · {location.zone}</p>
                <h2 className="mt-3 text-3xl font-black tracking-[-0.05em]">{location.name}</h2>
                <p className="mt-4 text-sm leading-7 text-black/55">{location.summary}</p>
                <p className="mt-6 text-[10px] font-black tracking-[0.2em] text-[#d71920]">{String(index+1).padStart(2,"0")}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <PageCta />
    </>
  );
}
