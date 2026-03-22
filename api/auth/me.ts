import type { VercelRequest, VercelResponse } from "@vercel/node";
import { verify } from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "atomium-portal-secret-key-2026";

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  if (!cookieHeader) return {};
  return Object.fromEntries(
    cookieHeader.split(";").map((c) => {
      const [key, ...val] = c.trim().split("=");
      return [key, val.join("=")];
    })
  );
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const cookies = parseCookies(req.headers.cookie);
    const token = cookies["atomium_session"];

    if (!token) {
      return res.status(200).json({ user: null });
    }

    const decoded = verify(token, JWT_SECRET) as {
      email: string;
      name: string | null;
      organization: string | null;
    };

    return res.status(200).json({
      user: {
        email: decoded.email,
        name: decoded.name,
        organization: decoded.organization,
      },
    });
  } catch (error) {
    // Invalid token - clear cookie
    res.setHeader(
      "Set-Cookie",
      "atomium_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0"
    );
    return res.status(200).json({ user: null });
  }
}
