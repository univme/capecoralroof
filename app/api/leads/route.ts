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

  // Send only to the approved Kancor lead inbox. Credentials stay server-side.
  const recipient = "Ori@Kancor-Companies.com";
  const resendKey = process.env.RESEND_API_KEY;
  const sender = process.env.LEAD_FROM_EMAIL;
  const webhook = process.env.LEAD_WEBHOOK_URL;

  try {
    if (resendKey && sender) {
      const message = [
        "New Cape Coral Roof lead",
        `Name: ${lead.name}`,
        `Phone: ${lead.phone}`,
        `Email: ${lead.email || "Not provided"}`,
        `Service: ${lead.service}`,
        `Property type: ${lead.propertyType || "Not provided"}`,
        `ZIP: ${lead.zip}`,
        `Details: ${lead.details || "Not provided"}`,
        `Submitted: ${lead.submittedAt}`,
        `Source: ${lead.sourcePath}`,
      ].join("\n");
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: sender,
          to: [recipient],
          subject: `Cape Coral Roof lead — ${lead.service}`,
          text: message,
          ...(lead.email ? { reply_to: lead.email } : {}),
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) throw new Error("Email provider rejected submission");
    } else if (webhook) {
      const response = await fetch(webhook, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(process.env.LEAD_WEBHOOK_SECRET ? { Authorization: `Bearer ${process.env.LEAD_WEBHOOK_SECRET}` } : {})
        },
        body: JSON.stringify({ ...lead, notifyEmail: recipient }),
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) throw new Error("Webhook rejected submission");
    } else {
      return NextResponse.json({ error: "Online requests are unavailable. Please call (239) 416-3999." }, { status: 503 });
    }
  } catch {
    return NextResponse.json({ error: "The request could not be delivered. Please call (239) 416-3999 instead." }, { status: 502 });
  }

  return NextResponse.json({ ok:true });
}
