import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";
import { escapeHtml } from "@/lib/html";
import { isRateLimited } from "@/lib/rate-limit";

export async function POST(request: Request) {
    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }

    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid input" }, { status: 400 });
    }

    const { name, email, message, website } = parsed.data;

    // Honeypot filled: pretend success so bots learn nothing.
    if (website) return NextResponse.json({ ok: true });

    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    if (isRateLimited(ip)) {
        return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;

    // Fail loudly instead of telling a visitor their message was sent when it was not.
    if (!apiKey || !to) {
        console.error("Contact form is not configured: set RESEND_API_KEY and CONTACT_TO_EMAIL.");
        return NextResponse.json({ error: "Contact form is not configured" }, { status: 503 });
    }

    const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
            to: [to],
            reply_to: email,
            subject: `Portfolio contact: ${name}`,
            html:
                `<p><strong>Name:</strong> ${escapeHtml(name)}</p>` +
                `<p><strong>Email:</strong> ${escapeHtml(email)}</p>` +
                (message ? `<p><strong>Message:</strong></p><p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>` : ""),
        }),
    });

    if (!response.ok) {
        console.error("Resend request failed with status", response.status);
        return NextResponse.json({ error: "Failed to send message" }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
}
