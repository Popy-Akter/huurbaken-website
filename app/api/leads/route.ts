import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const required = ["name", "email", "phone", "property", "city"];
    if (required.some((key) => !String(data[key] ?? "").trim()) || data.consent !== true) {
      return NextResponse.json({ error: "Please complete all required fields and consent." }, { status: 400 });
    }
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.LEAD_EMAIL_TO;
    const from = process.env.RESEND_FROM_EMAIL;
    if (!apiKey || !to || !from) {
      return NextResponse.json({
        error: "The enquiry endpoint is not configured yet. Please contact the website administrator."
      }, { status: 503 });
    }
    const email = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: "New Huurbaken property enquiry",
        text: [
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          `Phone: ${data.phone}`,
          `Property type: ${data.property}`,
          `City / postcode: ${data.city}`,
          `Message: ${data.message || "—"}`
        ].join("\n")
      })
    });
    if (!email.ok) {
      return NextResponse.json({ error: "We could not send your enquiry right now. Please try again later." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request. Please try again." }, { status: 400 });
  }
}
