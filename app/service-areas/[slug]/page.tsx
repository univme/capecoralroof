import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, MapPin, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { PageCta } from "@/components/page-cta";
import { breadcrumbsSchema, buildMetadata, faqSchema } from "@/lib/seo";
import { getLocation, locations, services, toFaqs } from "@/lib/data";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return locations.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocation(slug);
  if (!location) return {};
  return buildMetadata({
    title: `Roofing Help in ${location.name}, Florida`,
    description: location.summary,
    path: `/service-areas/${location.slug}`,
    keywords: [`roofing ${location.name}`,`roof repair ${location.name}`,`roof replacement ${location.name}`,`${location.name} roof inspection`]
  });
}

export default async function LocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const location = getLocation(slug);
  if (!location) notFound();

  const pageUrl = `${siteConfig.url}/service-areas/${location.slug}`;
  const faqs = [
    ...toFaqs(location.faqs),
    {
      question: `Does CapeCoralRoof.com perform roofing work in ${location.name}?`,
      answer: `No. CapeCoralRoof.com submits requests to Kancor Companies that decide whether they serve ${location.name} and control their own inspections, proposals, contracts, permits, warranties, and work.`
    }
  ];

  return (
    <>
      <JsonLd data={[
        faqSchema(faqs),
        breadcrumbsSchema([
          { name:"Home", url:siteConfig.url },
          { name:"Service Areas", url:`${siteConfig.url}/service-areas` },
          { name:location.name, url:pageUrl }
        ])
      ]} />

      <section className="relative overflow-hidden bg-black py-16 text-white md:py-24">
        <div className="absolute inset-0 grid-overlay opacity-15" />
        <div className="container-shell relative">
          <Breadcrumbs items={[
            { label:"Home", href:"/" }, { label:"Service Areas", href:"/service-areas" },
            { label:location.name, href:`/service-areas/${location.slug}` }
          ]} />
          <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
            <div>
              <p className="eyebrow text-[#ff4a50]">{location.county} · {location.zone}</p>
              <h1 className="display mt-5 text-6xl text-white md:text-8xl">Roofing help in {location.name}.</h1>
              <p className="mt-7 max-w-2xl text-base leading-8 text-white/60">{location.summary}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/schedule-inspection" className="btn-primary">Schedule inspection <ArrowRight size={16} /></Link>
                <a href={`tel:${siteConfig.phoneHref}`} className="btn-secondary"><Phone size={15} /> Call now</a>
              </div>
            </div>
            <div className="border border-white/15 bg-white/[.035] p-7">
              <div className="flex items-center gap-3"><MapPin className="text-[#ff343b]" /><p className="text-xs font-black uppercase tracking-[0.14em]">Local service context</p></div>
              <p className="mt-5 text-base leading-8 text-white/75">Requests from {location.name} are qualified by service, roof system, property type, ZIP code, timing, and urgency before contractor availability is confirmed.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="container-shell grid gap-14 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-[#d71920]">Roofing conditions</p>
            <h2 className="display mt-5 text-5xl">What shapes projects in {location.name}.</h2>
            <div className="mt-9 grid gap-3">
              {location.context.map((item) => <div key={item} className="flex items-center gap-3 border-b border-black/15 py-4 text-sm font-bold"><Check size={15} className="text-[#d71920]" />{item}</div>)}
            </div>
          </div>
          <div className="bg-[#f1f1ee] p-8 md:p-10">
            <p className="eyebrow text-[#d71920]">Communities + corridors</p>
            <div className="mt-7 grid grid-cols-2 gap-3">
              {location.neighborhoods.map((area) => <div key={area} className="border border-black/10 bg-white p-4 text-sm font-black tracking-[-0.02em]">{area}</div>)}
            </div>
            <p className="mt-7 text-xs leading-6 text-black/45">These references describe geographic context and do not imply an office, completed projects, or guaranteed availability in each neighborhood.</p>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f7f5] py-20 md:py-28">
        <div className="container-shell">
          <p className="eyebrow text-[#d71920]">Popular request paths</p>
          <h2 className="display mt-5 max-w-3xl text-5xl">Choose the closest starting point.</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {services.slice(0,8).map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="group min-h-[210px] border border-black/10 bg-white p-6 transition hover:border-[#d71920]">
                <p className="text-lg font-black tracking-[-0.04em]">{service.short}</p>
                <p className="mt-3 text-xs leading-6 text-black/50">{service.summary}</p>
                <ArrowRight size={16} className="mt-7 text-[#d71920] transition group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="container-shell grid gap-14 lg:grid-cols-[.7fr_1.3fr]">
          <div><p className="eyebrow text-[#d71920]">{location.name} FAQ</p><h2 className="display mt-5 text-5xl">Local questions, direct answers.</h2></div>
          <FaqList faqs={faqs} />
        </div>
      </section>
      <PageCta title={`Request roofing help in ${location.name}.`} />
    </>
  );
}
