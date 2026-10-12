import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function PageCta({ title = "Request a local roofing connection.", body = "Tell us what the property needs. We’ll route the request by service, location, property type, and urgency." }: { title?: string; body?: string }) {
  return (
    <section className="bg-[#d71920] text-white">
      <div className="container-shell grid gap-10 py-16 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
        <div>
          <p className="eyebrow text-white/60">Ready to start?</p>
          <h2 className="display mt-5 max-w-4xl text-4xl text-white md:text-6xl">{title}</h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75">{body}</p>
        </div>
        <div className="flex flex-col gap-3 lg:items-end">
          <Link href="/schedule-inspection" className="inline-flex items-center gap-2 bg-white px-6 py-4 text-xs font-black uppercase tracking-[0.12em] text-black transition hover:bg-black hover:text-white">Schedule inspection <ArrowRight size={16} /></Link>
          <a href={`tel:${siteConfig.phoneHref}`} className="inline-flex items-center gap-2 px-2 py-2 text-xs font-black uppercase tracking-[0.12em]"><Phone size={15} /> Call {siteConfig.phoneDisplay}</a>
        </div>
      </div>
    </section>
  );
}
