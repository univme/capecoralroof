import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check, Mail, Phone, ShieldAlert } from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { PageCta } from "@/components/page-cta";
import { buildMetadata } from "@/lib/seo";
import { getStaticPage, staticPages } from "@/lib/static-pages";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return staticPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getStaticPage(slug);
  if (!page) return {};
  return buildMetadata({ title: page.slug === "about" ? "About Cape Coral Roof" : page.title, description: page.description, path: `/${page.slug}` });
}

export default async function StaticPageRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getStaticPage(slug);
  if (!page) notFound();

  if (page.variant === "form") {
    return (
      <section className="relative overflow-hidden bg-black py-16 text-white md:py-24">
        <div className="absolute inset-0 grid-overlay opacity-15" />
        <div className="container-shell relative grid gap-14 lg:grid-cols-[.85fr_1.15fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow text-[#ff4a50]">{page.eyebrow}</p>
            <h1 className="display mt-5 text-6xl text-white md:text-8xl">{page.title}</h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/60">{page.intro}</p>
            <div className="mt-10 grid gap-4">
              {["No obligation to hire","Independent local contractor contact","Residential and commercial requests","Storm and insurance-related intake","Financing interest can be discussed"].map((item) => (
                <p key={item} className="flex items-center gap-3 text-sm font-bold text-white/70"><Check size={15} className="text-[#ff343b]" />{item}</p>
              ))}
            </div>
            <a href={`tel:${siteConfig.phoneHref}`} className="mt-10 inline-flex items-center gap-2 text-sm font-black"><Phone size={17} className="text-[#ff343b]" />Prefer to call? {siteConfig.phoneDisplay}</a>
          </div>
          <LeadForm dark heading="Tell us about the roof" />
        </div>
      </section>
    );
  }

  if (page.variant === "contact") {
    return (
      <section className="bg-[#f7f7f5] py-20 md:py-28">
        <div className="container-shell grid gap-14 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <p className="eyebrow text-[#d71920]">{page.eyebrow}</p>
            <h1 className="display mt-5 text-6xl md:text-8xl">{page.title}</h1>
            <p className="mt-7 text-base leading-8 text-black/60">{page.intro}</p>
            <div className="mt-10 grid gap-4">
              <a href={`tel:${siteConfig.phoneHref}`} className="flex items-center gap-3 text-sm font-black"><Phone size={18} className="text-[#d71920]" />{siteConfig.phoneDisplay}</a>
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 text-sm font-black"><Mail size={18} className="text-[#d71920]" />{siteConfig.email}</a>
            </div>
            <p className="mt-10 border-l-2 border-[#d71920] pl-4 text-xs leading-6 text-black/45">Office address, legal entity, final phone routing, support hours, and escalation contacts remain launch placeholders.</p>
          </div>
          <LeadForm heading="Send a roofing request" />
        </div>
      </section>
    );
  }

  if (page.variant === "commercial") {
    return (
      <>
        <section className="bg-black py-16 text-white md:py-24">
          <div className="container-shell grid gap-14 lg:grid-cols-[1fr_.75fr] lg:items-center">
            <div>
              <p className="eyebrow text-[#ff4a50]">{page.eyebrow}</p>
              <h1 className="display mt-5 text-6xl text-white md:text-8xl">{page.title}</h1>
              <p className="mt-7 max-w-2xl text-base leading-8 text-white/60">{page.intro}</p>
              <Link href="/schedule-inspection" className="btn-primary mt-8">Submit commercial request <ArrowRight size={16} /></Link>
            </div>
            <LeadForm compact dark heading="Commercial request" />
          </div>
        </section>
        <section className="bg-[#f7f7f5] py-24">
          <div className="container-shell grid gap-4 md:grid-cols-3">
            {page.sections.map((section,index) => (
              <div key={section.heading} className="min-h-[360px] border border-black/10 bg-white p-8">
                <p className="text-[10px] font-black tracking-[.2em] text-[#d71920]">{String(index+1).padStart(2,"0")}</p>
                <h2 className="mt-16 text-3xl font-black tracking-[-.05em]">{section.heading}</h2>
                <p className="mt-5 text-sm leading-7 text-black/55">{section.body}</p>
                {section.bullets && <div className="mt-6 grid gap-3">{section.bullets.map((item) => <p key={item} className="flex items-center gap-2 text-xs font-bold text-black/60"><Check size={13} className="text-[#d71920]" />{item}</p>)}</div>}
              </div>
            ))}
          </div>
        </section>
      </>
    );
  }

  const legal = page.variant === "legal";

  return (
    <>
      <section className={`${legal ? "bg-white text-black" : "bg-black text-white"} py-20 md:py-28`}>
        <div className="container-shell max-w-5xl">
          <p className={`eyebrow ${legal ? "text-[#d71920]" : "text-[#ff4a50]"}`}>{page.eyebrow}</p>
          <h1 className={`display mt-6 text-6xl md:text-8xl ${legal ? "text-black" : "text-white"}`}>{page.title}</h1>
          <p className={`mt-7 max-w-3xl text-base leading-8 ${legal ? "text-black/60" : "text-white/60"}`}>{page.intro}</p>
          {legal && <div className="mt-8 flex items-center gap-3 border border-[#d71920]/25 bg-[#fff4f4] p-4 text-xs font-bold text-[#8f1116]"><ShieldAlert size={18} />Attorney review required before production launch.</div>}
        </div>
      </section>

      <section className={`${legal ? "bg-white pt-0" : "bg-[#f7f7f5]"} pb-24`}>
        <div className={`container-shell ${legal ? "max-w-4xl" : ""}`}>
          <div className={`grid gap-4 ${legal ? "" : "md:grid-cols-2 lg:grid-cols-3"}`}>
            {page.sections.map((section,index) => (
              <article key={section.heading} className={legal ? "border-t border-black/15 py-10" : "min-h-[340px] border border-black/10 bg-white p-8"}>
                {!legal && <p className="text-[10px] font-black tracking-[.2em] text-[#d71920]">{String(index+1).padStart(2,"0")}</p>}
                <h2 className={`${legal ? "text-2xl" : "mt-16 text-3xl"} font-black tracking-[-.05em]`}>{section.heading}</h2>
                <p className="mt-5 text-sm leading-8 text-black/60">{section.body}</p>
                {section.bullets && <div className="mt-6 grid gap-3">{section.bullets.map((item) => <p key={item} className="flex items-start gap-3 text-sm leading-6 text-black/60"><Check size={14} className="mt-1 shrink-0 text-[#d71920]" />{item}</p>)}</div>}
              </article>
            ))}
          </div>
          {legal && <p className="mt-10 border-l-2 border-[#d71920] pl-4 text-xs leading-6 text-black/45">This is a structured placeholder, not legal advice. Obtain counsel approval with the final legal entity, lead-sharing model, contractor agreement, financing program, analytics, call flows, and marketing channels.</p>}
        </div>
      </section>
      {!legal && <PageCta />}
    </>
  );
}
