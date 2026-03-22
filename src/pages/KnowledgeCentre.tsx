import { useState } from "react";
import { Link } from "wouter";
import PortalLayout from "@/components/PortalLayout";
import { ArrowRight, BookOpen, Layers, Shield, Globe, Zap, TrendingUp, Users, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DEEP_DIVES, WORKFLOWS } from "@shared/content";

const IS_IS_NOT = [
  {
    is: "A new operating model for securities infrastructure",
    isNot: "A blockchain project or crypto initiative",
  },
  {
    is: "Built on top of Euroclear's existing legal and regulatory framework",
    isNot: "A replacement for Euroclear's core systems",
  },
  {
    is: "An identity-anchored, credential-governed network",
    isNot: "An anonymous or permissionless ledger",
  },
  {
    is: "A way to make existing securities programmable and portable",
    isNot: "A new asset class or speculative instrument",
  },
  {
    is: "Open-source protocol (UNITS) that any FMI can implement",
    isNot: "A proprietary technology lock-in",
  },
  {
    is: "A depository-native portfolio integrity layer (P-Toket)",
    isNot: "A fund replacement requiring new regulation",
  },
];

const CONCEPTS = [
  {
    id: "units",
    icon: Layers,
    color: "#CC3333",
    title: "UNITS Protocol",
    tagline: "The open-source infrastructure stack",
    definition:
      "UNITS (Unified Token Infrastructure and Standards) is the open-source technology stack that makes securities programmable. It defines how identities are verified, how securities are represented as digital objects, and how they move between systems — atomically, instantly, and with cryptographic finality.",
    keyFact: "Open-source under Networks for Humanity Foundation. Any FMI can implement.",
    link: "/deep-dives/units-protocol",
  },
  {
    id: "toket",
    icon: Zap,
    color: "#002FA7",
    title: "Toket",
    tagline: "A security that knows what it is",
    definition:
      "A Toket is a digital representation of a security that carries its own identity, ownership record, entitlement rules, and lifecycle logic. Unlike a traditional ISIN record in a database, a Toket is a self-describing, programmable object. It knows its own coupon rate, maturity, eligibility constraints, and tax treatment.",
    keyFact: "Token Programs encode all rules — coupons, maturity, eligibility — and execute automatically.",
    link: "/deep-dives/tokenisation-mechanics",
  },
  {
    id: "ptoket",
    icon: TrendingUp,
    color: "#CC3333",
    title: "P-Toket",
    tagline: "The portfolio at the infrastructure layer",
    definition:
      "A Portfolio Toket (P-Toket) is an investor-assembled collection of Tokets that behaves like a fund — but without the fund wrapper. The investor directly owns the underlying securities. The depository holds 50 custody positions instead of 1. Rebalancing is atomic. Tax is applied at source. No fund manager required.",
    keyFact: "5-10× custody revenue per investor. Portfolio integrity guaranteed at depository level.",
    link: "/p-toket",
  },
  {
    id: "identity",
    icon: Shield,
    color: "#D4A017",
    title: "Verifiable Credentials",
    tagline: "Compliance encoded, not checked",
    definition:
      "Verifiable Credentials (VCs) are cryptographically signed attestations issued by authorised parties — regulators, Euroclear, tax authorities. They travel with the participant and are verified automatically at every transaction. No manual KYC re-checks. No eligibility errors. Compliance is architectural, not procedural.",
    keyFact: "VC-06 enables automatic withholding tax at the correct rate at point of payment.",
    link: "/deep-dives/credential-model-identity",
  },
  {
    id: "uilp",
    icon: Globe,
    color: "#002FA7",
    title: "UILP Settlement",
    tagline: "Atomic DvP across any system",
    definition:
      "The Universal Interoperability Layer Protocol (UILP) enables Delivery-versus-Payment settlement across different CSDs, currencies, and CBDC rails in a single atomic transaction. Either both legs complete simultaneously, or neither does. T+2 becomes T+0. Reconciliation becomes unnecessary.",
    keyFact: "Cross-CSD settlement in seconds. Works with CBDC cash legs and legacy systems simultaneously.",
    link: "/deep-dives/dvp-settlement-uilp",
  },
  {
    id: "collateral",
    icon: Users,
    color: "#D4A017",
    title: "Collateral Highway",
    tagline: "Collateral moves at the speed of need",
    definition:
      "The Collateral Highway enables real-time mobilisation of collateral across borders and CSDs. A bank in Frankfurt can pledge securities held at Euroclear Bank to a counterparty at Euroclear France in seconds — without moving the underlying asset. The credential layer ensures eligibility is verified automatically.",
    keyFact: "EUR 1.5T+ in collateral mobilised daily. Real-time means intraday, not overnight.",
    link: "/deep-dives/collateral-highway",
  },
];

const READING_PATHS = [
  {
    label: "5-min brief",
    color: "#CC3333",
    desc: "For the board or C-suite",
    steps: ["Executive Summary", "Proof of Value", "P-Toket"],
    links: ["/executive-summary", "/proof-of-value", "/p-toket"],
  },
  {
    label: "30-min deep dive",
    color: "#002FA7",
    desc: "For the strategy team",
    steps: ["UNITS Protocol", "Tokenisation Mechanics", "Bond Issuance Workflow", "P-Toket vs ETF"],
    links: ["/deep-dives/units-protocol", "/deep-dives/tokenisation-mechanics", "/workflows/bond-issuance", "/deep-dives/p-toket-vs-etf"],
  },
  {
    label: "Full exploration",
    color: "#D4A017",
    desc: "For the technical team",
    steps: ["All 14 Deep Dives", "All 8 Workflows", "Interactive Tools", "AI Assistant"],
    links: ["/deep-dives", "/workflows", "/tools", "/chat"],
  },
];

export default function KnowledgeCentre() {
  const [expandedConcept, setExpandedConcept] = useState<string | null>("units");

  return (
    <PortalLayout>
      {/* Hero */}
      <section className="py-16 lg:py-20 border-b border-border">
        <div className="container max-w-4xl">
          <div className="flex items-center gap-2 mb-5">
            <span className="reading-badge bg-[#CC3333]/10 text-[#CC3333] font-sans">Knowledge Centre</span>
          </div>
          <h1 className="text-3xl lg:text-5xl font-bold text-foreground leading-tight mb-5">
            Start Here
          </h1>
          <div className="ec-divider mb-6" />
          <p className="text-lg text-muted-foreground font-sans leading-relaxed max-w-3xl">
            EuroclearN is a proposal to transform Euroclear's EUR 37.6 trillion in assets under custody into 
            programmable, identity-anchored securities infrastructure. This page tells you what it is, 
            what it is not, and where to go next.
          </p>
        </div>
      </section>

      {/* IS / IS NOT */}
      <section className="py-14 bg-secondary/20">
        <div className="container max-w-4xl">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2 font-sans">
            What EuroclearN <span className="text-[#CC3333]">IS</span> — and what it is <span className="text-muted-foreground line-through decoration-[#CC3333]">NOT</span>
          </h2>
          <p className="text-muted-foreground font-sans mb-8 text-sm">
            The most important framing before reading anything else.
          </p>

          <div className="grid grid-cols-1 gap-3">
            {IS_IS_NOT.map((row, i) => (
              <div key={i} className="grid grid-cols-1 sm:grid-cols-2 gap-0 rounded-xl overflow-hidden border border-border">
                <div className="flex items-start gap-3 p-4 bg-emerald-50/60">
                  <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-white text-xs font-bold">✓</span>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-1 font-sans">It IS</div>
                    <p className="text-sm text-foreground font-sans leading-relaxed">{row.is}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-red-50/40 border-t sm:border-t-0 sm:border-l border-border">
                  <div className="w-5 h-5 rounded-full bg-[#CC3333]/20 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-[#CC3333] text-xs font-bold">✕</span>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#CC3333] uppercase tracking-wider mb-1 font-sans">It is NOT</div>
                    <p className="text-sm text-muted-foreground font-sans leading-relaxed">{row.isNot}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Concepts */}
      <section className="py-14">
        <div className="container max-w-4xl">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2 font-sans">Six Concepts to Know</h2>
          <p className="text-muted-foreground font-sans mb-8 text-sm">
            Click any concept to expand the definition. Each links to a full deep dive.
          </p>

          <div className="space-y-3">
            {CONCEPTS.map((concept) => {
              const Icon = concept.icon;
              const isExpanded = expandedConcept === concept.id;
              return (
                <div
                  key={concept.id}
                  className={`rounded-xl border-2 overflow-hidden transition-all duration-300 cursor-pointer ${
                    isExpanded ? "" : "hover:border-muted-foreground/30"
                  }`}
                  style={isExpanded ? { borderColor: concept.color } : { borderColor: "hsl(var(--border))" }}
                  onClick={() => setExpandedConcept(isExpanded ? null : concept.id)}
                >
                  {/* Header Row */}
                  <div
                    className="flex items-center gap-4 p-4"
                    style={isExpanded ? { backgroundColor: `${concept.color}08` } : {}}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300"
                      style={{ backgroundColor: isExpanded ? concept.color : `${concept.color}15` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: isExpanded ? "white" : concept.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-foreground font-sans">{concept.title}</h3>
                        <span className="text-xs text-muted-foreground font-sans hidden sm:block">— {concept.tagline}</span>
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-5 h-5 text-muted-foreground transition-transform duration-300 shrink-0 ${isExpanded ? "rotate-90" : ""}`}
                    />
                  </div>

                  {/* Expanded Content */}
                  {isExpanded && (
                    <div className="px-4 pb-5 pt-1 border-t border-border/50">
                      <p className="text-sm text-muted-foreground leading-relaxed font-sans mb-4">{concept.definition}</p>
                      <div
                        className="flex items-start gap-2 p-3 rounded-lg text-xs font-sans mb-4"
                        style={{ backgroundColor: `${concept.color}08`, color: concept.color }}
                      >
                        <Zap className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                        <span className="font-medium">{concept.keyFact}</span>
                      </div>
                      <Link href={concept.link}>
                        <Button
                          size="sm"
                          variant="outline"
                          className="gap-2 rounded-full text-xs font-sans"
                          style={{ borderColor: concept.color, color: concept.color }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          Read full deep dive <ArrowRight className="w-3 h-3" />
                        </Button>
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reading Paths */}
      <section className="py-14 bg-secondary/20 border-t border-border">
        <div className="container max-w-4xl">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2 font-sans">Choose Your Path</h2>
          <p className="text-muted-foreground font-sans mb-8 text-sm">
            How much time do you have? Start here.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {READING_PATHS.map((path, i) => (
              <div
                key={i}
                className="brand-card p-5 border-t-4"
                style={{ borderTopColor: path.color }}
              >
                <div className="text-base font-bold text-foreground font-sans mb-1">{path.label}</div>
                <div className="text-xs text-muted-foreground font-sans mb-4">{path.desc}</div>
                <ol className="space-y-2">
                  {path.steps.map((step, j) => (
                    <li key={j}>
                      <Link href={path.links[j]}>
                        <div className="flex items-center gap-2 text-sm font-sans text-muted-foreground hover:text-foreground transition-colors group cursor-pointer">
                          <span
                            className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                            style={{ backgroundColor: path.color }}
                          >
                            {j + 1}
                          </span>
                          <span className="group-hover:underline">{step}</span>
                          <ChevronRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content Index */}
      <section className="py-14">
        <div className="container max-w-4xl">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2 font-sans">Full Content Index</h2>
          <p className="text-muted-foreground font-sans mb-8 text-sm">Everything in the portal, at a glance.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Deep Dives */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-4 h-4 text-[#CC3333]" />
                <h3 className="text-sm font-bold text-foreground uppercase tracking-wider font-sans">Deep Dives</h3>
                <span className="text-xs text-muted-foreground font-sans">({DEEP_DIVES.length})</span>
              </div>
              <div className="space-y-1.5">
                {DEEP_DIVES.map((dd) => (
                  <Link key={dd.slug} href={`/deep-dives/${dd.slug}`}>
                    <div className="flex items-center gap-2 text-sm font-sans text-muted-foreground hover:text-foreground transition-colors group cursor-pointer py-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#CC3333] shrink-0" />
                      <span className="group-hover:underline">{dd.title}</span>
                      <span className="text-xs text-muted-foreground ml-auto">{dd.readingTime}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Workflows */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-4 h-4 text-[#002FA7]" />
                <h3 className="text-sm font-bold text-foreground uppercase tracking-wider font-sans">Workflows</h3>
                <span className="text-xs text-muted-foreground font-sans">({WORKFLOWS.length})</span>
              </div>
              <div className="space-y-1.5">
                {WORKFLOWS.map((wf) => (
                  <Link key={wf.slug} href={`/workflows/${wf.slug}`}>
                    <div className="flex items-center gap-2 text-sm font-sans text-muted-foreground hover:text-foreground transition-colors group cursor-pointer py-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#002FA7] shrink-0" />
                      <span className="group-hover:underline">{wf.title}</span>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Quick links */}
              <div className="mt-6 space-y-2">
                {[
                  { label: "Interactive Tools", href: "/tools", color: "#D4A017" },
                  { label: "AI Assistant", href: "/chat", color: "#CC3333" },
                  { label: "Glossary", href: "/glossary", color: "#002FA7" },
                ].map((item) => (
                  <Link key={item.href} href={item.href}>
                    <div
                      className="flex items-center gap-2 text-sm font-sans font-medium py-2 px-3 rounded-lg transition-all hover:shadow-sm cursor-pointer"
                      style={{ backgroundColor: `${item.color}10`, color: item.color }}
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                      {item.label}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PortalLayout>
  );
}
