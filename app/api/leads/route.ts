import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

type LeadPayload = {
  service?: string; zip?: string; propertyType?: string; name?: string; phone?: string;
  email?: string; details?: string; consent?: string; website?: string; startedAt?: number;
};

const clean = (value: unknown, max = 500) => typeof value === "string" ? value.trim().slice(0,max) : "";

export async function POST(request: NextRequest) {
  let body: LeadPayload;
  try { body = await request.json(); }
  catch { return NextResponse.json({ error:"Invalid request." }, { status:400 }); }

  if (body.website) return NextResponse.json({ ok:true });
  if (typeof body.startedAt === "number" && Date.now() - body.startedAt < 1800) {
    return NextResponse.json({ error:"Please wait a moment and submit again." }, { status:429 });
  }

  const lead = {
    service:clean(body.service,120), zip:clean(body.zip,10), propertyType:clean(body.propertyType,80),
    name:clean(body.name,120), phone:clean(body.phone,40), email:clean(body.email,160),
    details:clean(body.details,1500), consent:body.consent === "yes",
    submittedAt:new Date().toISOString(), sourcePath:request.headers.get("referer") || ""
  };

  if (!lead.service || !/^\d{5}$/.test(lead.zip) || !lead.name || !lead.phone || !lead.consent) {
    return NextResponse.json({ error:"Please complete the required fields and consent." }, { status:422 });
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) return NextResponse.json({ error:"Online requests are unavailable. Please call (239) 416-3999." },{status:503});
  if (webhook) {
    try {
      const response = await fetch(webhook, {
        method:"POST",
        headers:{
          "Content-Type":"application/json",
          ...(process.env.LEAD_WEBHOOK_SECRET ? { Authorization:`Bearer ${process.env.LEAD_WEBHOOK_SECRET}` } : {})
        },
        body:JSON.stringify(lead),
        signal:AbortSignal.timeout(8000)
      });
      if (!response.ok) throw new Error("Webhook rejected lead");
    } catch {
      return NextResponse.json({ error:"The request could not be delivered. Please call instead." }, { status:502 });
    }
  }

  return NextResponse.json({ ok:true });
}
