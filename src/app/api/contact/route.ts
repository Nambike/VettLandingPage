import { NextResponse } from "next/server";
import { sendEmail, escapeHtml } from "@/lib/email";
import { verifyTurnstileToken, getClientIp } from "@/lib/turnstile";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONTACT_FROM_EMAIL = "notifications@joinvett.com";
const CONTACT_TO_EMAIL = "hello@joinvett.com";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name =
      typeof body?.name === "string"
        ? body.name.replace(/[\r\n]+/g, " ").trim()
        : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const gender = typeof body?.gender === "string" ? body.gender.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    const turnstileToken =
      typeof body?.turnstileToken === "string" ? body.turnstileToken.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (!EMAIL_PATTERN.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    const turnstile = await verifyTurnstileToken(turnstileToken, getClientIp(req));
    if (!turnstile.ok) {
      console.warn("Turnstile verification failed (contact):", turnstile.errorCodes);
      return NextResponse.json(
        { error: "Human verification failed. Please try again." },
        { status: 403 }
      );
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeGender = escapeHtml(gender);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");

    await sendEmail({
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL,
      replyTo: email,
      subject: `[CONTACT] ${name}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <title>New Contact Submission</title>
        </head>
        <body style="font-family: Arial, sans-serif; color: #111827; line-height: 1.6;">
          <h2>New Contact Us Submission</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          ${gender ? `<p><strong>Gender:</strong> ${safeGender}</p>` : ""}
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
          <p><strong>Message:</strong></p>
          <p>${safeMessage}</p>
        </body>
        </html>
      `,
      text: [
        "New Contact Us Submission",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        ...(gender ? [`Gender: ${gender}`] : []),
        "",
        "Message:",
        message,
      ].join("\n"),
    });

    return NextResponse.json(
      { success: true, message: "Message sent" },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("Contact API error:", error);
    const message = error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
