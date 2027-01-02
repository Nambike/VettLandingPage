import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { createClient } from "@supabase/supabase-js";
import { sendEmail, escapeHtml } from "@/lib/email";
import { verifyTurnstileToken, getClientIp } from "@/lib/turnstile";

function getSupabase() {
  return createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_KEY!
  );
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_GENDERS = new Set(["male", "female", "other"]);
const ALLOWED_INTERESTS = new Set([
  "Real Dating",
  "City Circles & Forums",
  "IRL Events",
  "Flatmates & Classifieds",
]);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email =
      typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const gender =
      typeof body?.gender === "string" ? body.gender.trim().toLowerCase() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    const interests = Array.isArray(body?.interests)
      ? Array.from(
          new Set(
            body.interests
              .filter((item: unknown): item is string => typeof item === "string")
              .map((item: string) => item.trim())
              .filter((item: string) => ALLOWED_INTERESTS.has(item))
          )
        )
      : [];
    const turnstileToken =
      typeof body?.turnstileToken === "string" ? body.turnstileToken.trim() : "";

    if (!name || !email || !gender || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (!ALLOWED_GENDERS.has(gender)) {
      return NextResponse.json(
        { error: "Invalid gender value" },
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
      console.warn("Turnstile verification failed (waitlist):", turnstile.errorCodes);
      return NextResponse.json(
        { error: "Human verification failed. Please try again." },
        { status: 403 }
      );
    }

    const supabase = getSupabase();
    const now = new Date().toISOString();

    const { data: existing, error: lookupError } = await supabase
      .from("submissions_verified")
      .select("verified")
      .eq("email", email)
      .maybeSingle();

    if (lookupError) {
      console.error("Supabase lookup error:", lookupError);
      return NextResponse.json({ error: lookupError.message }, { status: 500 });
    }

    if (existing?.verified === true) {
      const { error: updateError } = await supabase
        .from("submissions_verified")
        .update({
          name,
          gender,
          interests,
          message,
          source: "closed_beta",
          updated_at: now,
        })
        .eq("email", email);

      if (updateError) {
        console.error("Supabase update error:", updateError);
        return NextResponse.json({ error: updateError.message }, { status: 500 });
      }

      return NextResponse.json(
        {
          success: true,
          alreadyVerified: true,
          message: "Your email is already verified. Your application has been updated.",
        },
        { status: 200 }
      );
    }

    const token = uuidv4();

    const { error: upsertError } = await supabase
      .from("submissions_verified")
      .upsert(
        {
          name,
          email,
          gender,
          interests,
          message,
          source: "closed_beta",
          token,
          updated_at: now,
        },
        { onConflict: "email" }
      );

    if (upsertError) {
      console.error("Supabase upsert error:", upsertError);
      return NextResponse.json({ error: upsertError.message }, { status: 500 });
    }

    const safeName = escapeHtml(name || "there");
    const verifyUrl = `${process.env.NEXT_PUBLIC_SITE_URL}/api/verify?token=${encodeURIComponent(token)}`;

    await sendEmail({
      to: email,
      subject: "Vett: Validating your connection to the Circle of Trust",
      html: `
         <!DOCTYPE html>
         <html>
         <head>
           <meta charset="utf-8">
           <meta name="viewport" content="width=device-width, initial-scale=1.0">
           <title>Vett Trust Verification</title>
         </head>
         <body style="margin: 0; padding: 0; font-family: 'Inter', Arial, sans-serif; background-color: #0d1117; color: #ffffff;">
           <div style="max-width: 600px; margin: 0 auto; background-color: #0d1117; padding: 40px 20px;">
             <!-- Header -->
             <div style="text-align: center; margin-bottom: 40px;">
               <div style="display: inline-flex; align-items: center; gap: 12px; margin-bottom: 20px;">
                 <h1 style="color: #ffffff; font-size: 28px; font-weight: 700; margin: 0;">Vett</h1>
               </div>
               <p style="color: #9ca3af; font-size: 16px; margin: 0;">Where Identity is Absolute and Trust is Earned</p>
             </div>

             <!-- Main Content -->
             <div style="background-color: #1a1a1a; border-radius: 12px; padding: 40px; border: 1px solid #374151;">
                <h2 style="color: #ffffff; font-size: 24px; font-weight: 600; margin: 0 0 20px 0; text-align: center;">Welcome to the Anchor of Truth, ${safeName}!</h2>
               
               <p style="color: #d1d5db; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
                 In a world where truth is easily obscured, Vett is the anchor. Whether you are looking for a <strong>Friend, or a SoulMate, or forming personal bonds, or building professional connections or hosting exclusive events</strong>, Vett provides the registry where identity is absolute.
               </p>
               
               <p style="color: #d1d5db; font-size: 16px; line-height: 1.6; margin: 0 0 30px 0;">
                 We do not just verify data; we validate the human behind it. To complete your entry into the network where transparency is the baseline, please verify your email address below:
               </p>

               <!-- CTA Button -->
               <div style="text-align: center; margin: 30px 0;">
                 <a href="${verifyUrl}" 
                    style="display: inline-block; background: linear-gradient(135deg, #3b82f6, #2563eb); color: white; text-decoration: none; padding: 16px 32px; border-radius: 8px; font-weight: 600; font-size: 16px; transition: all 0.2s ease;">
                   Validate My Identity
                 </a>
               </div>

               <div style="background-color: #111827; border-radius: 8px; padding: 16px 20px; border: 1px solid #374151; margin: 28px 0 0 0;">
                 <p style="color: #d1d5db; font-size: 14px; line-height: 1.6; margin: 0;">
                   <strong style="color: #ffffff;">What happens next?</strong> Once your email is verified, we’ll send you the <strong>app download link along with your personal invite code</strong> in the coming days as we open new spots.
                 </p>
               </div>

               <p style="color: #9ca3af; font-size: 14px; line-height: 1.5; margin: 24px 0 0 0;">
                 Trust is not Bought. It's Earned.<br>
                 <a href="${verifyUrl}" style="color: #3b82f6; word-break: break-all;">
                   ${verifyUrl}
                 </a>
               </p>
             </div>

             <!-- Footer -->
             <div style="text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #374151;">
               <p style="color: #9ca3af; font-size: 14px; margin: 0 0 10px 0;">
                 Join the network where transparency is the baseline and trust is the currency.
               </p>
               <p style="color: #6b7280; font-size: 12px; margin: 0;">
                 © 2026 Vett. All rights reserved.
               </p>
             </div>
           </div>
         </body>
         </html>
       `,
      text: `Welcome to Vett, ${name || "there"}!\n\nTo complete your entry into the network, please verify your email address:\n${verifyUrl}\n\nWhat happens next? Once your email is verified, we'll send you the app download link along with your personal invite code in the coming days as we open new spots.\n\nTrust is not Bought. It's Earned.`,
    });

    return NextResponse.json(
      { success: true, alreadyVerified: false, message: "Verification email sent" },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("Internal API error:", error);
    const message = error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
