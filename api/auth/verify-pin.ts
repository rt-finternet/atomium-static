import type { VercelRequest, VercelResponse } from "@vercel/node";
import { pinStore } from "./request-pin";
import { sign } from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "atomium-portal-secret-key-2026";
const MASTER_PIN = process.env.MASTER_PIN || "314159";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { email, pin } = req.body || {};

    if (!email || !pin) {
      return res.status(400).json({ error: "Email and PIN are required" });
    }

    // Check for master PIN (admin bypass)
    const isMasterPin = pin === MASTER_PIN;

    if (isMasterPin) {
      // Master PIN grants admin access without email verification
      const token = sign(
        {
          email: email.toLowerCase(),
          name: "Admin",
          organization: "Finternet Labs",
          role: "admin",
        },
        JWT_SECRET,
        { expiresIn: "7d" }
      );

      res.setHeader(
        "Set-Cookie",
        `atomium_session=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${7 * 24 * 60 * 60}; ${
          process.env.NODE_ENV === "production" ? "Secure;" : ""
        }`
      );

      return res.status(200).json({
        success: true,
        user: {
          email: email.toLowerCase(),
          name: "Admin",
          organization: "Finternet Labs",
          role: "admin",
        },
      });
    }

    // Standard PIN verification flow
    const stored = pinStore.get(email.toLowerCase());

    if (!stored) {
      return res.status(401).json({ error: "No PIN found for this email. Please request a new one." });
    }

    if (Date.now() > stored.expires) {
      pinStore.delete(email.toLowerCase());
      return res.status(401).json({ error: "PIN has expired. Please request a new one." });
    }

    if (stored.pin !== pin) {
      return res.status(401).json({ error: "Invalid PIN. Please try again." });
    }

    // PIN is valid - clean up
    pinStore.delete(email.toLowerCase());

    // Create JWT session token
    const token = sign(
      {
        email: email.toLowerCase(),
        name: stored.name || null,
        organization: stored.organization || null,
      },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    // Set session cookie
    res.setHeader(
      "Set-Cookie",
      `atomium_session=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${7 * 24 * 60 * 60}; ${
        process.env.NODE_ENV === "production" ? "Secure;" : ""
      }`
    );

    return res.status(200).json({
      success: true,
      user: {
        email: email.toLowerCase(),
        name: stored.name || null,
        organization: stored.organization || null,
      },
    });
  } catch (error) {
    console.error("Verify PIN error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
