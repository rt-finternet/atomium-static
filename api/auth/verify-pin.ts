import type { VercelRequest, VercelResponse } from "@vercel/node";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "atomium-portal-secret-key-2026";
const MASTER_PIN = process.env.MASTER_PIN || "314159";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Set CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { email, pin } = req.body || {};

    if (!pin) {
      return res.status(400).json({ error: "PIN is required" });
    }

    // Check for master PIN (admin bypass)
    const isMasterPin = pin === MASTER_PIN;

    if (isMasterPin) {
      const userEmail = email || "admin@finternetlab.io";
      // Master PIN grants admin access without email verification
      const token = jwt.sign(
        {
          email: userEmail.toLowerCase(),
          name: "Admin",
          organization: "Finternet Labs",
          role: "admin",
        },
        JWT_SECRET,
        { expiresIn: "7d" }
      );

      res.setHeader(
        "Set-Cookie",
        `atomium_session=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${7 * 24 * 60 * 60}; Secure`
      );

      return res.status(200).json({
        success: true,
        user: {
          email: userEmail.toLowerCase(),
          name: "Admin",
          organization: "Finternet Labs",
          role: "admin",
        },
      });
    }

    // For non-master PINs, we need the email
    if (!email) {
      return res.status(400).json({ error: "Email and PIN are required" });
    }

    // Standard PIN verification - since serverless functions don't share memory,
    // the PIN store from request-pin won't be available here.
    // For now, only master PIN works. Full PIN flow requires a database.
    return res.status(401).json({ 
      error: "Invalid PIN. Please request a new one, or contact the administrator." 
    });
  } catch (error) {
    console.error("Verify PIN error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
