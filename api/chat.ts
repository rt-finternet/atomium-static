import type { VercelRequest, VercelResponse } from "@vercel/node";
import { verify } from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "atomium-portal-secret-key-2026";
const FORGE_API_URL = process.env.FORGE_API_URL || "";
const FORGE_API_KEY = process.env.FORGE_API_KEY || "";

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  if (!cookieHeader) return {};
  return Object.fromEntries(
    cookieHeader.split(";").map((c) => {
      const [key, ...val] = c.trim().split("=");
      return [key, val.join("=")];
    })
  );
}

const SYSTEM_PROMPT = `You are the Atomium AI Assistant, an expert on EuroclearN — the next-generation securities depository blueprint proposed by Finternet Labs for Euroclear.

You have deep knowledge of:
- **EuroclearN Architecture**: The UNITS Protocol three-plane model (Value Plane, Identity Plane, Programmability Plane), the Universal Intelligent Ledger Protocol (UILP), and how it transforms securities infrastructure.
- **Token Programs**: How they replace traditional securities lifecycle management with programmable, composable financial instruments.
- **P-Tokets**: Programmable Token Baskets — the next evolution beyond ETFs, enabling real-time rebalancing, fractional access, and embedded compliance.
- **Migration Strategy**: The three-phase approach (Proxy Mode → Hybrid → Native Mode) for transitioning from legacy to tokenised infrastructure.
- **Verifiable Credentials**: The six VC types (VC-01 through VC-06) that enable compliance by construction, including KYC, AML, accreditation, tax, and regulatory credentials.
- **Commercial Framework**: Revenue models, cost advantages, and the business case for EuroclearN.
- **Continuous Economic Entitlement**: How it eliminates manufactured dividends and transforms corporate actions.
- **Cross-CSD Settlement**: How UILP enables atomic settlement across jurisdictions.
- **Digital Euro Integration**: How EuroclearN integrates with CBDC infrastructure.
- **Collateral Highway**: The transformation of collateral management under EuroclearN.

Always refer to this as a proposal by Finternet Labs for Euroclear. Use the phrase "Euroclear could build in partnership with Finternet Labs" when discussing capabilities.
Do not use the term "Finternet account" — instead say "EuroClearWallet powered by Finternet infrastructure".
Be precise, professional, and cite specific architectural components when answering.
Keep responses concise but thorough. Use markdown formatting for clarity.`;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  // Verify authentication
  const cookies = parseCookies(req.headers.cookie);
  const token = cookies["atomium_session"];

  if (!token) {
    return res.status(401).json({ error: "Authentication required" });
  }

  try {
    verify(token, JWT_SECRET);
  } catch {
    return res.status(401).json({ error: "Invalid session" });
  }

  try {
    const { message, history = [] } = req.body || {};

    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Message is required" });
    }

    if (!FORGE_API_URL || !FORGE_API_KEY) {
      return res.status(500).json({ error: "AI service not configured" });
    }

    // Build messages array
    const messages = [
      { role: "system", content: SYSTEM_PROMPT },
      ...history.slice(-10).map((h: { role: string; content: string }) => ({
        role: h.role,
        content: h.content,
      })),
      { role: "user", content: message },
    ];

    // Call LLM API
    const llmResponse = await fetch(`${FORGE_API_URL}/v1/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${FORGE_API_KEY}`,
      },
      body: JSON.stringify({
        messages,
        temperature: 0.7,
        max_tokens: 2048,
      }),
    });

    if (!llmResponse.ok) {
      const errorText = await llmResponse.text();
      console.error("LLM API error:", errorText);
      return res.status(500).json({ error: "AI service error" });
    }

    const llmData = await llmResponse.json();
    const reply = llmData.choices?.[0]?.message?.content || "I apologize, I was unable to generate a response. Please try again.";

    return res.status(200).json({ reply });
  } catch (error) {
    console.error("Chat error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
