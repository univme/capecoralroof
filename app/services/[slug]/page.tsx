import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { PageCta } from "@/components/page-cta";
import { breadcrumbsSchema, buildMetadata, faqSchema } from "@/lib/seo";
import { getService, services, toFaqs } from "@/lib/data";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return buildMetadata({
    title: `${service.title} in Cape Coral & Southwest Florida`,
    description: service.summary,
    path: `/services/${service.slug}`,
    keywords: [service.title, `${service.title} Cape Coral`, `${service.title} Southwest Florida`, "roofing contractor matching"]
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const faqs = toFaqs(service.faqs);
  const pageUrl = `${siteConfig.url}/services/${service.slug}`;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    url: pageUrl,
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: siteConfig.areas,
    serviceType: `${service.title} contractor matching`
  };
  const process = [
    "Describe the property, roof condition, and timing.",
    "Receive contact from an available participating professional.",
    "Schedule an on-site evaluation when appropriate.",
    "Review findings, scope options, timing, and contractor terms.",
    "Choose whether to proceed directly with the Kancor Companies."
  ];

  return (
    <>
      <JsonLd data={[
        serviceSchema,
        faqSchema(faqs),
        breadcrumbsSchema([
          { name:"Home", url:siteConfig.url },
          { name:"Services", url:`${siteConfig.url}/services` },
          { name:service.title, url:pageUrl }
        ])
      ]} />

      <section className="relative overflow-hidden bg-black py-14 text-white md:py-20">
        <div className="absolute inset-0 grid-overlay opacity-15" />
        <div className="container-shell relative">
          <Breadcrumbs items={[
            { label:"Home", href:"/" }, { label:"Services", href:"/services" },
            { label:service.short, href:`/services/${service.slug}` }
          ]} />
          <div className="mt-14 grid gap-12 lg:grid-cols-[1.08fr_.92fr] lg:items-end">
            <div>
              <p className="eyebrow text-[#ff4a50]">{service.kicker}</p>
              <h1 className="display mt-5 text-6xl text-white md:text-8xl">{service.title}</h1>
              <p className="mt-7 max-w-2xl text-base leading-8 text-white/60">{service.summary}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/schedule-inspection" className="btn-primary">Schedule inspection <ArrowRight size={16} /></Link>
                <a href={`tel:${siteConfig.phoneHref}`} className="btn-secondary"><Phone size={15} /> Call now</a>
              </div>
            </div>
            <div className="border border-white/15 bg-white/[.035] p-7">
              <p className="eyebrow text-white/35">Direct answer</p>
              <p className="mt-5 text-base font-semibold leading-8 text-white/80">{service.answer}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="container-shell grid gap-14 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-[#d71920]">When to request help</p>
            <h2 className="display mt-5 text-5xl">Conditions worth evaluating.</h2>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {service.signs.map((sign) => <div key={sign} className="flex items-center gap-3 border-b border-black/15 py-4 text-sm font-bold"><Check size={15} className="text-[#d71920]" />{sign}</div>)}
            </div>
          </div>
          <div className="bg-[#f1f1ee] p-8 md:p-10">
            <p className="eyebrow text-[#d71920]">Platform role</p>
            <p className="mt-5 text-2xl font-black leading-9 tracking-[-0.04em]">A qualified request—not a fabricated contractor claim.</p>
            <div className="mt-7 grid gap-3">
              {["Route by ZIP code and service","Identify residential or commercial fit","Capture urgency and known conditions","Connect with independent providers","Keep contract responsibility clear"].map((benefit) => (
                <p key={benefit} className="flex items-start gap-3 text-sm leading-7 text-black/60"><span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#d71920]" />{benefit}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#d71920] text-white">
        <div className="container-shell grid lg:grid-cols-[.65fr_1.35fr]">
          <div className="py-20 lg:border-r lg:border-white/20 lg:pr-12">
            <p className="eyebrow text-white/55">The process</p>
            <h2 className="display mt-5 text-5xl text-white">From request to contractor decision.</h2>
          </div>
          <div className="py-10 lg:py-20 lg:pl-12">
            {process.map((step,index) => (
              <div key={step} className="grid grid-cols-[44px_1fr] gap-5 border-b border-white/20 py-6 first:pt-0 last:border-b-0">
                <span className="text-xs font-black text-white/40">{String(index+1).padStart(2,"0")}</span>
                <p className="text-base font-bold leading-7">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f7f5] py-20 md:py-28">
        <div className="container-shell grid gap-14 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <p className="eyebrow text-[#d71920]">Systems + scope</p>
            <h2 className="display mt-5 text-5xl">Discuss the complete solution.</h2>
            <p className="mt-6 text-sm leading-7 text-black/55">The selected contractor should explain why a system or scope is suitable, what is included, what remains unknown, and who owns each responsibility.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {service.systems.map((system,index) => (
              <div key={system} className="min-h-[130px] border border-black/10 bg-white p-6">
                <p className="text-[10px] font-black tracking-[0.2em] text-[#d71920]">{String(index+1).padStart(2,"0")}</p>
                <p className="mt-6 text-lg font-black tracking-[-0.03em]">{system}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="container-shell grid gap-14 lg:grid-cols-[.7fr_1.3fr]">
          <div><p className="eyebrow text-[#d71920]">Questions answered</p><h2 className="display mt-5 text-5xl">{service.title} FAQ.</h2></div>
          <FaqList faqs={faqs} />
        </div>
      </section>
      <PageCta title={`Start a ${service.short.toLowerCase()} request.`} />
    </>
  );
}
