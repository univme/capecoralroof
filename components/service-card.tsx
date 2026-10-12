import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { RoofingService } from "@/lib/types";

export function ServiceCard({ service, index }: { service: RoofingService; index: number }) {
  return (
    <Link href={`/services/${service.slug}`} className="service-card group">
      <div className="flex items-start justify-between">
        <span className="text-[10px] font-black tracking-[0.2em] text-black/25">{String(index + 1).padStart(2, "0")}</span>
        <ArrowUpRight size={18} className="text-black/25 transition group-hover:text-[#d71920]" />
      </div>
      <h3 className="mt-10 text-2xl font-black tracking-[-0.04em] text-black">{service.short}</h3>
      <p className="mt-3 text-sm leading-7 text-black/55">{service.summary}</p>
      <div className="mt-8 h-0.5 w-10 bg-[#d71920] transition-all group-hover:w-20" />
    </Link>
  );
}
