import { useState } from "react";
import PortalLayout from "@/components/PortalLayout";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const TERMS = [
  { term: "Toket", definition: "A programmable digital representation of a financial instrument on EuroclearN. Tokets carry their own lifecycle logic, compliance rules, and settlement capabilities. Not to be confused with generic blockchain tokens." },
  { term: "Token Program", definition: "The programmable logic layer governing every aspect of a toket's lifecycle: issuance, coupon payments, maturity, compliance checks, and corporate actions. Replaces manual multi-party processes." },
  { term: "UNITS Protocol", definition: "Unified Token Infrastructure and Standards. An open-source technology stack by Finternet Labs providing institutional-grade tokenisation, identity, and interoperability systems for regulated financial markets." },
  { term: "UILP", definition: "Unified Institutional Liquidity Protocol. The settlement engine enabling atomic delivery-versus-payment across different CSDs, currencies, and asset classes." },
  { term: "EuroclearWallet", definition: "A participant's secure digital wallet on EuroclearN, powered by Finternet infrastructure. Holds tokets and Verifiable Credentials. Participants can also Bring Your Own Wallet (BYOW)." },
  { term: "Verifiable Credential (VC)", definition: "A cryptographically verifiable digital certificate encoding a participant's identity, regulatory status, operational capability, product eligibility, collateral eligibility, or tax residency." },
  { term: "VC-01: Entity Identity", definition: "Anchors an organisation's legal identity (LEI) to its EuroclearN presence." },
  { term: "VC-02: Regulatory Status", definition: "Encodes regulatory permissions, licenses, and supervisory relationships." },
  { term: "VC-03: Operational Capability", definition: "Defines what operations an entity can perform (trading, custody, issuance)." },
  { term: "VC-04: Product Eligibility", definition: "Specifies which asset classes and products an entity can access." },
  { term: "VC-05: Collateral Eligibility", definition: "Determines which assets can serve as collateral and under what conditions." },
  { term: "VC-06: Tax Residency", definition: "Carries tax residency information for automatic withholding tax calculation at point of payment." },
  { term: "Private Ledger Adapter", definition: "A two-way bridge between EuroclearN and legacy CSD systems, enabling securities to exist in both worlds during the migration period." },
  { term: "Proxy Mode", definition: "Tokenisation mode where existing securities remain in legacy systems. A corresponding toket represents the economic interest, linked via the Private Ledger Adapter." },
  { term: "Native Mode", definition: "Tokenisation mode where securities are issued directly as tokets on EuroclearN. The toket is the security, not a representation of it." },
  { term: "P-Toket", definition: "Portfolio toket. A composite toket representing a basket of underlying tokets with direct ownership of each component. Infrastructure-layer alternative to ETFs and UCITS funds." },
  { term: "Continuous Economic Entitlement", definition: "A model where economic entitlements (coupons, dividends) accrue continuously to holders in real-time, eliminating ex-dates, record dates, and manufactured dividends." },
  { term: "DvP", definition: "Delivery versus Payment. Settlement mechanism where the transfer of securities and cash occurs simultaneously. UILP enables atomic DvP across CSDs." },
  { term: "No Orphan Value", definition: "The principle that nothing exists on EuroclearN without a known owner, issuer, and custodian. Every toket and every action is anchored to a verified identity." },
  { term: "LEI", definition: "Legal Entity Identifier. A 20-character alphanumeric code that uniquely identifies legally distinct entities participating in financial transactions." },
  { term: "Collateral Highway", definition: "Euroclear's existing collateral management platform, mobilising EUR 2T+ daily. EuroclearN transforms it into a real-time, continuously optimised system." },
  { term: "BYOW", definition: "Bring Your Own Wallet. Option for participants with existing infrastructure to integrate their own wallet systems with EuroclearN." },
  { term: "Gain of Function", definition: "The concept that EuroclearN adds new capabilities to existing securities infrastructure without removing existing ones. Each phase of migration adds function." },
  { term: "SDAA Loop", definition: "Sense, Decide, Act, Audit. The operational loop for agentic intelligence on the Neurail platform." },
  { term: "Finternet Labs", definition: "The technology partner developing the UNITS protocol under the Networks for Humanity Foundation. EuroclearN is built in partnership with Finternet Labs." },
];

export default function Glossary() {
  const [search, setSearch] = useState("");

  const filtered = TERMS.filter(
    (t) =>
      t.term.toLowerCase().includes(search.toLowerCase()) ||
      t.definition.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PortalLayout>
      <div className="container py-12 lg:py-16 max-w-4xl">
        <div className="mb-10">
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">Glossary</h1>
          <p className="text-muted-foreground font-sans">UNITS Protocol terminology and EuroclearN-specific definitions.</p>
          <div className="ec-divider mt-4" />
        </div>

        <div className="relative mb-8 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search terms..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 h-11 rounded-xl font-sans"
          />
        </div>

        <div className="space-y-3 max-w-3xl">
          {filtered.map((t) => (
            <div key={t.term} className="brand-card p-4">
              <h3 className="text-sm font-semibold text-primary mb-1 font-sans">{t.term}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed font-sans">{t.definition}</p>
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-8 font-sans">No terms match your search.</p>
          )}
        </div>
      </div>
    </PortalLayout>
  );
}
