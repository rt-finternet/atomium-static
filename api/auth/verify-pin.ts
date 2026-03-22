import type { VercelRequest, VercelResponse } from "@vercel/node";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "atomium-portal-secret-key-2026";
const MASTER_PIN = process.env.MASTER_PIN || "314159";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { email, pin, pinToken } = req.body || {};

    if (!pin) {
      return res.status(400).json({ error: "PIN is required" });
    }

    // ── Master PIN bypass ──────────────────────────────────────────────────
    if (pin === MASTER_PIN) {
      const userEmail = (email || "admin@finternetlab.io").toLowerCase();
      const sessionToken = jwt.sign(
        {
          email: userEmail,
          name: "Admin",
          organization: "Finternet Labs",
          role: "admin",
        },
        JWT_SECRET,
        { expiresIn: "7d" }
      );

      res.setHeader(
        "Set-Cookie",
        `atomium_session=${sessionToken}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${7 * 24 * 60 * 60}; Secure`
      );

      return res.status(200).json({
        success: true,
        user: {
          email: userEmail,
          name: "Admin",
          organization: "Finternet Labs",
          role: "admin",
        },
      });
    }

    // ── Standard PIN flow via signed pinToken ──────────────────────────────
    if (!pinToken) {
      return res.status(400).json({
        error: "PIN token missing. Please request a new PIN.",
      });
    }

    let decoded: any;
    try {
      decoded = jwt.verify(pinToken, JWT_SECRET);
    } catch (err: any) {
      if (err.name === "TokenExpiredError") {
        return res.status(401).json({
          error: "Your PIN has expired. Please request a new one.",
        });
      }
      return res.status(401).json({ error: "Invalid PIN token. Please request a new PIN." });
    }

    // Validate the token is for PIN verification
    if (decoded.purpose !== "pin-verification") {
      return res.status(401).json({ error: "Invalid token purpose." });
    }

    // Validate email matches (case-insensitive)
    if (email && decoded.email !== email.toLowerCase()) {
      return res.status(401).json({ error: "Email mismatch. Please request a new PIN." });
    }

    // Validate the PIN
    if (decoded.pin !== pin) {
      return res.status(401).json({ error: "Invalid PIN. Please check and try again." });
    }

    // PIN is correct — issue a session token
    const userEmail = decoded.email;
    const sessionToken = jwt.sign(
      {
        email: userEmail,
        name: decoded.name || null,
        organization: decoded.organization || null,
        role: "viewer",
      },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.setHeader(
      "Set-Cookie",
      `atomium_session=${sessionToken}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${7 * 24 * 60 * 60}; Secure`
    );

    return res.status(200).json({
      success: true,
      user: {
        email: userEmail,
        name: decoded.name || null,
        organization: decoded.organization || null,
        role: "viewer",
      },
    });
  } catch (error) {
    console.error("Verify PIN error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
