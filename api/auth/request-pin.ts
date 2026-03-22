import type { VercelRequest, VercelResponse } from "@vercel/node";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "atomium-portal-secret-key-2026";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { email, name, organization } = req.body || {};

    if (!email || typeof email !== "string") {
      return res.status(400).json({ error: "Email is required" });
    }

    // Generate 6-digit PIN
    const pin = Math.floor(100000 + Math.random() * 900000).toString();

    // Embed the PIN in a signed JWT token (expires in 10 minutes)
    // The token is returned to the client and sent back during verify-pin
    // This avoids any shared-memory dependency between serverless functions
    const pinToken = jwt.sign(
      {
        email: email.toLowerCase(),
        pin,
        name: name || null,
        organization: organization || null,
        purpose: "pin-verification",
      },
      JWT_SECRET,
      { expiresIn: "10m" }
    );

    // Send email via Resend
    const resendKey = process.env.RESEND_API_KEY;
    if (!resendKey) {
      return res.status(500).json({ error: "Email service not configured" });
    }

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${resendKey}`,
      },
      body: JSON.stringify({
        from: "Atomium Portal <access@neurail.io>",
        to: [email],
        subject: "Your Atomium Portal Access PIN",
        html: `
          <div style="font-family: 'Inter', -apple-system, sans-serif; max-width: 480px; margin: 0 auto; padding: 40px 24px;">
            <div style="text-align: center; margin-bottom: 32px;">
              <div style="display: inline-block; width: 48px; height: 48px; border-radius: 12px; background: linear-gradient(135deg, #002FA7, #0040E0); text-align: center; line-height: 48px; color: white; font-weight: bold; font-size: 20px;">A</div>
              <h1 style="margin: 16px 0 4px; font-size: 24px; color: #1a1a1a;">Atomium</h1>
              <p style="margin: 0; font-size: 12px; color: #002FA7; font-weight: 500;">by Finternet Labs</p>
            </div>
            <div style="background: #f9fafb; border-radius: 12px; padding: 32px; text-align: center; border: 1px solid #e5e7eb;">
              <p style="margin: 0 0 8px; font-size: 14px; color: #6b7280;">Your access PIN is:</p>
              <div style="font-size: 36px; font-weight: 700; letter-spacing: 8px; color: #CC3333; margin: 16px 0;">${pin}</div>
              <p style="margin: 16px 0 0; font-size: 12px; color: #9ca3af;">This PIN expires in 10 minutes.</p>
            </div>
            <p style="margin: 24px 0 0; font-size: 12px; color: #9ca3af; text-align: center;">
              This is a confidential portal for authorised stakeholders.<br/>
              If you did not request this PIN, please disregard this email.
            </p>
            <div style="margin-top: 32px; padding-top: 16px; border-top: 1px solid #e5e7eb; text-align: center;">
              <p style="margin: 0; font-size: 11px; color: #d1d5db;">Atomium by Finternet Labs &mdash; A proposal for Euroclear</p>
            </div>
          </div>
        `,
      }),
    });

    if (!emailResponse.ok) {
      const errorData = await emailResponse.json();
      console.error("Resend error:", errorData);
      return res.status(500).json({ error: "Failed to send email" });
    }

    // Return the pinToken to the client — it will be sent back with verify-pin
    return res.status(200).json({
      success: true,
      message: "PIN sent to your email",
      pinToken,
    });
  } catch (error) {
    console.error("Request PIN error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
