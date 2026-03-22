import { useState } from "react";
import { Shield, Layers, Globe, ChevronRight, CheckCircle2, Lock, Zap, Network } from "lucide-react";

const PLANES = [
  {
    id: "identity",
    label: "Identity & Credential Plane",
    icon: Shield,
    color: "#CC3333",
    bgClass: "bg-[#CC3333]",
    lightBg: "bg-[#CC3333]/8",
    borderClass: "border-[#CC3333]",
    tagline: "Who you are, verified once, trusted everywhere",
    description:
      "Every participant — issuer, investor, custodian, CSD — is anchored to a Legal Entity Identifier (LEI) and carries a set of Verifiable Credentials (VCs) that attest to their regulatory status, operational capability, and product eligibility. These credentials travel with the participant across all transactions and jurisdictions.",
    howItWorks: [
      "Participant provisions an EuroclearWallet linked to their LEI via GLEIF registry",
      "Regulatory authority issues VC-01 (Institutional Identity) after KYC/AML verification",
      "Product eligibility credentials (VC-04) issued per asset class and jurisdiction",
      "All credentials are cryptographically signed and verifiable in real-time",
      "No re-KYC required across CSDs — credentials are portable",
    ],
    credentials: [
      { id: "VC-01", name: "Institutional Identity", issuer: "GLEIF / Euroclear", desc: "LEI-anchored legal entity identity" },
      { id: "VC-02", name: "Eligibility", issuer: "Regulatory Authority", desc: "Product and jurisdiction eligibility" },
      { id: "VC-03", name: "Operational Capability", issuer: "Euroclear", desc: "Settlement, custody, and collateral ops" },
      { id: "VC-04", name: "Product Eligibility", issuer: "Euroclear / Issuer", desc: "Per-ISIN access control" },
      { id: "VC-05", name: "Tax Status", issuer: "Tax Authority", desc: "Withholding rate and residency" },
    ],
    metric: { value: "1 wallet", label: "spans all CSDs", sub: "no re-KYC" },
  },
  {
    id: "token-state",
    label: "Token State & Policy Plane",
    icon: Layers,
    color: "#002FA7",
    bgClass: "bg-[#002FA7]",
    lightBg: "bg-[#002FA7]/8",
    borderClass: "border-[#002FA7]",
    tagline: "Every security as a programmable, self-describing object",
    description:
      "Securities are represented as Base Asset Tokets (BATs) — digital objects that carry their own identity, ownership record, entitlement rules, and lifecycle logic. A Token Program encodes all the rules of a security: coupon calculation, maturity, eligibility constraints, and corporate action triggers. Once defined, execution is automatic.",
    howItWorks: [
      "Issuer defines a Token Program encoding all bond/security parameters",
      "ISIN is minted as a Base Asset Toket (BAT) with embedded Token Program",
      "Ownership transfers update the BAT's state atomically — no reconciliation needed",
      "Coupon and dividend payments execute automatically via Token Program triggers",
      "Dependency Pointers enforce conditions: a toket cannot transfer if a referenced credential has expired",
      "P-Tokets (Portfolio Tokets) bundle multiple BATs into a single investor-controlled object",
    ],
    credentials: [
      { id: "BAT", name: "Base Asset Toket", issuer: "Issuer", desc: "Single security with embedded rules" },
      { id: "TP", name: "Token Program", issuer: "Issuer / Euroclear", desc: "Lifecycle logic: coupons, maturity, eligibility" },
      { id: "P-Toket", name: "Portfolio Toket", issuer: "Investor", desc: "Investor-assembled multi-asset portfolio" },
      { id: "UILP", name: "Universal Interop Layer", issuer: "Euroclear", desc: "DvP settlement across CSDs" },
    ],
    metric: { value: "50×", label: "custody positions", sub: "per investor vs 1 today" },
  },
  {
    id: "policy",
    label: "Policy Enforcement Plane",
    icon: Lock,
    color: "#1A7A4A",
    bgClass: "bg-[#1A7A4A]",
    lightBg: "bg-[#1A7A4A]/8",
    borderClass: "border-[#1A7A4A]",
    tagline: "Programmatic rules, embedded at the token layer",
    description:
      "Every toket carries a Token Program: executable code that governs its full lifecycle. Policy enforcement is not an external compliance overlay — it is embedded in the token itself. Transfer conditions, eligibility rules, encumbrances, and jurisdictional constraints are evaluated by UNITS at execution time, not after the fact. Global consensus is explicitly rejected; each tokenPool operates within its own jurisdictional trust domain.",
    howItWorks: [
      "Token Manager defines Token Program at token class registration — supply cap, transfer eligibility, hook callbacks",
      "Pre-hook callbacks are invoked before each transfer; Token Manager may veto based on real-time policy evaluation",
      "Post-hook callbacks execute after settlement for notification, auditing, and fee settlement via the Usage Ledger",
      "Dependency Pointers evaluated at transfer time: expired KYC credential, lapsed pledge, or revoked eligibility blocks transfer",
      "Jurisdictional rule sets are versioned and updatable by competent authorities without changing the token itself",
      "User-level policies (time locks, recipient whitelists) can only be more restrictive than Token Manager policies — never less",
    ],
    credentials: [
      { id: "TP", name: "Token Program", issuer: "Token Manager", desc: "Pre-hooks, post-hooks, transfer policies" },
      { id: "DEP", name: "Dependency Pointer", issuer: "UNITS", desc: "Conditional transferability via referenced state" },
      { id: "JRS", name: "Jurisdictional Rule Set", issuer: "Competent Authority", desc: "Per-jurisdiction transfer constraints" },
      { id: "UL", name: "Usage Ledger", issuer: "UNITS", desc: "Auditable record of every credential verification" },
    ],
    metric: { value: "0", label: "manual compliance steps", sub: "policy is code" },
  },
  {
    id: "interoperability",
    label: "Interoperability Plane",
    icon: Globe,
    color: "#D4A017",
    bgClass: "bg-[#D4A017]",
    lightBg: "bg-[#D4A017]/8",
    borderClass: "border-[#D4A017]",
    tagline: "Any asset, any CSD, any currency — atomic settlement",
    description:
      "The Universal Interoperability Layer Protocol (UILP) enables atomic Delivery-versus-Payment (DvP) settlement across different CSDs, currencies, and even CBDC rails. A transaction that previously required multiple correspondent relationships and T+2 settlement can be completed in seconds with cryptographic finality.",
    howItWorks: [
      "Buyer and seller submit matching settlement instructions to UILP",
      "UILP locks both legs (securities + cash) simultaneously via atomic swap",
      "Credentials are verified in real-time — no eligible counterparty, no settlement",
      "Settlement finalises atomically — either both legs complete or neither does",
      "Full audit trail written to immutable ledger; no reconciliation required",
    ],
    credentials: [
      { id: "UILP", name: "Universal Interop Layer", issuer: "Euroclear", desc: "Cross-CSD atomic DvP settlement" },
      { id: "CBDC", name: "CBDC Bridge", issuer: "Central Bank", desc: "Wholesale CBDC cash leg settlement" },
      { id: "FX", name: "FX Atomic Swap", issuer: "Euroclear / FX Provider", desc: "Multi-currency settlement in one step" },
      { id: "Collateral", name: "Collateral Highway", issuer: "Euroclear", desc: "Real-time cross-border collateral mobilisation" },
    ],
    metric: { value: "T+0", label: "settlement finality", sub: "atomic, cryptographic" },
  },
];

export default function UnitsThreePlanes() {
  const [activePlane, setActivePlane] = useState(0);
  const [activeCredential, setActiveCredential] = useState<number | null>(null);

  const plane = PLANES[activePlane];
  const Icon = plane.icon;

  return (
    <div className="space-y-6">
      {/* Plane Selector */}
      <div className="grid grid-cols-3 gap-3">
        {PLANES.map((p, i) => {
          const PIcon = p.icon;
          const isActive = activePlane === i;
          return (
            <button
              key={p.id}
              onClick={() => { setActivePlane(i); setActiveCredential(null); }}
              className={`
                relative p-4 rounded-xl border-2 text-left transition-all duration-300 group
                ${isActive
                  ? `${p.borderClass} shadow-lg`
                  : "border-border hover:border-muted-foreground/40"
                }
              `}
              style={isActive ? { borderColor: p.color, boxShadow: `0 4px 20px ${p.color}22` } : {}}
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center mb-3 transition-all duration-300"
                style={{ backgroundColor: isActive ? p.color : `${p.color}18` }}
              >
                <PIcon className="w-5 h-5" style={{ color: isActive ? "white" : p.color }} />
              </div>
              <div className="text-sm font-semibold text-foreground font-sans leading-tight">{p.label}</div>
              <div className="text-xs text-muted-foreground font-sans mt-1 leading-tight hidden sm:block">{p.tagline}</div>
              {isActive && (
                <div
                  className="absolute bottom-0 left-0 right-0 h-1 rounded-b-xl"
                  style={{ backgroundColor: p.color }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Plane Detail */}
      <div
        className="rounded-2xl border-2 overflow-hidden transition-all duration-500"
        style={{ borderColor: `${plane.color}40` }}
      >
        {/* Plane Header */}
        <div
          className="px-6 py-5 flex items-center gap-4"
          style={{ backgroundColor: `${plane.color}10` }}
        >
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: plane.color }}
          >
            <Icon className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-foreground font-sans">{plane.label}</h3>
            <p className="text-sm font-medium font-sans italic" style={{ color: plane.color }}>{plane.tagline}</p>
          </div>
          <div className="text-right hidden sm:block">
            <div className="text-2xl font-bold font-sans" style={{ color: plane.color }}>{plane.metric.value}</div>
            <div className="text-xs font-semibold text-foreground font-sans">{plane.metric.label}</div>
            <div className="text-xs text-muted-foreground font-sans">{plane.metric.sub}</div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-border">
          {/* Left: Description + How It Works */}
          <div className="p-6 space-y-5">
            <p className="text-sm text-muted-foreground leading-relaxed font-sans">{plane.description}</p>

            <div>
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 font-sans">How It Works</h4>
              <ol className="space-y-2.5">
                {plane.howItWorks.map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm font-sans text-muted-foreground">
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 mt-0.5"
                      style={{ backgroundColor: plane.color }}
                    >
                      {i + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right: Credentials / Objects */}
          <div className="p-6">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 font-sans">
              {activePlane === 0 ? "Verifiable Credentials" : activePlane === 1 ? "Token Objects" : "Protocol Modules"}
            </h4>
            <div className="space-y-2">
              {plane.credentials.map((cred, i) => {
                const isExpanded = activeCredential === i;
                return (
                  <button
                    key={i}
                    onClick={() => setActiveCredential(isExpanded ? null : i)}
                    className={`
                      w-full text-left rounded-xl border p-3 transition-all duration-200 group
                      ${isExpanded ? "border-2 shadow-sm" : "border-border hover:border-muted-foreground/40"}
                    `}
                    style={isExpanded ? { borderColor: plane.color, backgroundColor: `${plane.color}08` } : {}}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="text-xs font-bold font-mono px-2 py-0.5 rounded"
                          style={{
                            backgroundColor: isExpanded ? plane.color : `${plane.color}15`,
                            color: isExpanded ? "white" : plane.color,
                          }}
                        >
                          {cred.id}
                        </span>
                        <span className="text-sm font-semibold text-foreground font-sans">{cred.name}</span>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 text-muted-foreground transition-transform duration-200 shrink-0 ${isExpanded ? "rotate-90" : ""}`}
                      />
                    </div>
                    {isExpanded && (
                      <div className="mt-3 pt-3 border-t space-y-1.5" style={{ borderColor: `${plane.color}30` }}>
                        <div className="flex items-center gap-2 text-xs font-sans">
                          <Lock className="w-3 h-3" style={{ color: plane.color }} />
                          <span className="text-muted-foreground">Issuer:</span>
                          <span className="font-semibold text-foreground">{cred.issuer}</span>
                        </div>
                        <div className="flex items-start gap-2 text-xs font-sans">
                          <CheckCircle2 className="w-3 h-3 mt-0.5 shrink-0" style={{ color: plane.color }} />
                          <span className="text-muted-foreground">{cred.desc}</span>
                        </div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Connection indicator */}
            <div
              className="mt-4 p-3 rounded-lg flex items-center gap-2 text-xs font-sans"
              style={{ backgroundColor: `${plane.color}08`, color: plane.color }}
            >
              {activePlane === 0 ? <Shield className="w-3.5 h-3.5 shrink-0" /> :
               activePlane === 1 ? <Zap className="w-3.5 h-3.5 shrink-0" /> :
               <Network className="w-3.5 h-3.5 shrink-0" />}
              <span className="font-medium">
                {activePlane === 0
                  ? "Credentials are verified at every step — no credential, no transaction."
                  : activePlane === 1
                  ? "Token Programs execute automatically — no manual intervention required."
                  : "UILP guarantees atomicity — partial settlement is impossible."}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Plane Interconnection */}
      <div className="grid grid-cols-3 gap-3 text-center">
        {PLANES.map((p, i) => (
          <div key={i} className="flex flex-col items-center gap-1">
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: p.color }}
            />
            <div className="text-xs text-muted-foreground font-sans leading-tight">{p.label.replace(" Plane", "")}</div>
            {i < 2 && (
              <div className="absolute" />
            )}
          </div>
        ))}
      </div>
      <div className="text-center text-xs text-muted-foreground font-sans italic">
        All three planes operate simultaneously — identity gates access, token state records ownership, interoperability enables movement.
      </div>
    </div>
  );
}
