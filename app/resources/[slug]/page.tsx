import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalendarDays, Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { PageCta } from "@/components/page-cta";
import { breadcrumbsSchema, buildMetadata, faqSchema } from "@/lib/seo";
import { getResource, resources, toFaqs } from "@/lib/data";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return resources.map((resource) => ({ slug: resource.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource) return {};
  return buildMetadata({ title:resource.title, description:resource.description, path:`/resources/${resource.slug}` });
}

export default async function ResourcePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource) notFound();
  const faqs = toFaqs(resource.faqs);
  const pageUrl = `${siteConfig.url}/resources/${resource.slug}`;
  const updated = "2026-07-11";
  const articleSchema = {
    "@context":"https://schema.org",
    "@type":"Article",
    headline:resource.title,
    description:resource.description,
    datePublished:updated,
    dateModified:updated,
    mainEntityOfPage:pageUrl,
    author:{ "@id":`${siteConfig.url}/#organization` },
    publisher:{ "@id":`${siteConfig.url}/#organization` },
    inLanguage:"en-US"
  };

  return (
    <>
      <JsonLd data={[
        articleSchema,
        faqSchema(faqs),
        breadcrumbsSchema([
          { name:"Home", url:siteConfig.url }, { name:"Resources", url:`${siteConfig.url}/resources` }, { name:resource.title, url:pageUrl }
        ])
      ]} />
      <article>
        <header className="bg-black py-16 text-white md:py-24">
          <div className="container-shell">
            <Breadcrumbs items={[{ label:"Home", href:"/" },{ label:"Resources", href:"/resources" },{ label:resource.category, href:`/resources/${resource.slug}` }]} />
            <p className="eyebrow mt-14 text-[#ff4a50]">{resource.category}</p>
            <h1 className="display mt-5 max-w-5xl text-6xl text-white md:text-8xl">{resource.title}</h1>
            <p className="mt-7 max-w-3xl text-base leading-8 text-white/60">{resource.description}</p>
            <div className="mt-8 flex flex-wrap gap-6 text-[10px] font-black uppercase tracking-[0.14em] text-white/40">
              <span className="flex items-center gap-2"><Clock size={14} />{resource.readTime}</span>
              <span className="flex items-center gap-2"><CalendarDays size={14} />Reviewed July 11, 2026</span>
            </div>
          </div>
        </header>
        <div className="bg-white py-20 md:py-28">
          <div className="container-shell grid gap-14 lg:grid-cols-[.35fr_.65fr]">
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <p className="eyebrow text-[#d71920]">Direct answer</p>
              <p className="mt-5 text-xl font-black leading-8 tracking-[-0.03em]">{resource.intro}</p>
              <p className="mt-6 border-l-2 border-[#d71920] pl-4 text-xs leading-6 text-black/45">Educational information only. Project, code, contract, insurance, financing, and legal decisions require qualified parties and property-specific review.</p>
            </aside>
            <div className="article-copy">
              {resource.sections.map(([heading,paragraph,bullets],index) => (
                <section key={heading} className="border-t border-black/15 py-10 first:border-t-0 first:pt-0">
                  <p className="eyebrow text-[#d71920]">Section {String(index+1).padStart(2,"0")}</p>
                  <h2 className="mt-4 text-3xl font-black tracking-[-0.05em]">{heading}</h2>
                  <p>{paragraph}</p>
                  {bullets.length > 0 && <ul>{bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
                </section>
              ))}
              <section className="border-t border-black/15 pt-10">
                <p className="eyebrow text-[#d71920]">Frequently asked</p>
                <h2 className="mt-4 text-3xl font-black tracking-[-0.05em]">Questions about this guide.</h2>
                <div className="mt-8"><FaqList faqs={faqs} /></div>
              </section>
            </div>
          </div>
        </div>
      </article>
      <PageCta />
    </>
  );
}
