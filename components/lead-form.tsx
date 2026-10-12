"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { services } from "@/lib/data";

type Status = "idle" | "loading" | "success" | "error";

export function LeadForm({ compact = false, heading = "Request a roofing consultation", dark = false }: { compact?: boolean; heading?: string; dark?: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [startedAt] = useState(() => Date.now());

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, startedAt })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to submit.");
      setStatus("success");
      setMessage("Your request was delivered for Kancor Companies follow-up.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to submit. Please call instead.");
    }
  }

  if (status === "success") {
    return (
      <div className={`lead-card ${dark ? "lead-card-dark" : ""}`}>
        <CheckCircle2 size={42} className="text-[#d71920]" />
        <h3 className="mt-5 text-2xl font-black tracking-[-0.04em]">Request received.</h3>
        <p className={`mt-3 text-sm leading-7 ${dark ? "text-white/60" : "text-black/60"}`}>{message}</p>
      </div>
    );
  }

  const control = dark ? "form-control form-control-dark" : "form-control";

  return (
    <form onSubmit={handleSubmit} className={`lead-card ${dark ? "lead-card-dark" : ""}`}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className={`text-[10px] font-black uppercase tracking-[0.2em] ${dark ? "text-[#ff4a50]" : "text-[#d71920]"}`}>Contact Kancor Companies</p>
          <h3 className={`mt-2 text-2xl font-black tracking-[-0.04em] ${dark ? "text-white" : "text-black"}`}>{heading}</h3>
        </div>
        <ShieldCheck className={dark ? "text-white/30" : "text-black/20"} />
      </div>
      <div className={`mt-6 grid gap-3 ${compact ? "" : "md:grid-cols-2"}`}>
        <label className={compact ? "" : "md:col-span-2"}>
          <span className="sr-only">Service needed</span>
          <select name="service" className={control} required defaultValue="">
            <option value="" disabled>What do you need?</option>
            {services.slice(0, 17).map((service) => <option key={service.slug} value={service.title}>{service.title}</option>)}
            <option value="Other">Other / Not sure</option>
          </select>
        </label>
        <label><span className="sr-only">Property ZIP</span><input name="zip" className={control} inputMode="numeric" autoComplete="postal-code" placeholder="Property ZIP" pattern="[0-9]{5}" required /></label>
        <label>
          <span className="sr-only">Property type</span>
          <select name="propertyType" className={control} required defaultValue="">
            <option value="" disabled>Property type</option>
            <option>Residential</option><option>Commercial</option><option>HOA / Multifamily</option>
            <option>Builder / New construction</option><option>Government / Institutional</option>
          </select>
        </label>
        <label><span className="sr-only">Full name</span><input name="name" className={control} autoComplete="name" placeholder="Full name" required /></label>
        <label><span className="sr-only">Phone number</span><input name="phone" className={control} autoComplete="tel" inputMode="tel" placeholder="Phone number" required /></label>
        {!compact && <>
          <label className="md:col-span-2"><span className="sr-only">Email</span><input name="email" type="email" className={control} autoComplete="email" placeholder="Email address" /></label>
          <label className="md:col-span-2"><span className="sr-only">Project details</span><textarea name="details" rows={3} className={control} placeholder="Active leak, roof type, timing, or other details" /></label>
        </>}
      </div>
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <label className={`mt-4 flex items-start gap-3 text-[10px] leading-5 ${dark ? "text-white/45" : "text-black/50"}`}>
        <input name="consent" type="checkbox" value="yes" className="mt-1 accent-[#d71920]" required />
        <span>I agree that CapeCoralRoof.com and participating contractors may contact me by call or text about this request, including through automated technology. Consent is not a condition of purchase. Message/data rates may apply.</span>
      </label>
      <button type="submit" disabled={status === "loading"} className="btn-primary mt-5 w-full justify-center disabled:opacity-60">
        {status === "loading" ? <Loader2 size={17} className="animate-spin" /> : <>Request inspection <ArrowRight size={17} /></>}
      </button>
      {status === "error" && <p className="mt-3 text-xs font-bold text-[#ff4a50]">{message}</p>}
      <p className={`mt-4 text-[10px] leading-5 ${dark ? "text-white/35" : "text-black/40"}`}>Services, estimates, financing, contracts, permits, warranties, and work are provided by independent participating contractors.</p>
    </form>
  );
}
