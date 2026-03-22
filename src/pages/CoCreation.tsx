import { Link } from "wouter";
import PortalLayout from "@/components/PortalLayout";
import {
  ArrowRight,
  Building2,
  Cloud,
  Code2,
  Cpu,
  Globe,
  Handshake,
  Layers,
  Shield,
  Users,
  Zap,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

const PHASES = [
  {
    phase: "Phase 1",
    title: "Discovery & Architecture",
    duration: "3 months",
    description:
      "Joint workshops to map Euroclear's existing infrastructure to the UNITS protocol architecture. Define the target operating model, identify pilot asset classes, and establish governance framework.",
    deliverables: [
      "Architecture blueprint aligned to Euroclear's technology stack",
      "Pilot scope definition (asset class, market, participant set)",
      "Regulatory alignment assessment (CSDR, MiCA, DLT Pilot Regime)",
      "Integration mapping with TCS BaNCS, Microsoft Azure, and existing systems",
    ],
    color: "#CC3333",
  },
  {
    phase: "Phase 2",
    title: "Proof of Concept",
    duration: "6 months",
    description:
      "Build a working prototype on a controlled environment. Demonstrate end-to-end toket lifecycle — issuance, settlement (UILP), corporate actions via Token Programs, and P-Toket composition — with real participant workflows.",
    deliverables: [
      "Working UNITS protocol implementation on Euroclear infrastructure",
      "DvP settlement demonstration using UILP",
      "Token Program execution for corporate actions",
      "P-Toket composition and decomposition with live data",
      "Participant portal with credential-based access",
    ],
    color: "#002FA7",
  },
  {
    phase: "Phase 3",
    title: "Pilot & Validation",
    duration: "9–12 months",
    description:
      "Controlled production pilot with selected participants. Validate settlement efficiency, operational resilience, and regulatory compliance. Measure value creation against baseline metrics.",
    deliverables: [
      "Live pilot with 3–5 participants across 1–2 asset classes",
      "Performance benchmarks vs. legacy settlement",
      "Regulatory sandbox approval (where applicable)",
      "Participant feedback and iteration cycle",
      "Commercial model validation",
    ],
    color: "#CC3333",
  },
  {
    phase: "Phase 4",
    title: "Scale & Operate",
    duration: "Ongoing",
    description:
      "Euroclear operates and maintains the platform. Finternet Labs provides ongoing protocol evolution, new asset class support, and advanced capability development through the SI partner ecosystem.",
    deliverables: [
      "Full production deployment across target asset classes",
      "Euroclear-operated infrastructure with Finternet Labs advisory",
      "Continuous protocol evolution and new capability releases",
      "Expansion to additional markets and participant segments",
    ],
    color: "#002FA7",
  },
];

const PARTNERS = [
  {
    name: "TCS",
    role: "Core Infrastructure Partner",
    relationship: "10+ year partnership since 2014",
    detail:
      "TCS BaNCS powers Euroclear's post-trade processing across 120 countries. The UNITS protocol integration would extend BaNCS capabilities with native toket settlement, Token Program execution, and P-Toket lifecycle management — a natural evolution of the existing corporate actions platform.",
    icon: Cpu,
    potential: false,
  },
  {
    name: "Capgemini",
    role: "Digital FMI Integration Partner",
    relationship: "D-FMI platform collaboration since 2023",
    detail:
      "Capgemini led the integration and orchestration of Euroclear's Digital Financial Market Infrastructure (D-FMI) and Digital Securities Issuance (D-SI) service. Their DLT integration expertise makes them a natural SI partner for UNITS protocol deployment alongside existing digital asset infrastructure.",
    icon: Layers,
    potential: false,
  },
  {
    name: "Microsoft",
    role: "Cloud & AI Platform Partner",
    relationship: "7-year strategic partnership (2025–2032)",
    detail:
      "Euroclear's strategic cloud partner providing Azure infrastructure, AI capabilities, and data platform services. The UNITS protocol's SDAA (Sense-Decide-Act-Audit) loop and agentic intelligence layer could leverage Azure's AI services, while the settlement infrastructure benefits from Azure's enterprise-grade security and compliance certifications.",
    icon: Cloud,
    potential: true,
  },
  {
    name: "Cognizant",
    role: "AI Analytics Partner",
    relationship: "Via Meritsoft acquisition, EasyFocus+ platform",
    detail:
      "Cognizant's Meritsoft powers Euroclear's AI-driven settlement analytics (EasyFocus+). The predictive analytics capabilities for matching and settlement issues could be extended to UNITS protocol settlement, providing real-time intelligence on toket settlement efficiency and exception management.",
    icon: Zap,
    potential: false,
  },
];

const ROLES = [
  {
    entity: "Euroclear",
    role: "Operator & Owner",
    responsibilities: [
      "Owns and operates the production infrastructure",
      "Manages participant relationships and onboarding",
      "Ensures regulatory compliance and reporting",
      "Drives commercial strategy and market adoption",
      "Governs the platform evolution roadmap",
    ],
    color: "#CC3333",
    icon: Building2,
  },
  {
    entity: "Finternet Labs",
    role: "Protocol Architect & Advisor",
    responsibilities: [
      "Designed and maintains the UNITS protocol specification",
      "Provides architecture guidance and protocol evolution",
      "Delivers new capability development (P-Toket, UILP, Token Programs)",
      "Supports regulatory engagement with technical expertise",
      "Trains SI partners on protocol implementation",
    ],
    color: "#002FA7",
    icon: Code2,
  },
  {
    entity: "System Integrator",
    role: "Implementation Partner",
    responsibilities: [
      "Executes the technical integration with Euroclear's stack",
      "Builds participant-facing applications and portals",
      "Manages migration from legacy to UNITS-based settlement",
      "Provides ongoing support and maintenance",
      "Ensures interoperability with existing market infrastructure",
    ],
    color: "#666666",
    icon: Users,
  },
];

export default function CoCreation() {
  return (
    <PortalLayout>
      <div className="min-h-screen bg-background">
        {/* Hero */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-white to-[#FAFAFA]">
          <div className="container">
            <div className="max-w-4xl">
              <div className="ec-divider mb-6" />
              <p className="text-sm font-sans font-semibold text-[#CC3333] uppercase tracking-wider mb-4">
                Co-Creation Framework
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
                Building the Future of Securities Infrastructure{" "}
                <span className="text-[#CC3333]">Together</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-4 font-sans max-w-3xl">
                A partnership model where Euroclear operates and maintains the platform,
                Finternet Labs provides the protocol architecture and ongoing innovation,
                and established system integrators from Euroclear's existing ecosystem
                deliver the implementation.
              </p>
              <p className="amber-tagline text-base font-sans">
                "Imagination &gt; Knowledge"
              </p>
            </div>
          </div>
        </section>

        {/* The Partnership Model */}
        <section className="py-16 md:py-20">
          <div className="container">
            <div className="ec-divider mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              The Partnership Model
            </h2>
            <p className="text-lg text-muted-foreground font-sans mb-12 max-w-3xl">
              This is not a vendor engagement. It is a co-creation between a world-class
              financial market infrastructure and the team that defined the protocol for
              programmable value.
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              {ROLES.map((r) => (
                <div key={r.entity} className="brand-card p-8" style={{ borderTop: `3px solid ${r.color}` }}>
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: `${r.color}10` }}
                  >
                    <r.icon className="w-6 h-6" style={{ color: r.color }} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-1">{r.entity}</h3>
                  <p className="text-sm font-sans font-semibold mb-4" style={{ color: r.color }}>
                    {r.role}
                  </p>
                  <ul className="space-y-2.5">
                    {r.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground font-sans">
                        <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" style={{ color: r.color }} />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Finternet Labs */}
        <section className="py-16 md:py-20 bg-gradient-to-b from-[#FAFAFA] to-white">
          <div className="container">
            <div className="ec-divider mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Finternet Labs
            </h2>
            <p className="text-lg text-muted-foreground font-sans mb-12 max-w-3xl">
              Finternet Labs is not a systems integrator or a technology vendor. It is a
              frontier research lab that has already built what others are still theorising about.
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="brand-card-red p-8">
                <h3 className="text-xl font-bold text-foreground mb-4">
                  What Finternet Labs Brings
                </h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "The UNITS Protocol",
                      desc: "The complete specification for programmable securities — toket lifecycle, Token Programs, credential model, and settlement mechanics. Not a whitepaper. A working architecture.",
                    },
                    {
                      title: "The P-Toket Concept",
                      desc: "A fundamentally new instrument type that transforms the depository revenue model: 1 P-toket = 50 custody positions instead of 1 fund unit = 1 position.",
                    },
                    {
                      title: "The SDAA Loop",
                      desc: "Sense-Decide-Act-Audit — the agentic intelligence framework that makes securities infrastructure autonomous, not just automated.",
                    },
                    {
                      title: "The Credential Model",
                      desc: "Verifiable credentials for participant identity, regulatory compliance, and access control — replacing manual KYC with cryptographic proof.",
                    },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#CC3333] mt-2.5 shrink-0" />
                      <div>
                        <p className="text-sm font-sans font-semibold text-foreground">{item.title}</p>
                        <p className="text-sm text-muted-foreground font-sans mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="brand-card p-8" style={{ borderTop: "3px solid #002FA7" }}>
                <h3 className="text-xl font-bold text-foreground mb-4">
                  The Frontier Advantage
                </h3>
                <p className="text-sm text-muted-foreground font-sans mb-6">
                  The team that built this portal — the architecture, the content, the interactive
                  tools, the AI assistant — is the same team that would architect Euroclear's
                  next-generation infrastructure. The medium is the proof of capability.
                </p>
                <div className="space-y-4">
                  {[
                    "Defined the UNITS protocol before the market had a name for it",
                    "Built working implementations, not just specifications",
                    "Designed for regulatory reality (CSDR, MiCA, DLT Pilot Regime)",
                    "Created the P-Toket concept that no other team has proposed",
                    "Engineered the UILP settlement mechanism for atomic DvP",
                    "Developed the credential model for verifiable participant identity",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#002FA7] mt-0.5 shrink-0" />
                      <p className="text-sm text-muted-foreground font-sans">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Euroclear's Ecosystem Partners */}
        <section className="py-16 md:py-20">
          <div className="container">
            <div className="ec-divider mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Leveraging Euroclear's Existing Ecosystem
            </h2>
            <p className="text-lg text-muted-foreground font-sans mb-4 max-w-3xl">
              The UNITS protocol implementation does not require new vendor relationships.
              It works through the system integrators and technology partners already embedded
              in Euroclear's infrastructure — ensuring operational continuity, institutional
              knowledge, and proven delivery capability.
            </p>
            <p className="text-sm text-muted-foreground font-sans mb-12 max-w-3xl">
              The partners below are not limited to this list. Euroclear may choose any
              qualified SI partner from its ecosystem.
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              {PARTNERS.map((p) => (
                <div key={p.name} className="brand-card p-8 relative">
                  {p.potential && (
                    <span className="absolute top-4 right-4 text-[10px] font-sans font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#002FA7]/10 text-[#002FA7]">
                      Strategic Partner
                    </span>
                  )}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#CC3333]/5 flex items-center justify-center shrink-0">
                      <p.icon className="w-6 h-6 text-[#CC3333]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground">{p.name}</h3>
                      <p className="text-sm font-sans font-semibold text-[#CC3333]">{p.role}</p>
                      <p className="text-xs text-muted-foreground font-sans mt-0.5">{p.relationship}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                    {p.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Additional partners note */}
            <div className="mt-8 brand-card p-6 bg-gradient-to-r from-[#CC3333]/3 to-[#002FA7]/3">
              <div className="flex items-start gap-4">
                <Globe className="w-6 h-6 text-[#CC3333] shrink-0 mt-1" />
                <div>
                  <p className="text-sm font-sans font-semibold text-foreground mb-1">
                    Open Ecosystem Approach
                  </p>
                  <p className="text-sm text-muted-foreground font-sans">
                    The co-creation framework is designed to work with any qualified system
                    integrator in Euroclear's ecosystem. Beyond the partners listed above,
                    this includes but is not limited to Google, Amazon Web Services, Accenture,
                    Infosys, and other global technology firms. Euroclear retains full
                    discretion over partner selection based on capability, cost, and strategic fit.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Engagement Phases */}
        <section className="py-16 md:py-20 bg-gradient-to-b from-[#FAFAFA] to-white">
          <div className="container">
            <div className="ec-divider mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Engagement Roadmap
            </h2>
            <p className="text-lg text-muted-foreground font-sans mb-12 max-w-3xl">
              A phased approach that de-risks the journey from concept to production,
              with clear deliverables and decision gates at each stage.
            </p>

            <div className="space-y-6">
              {PHASES.map((phase, i) => (
                <div key={phase.phase} className="brand-card p-8 relative overflow-hidden">
                  {/* Phase indicator bar */}
                  <div
                    className="absolute left-0 top-0 bottom-0 w-1.5"
                    style={{ background: phase.color }}
                  />
                  <div className="pl-4">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span
                            className="text-xs font-sans font-bold uppercase tracking-wider px-3 py-1 rounded-full text-white"
                            style={{ background: phase.color }}
                          >
                            {phase.phase}
                          </span>
                          <span className="text-xs font-sans text-muted-foreground">
                            {phase.duration}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-foreground">{phase.title}</h3>
                      </div>
                      {i < PHASES.length - 1 && (
                        <div className="hidden md:flex items-center gap-1 text-muted-foreground">
                          <ChevronRight className="w-4 h-4" />
                          <span className="text-xs font-sans">Next: {PHASES[i + 1].title}</span>
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground font-sans mb-5 max-w-3xl">
                      {phase.description}
                    </p>
                    <div>
                      <p className="text-xs font-sans font-semibold text-foreground uppercase tracking-wider mb-3">
                        Key Deliverables
                      </p>
                      <div className="grid md:grid-cols-2 gap-2">
                        {phase.deliverables.map((d, j) => (
                          <div key={j} className="flex items-start gap-2">
                            <CheckCircle2
                              className="w-3.5 h-3.5 mt-0.5 shrink-0"
                              style={{ color: phase.color }}
                            />
                            <span className="text-sm text-muted-foreground font-sans">{d}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Governance & IP */}
        <section className="py-16 md:py-20">
          <div className="container">
            <div className="ec-divider mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Governance & Intellectual Property
            </h2>
            <p className="text-lg text-muted-foreground font-sans mb-12 max-w-3xl">
              Clear ownership boundaries that protect both parties and enable long-term
              collaboration.
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="brand-card-red p-8">
                <Shield className="w-8 h-8 text-[#CC3333] mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-4">Euroclear Owns</h3>
                <ul className="space-y-3">
                  {[
                    "Production infrastructure and all operational data",
                    "Client relationships and participant agreements",
                    "Regulatory licences and compliance obligations",
                    "Custom implementations built on the UNITS protocol",
                    "Commercial terms and pricing for participants",
                    "Platform roadmap priorities and feature sequencing",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground font-sans">
                      <CheckCircle2 className="w-4 h-4 text-[#CC3333] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="brand-card p-8" style={{ borderTop: "3px solid #002FA7" }}>
                <Handshake className="w-8 h-8 text-[#002FA7] mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-4">Finternet Labs Retains</h3>
                <ul className="space-y-3">
                  {[
                    "UNITS protocol specification and core IP",
                    "Protocol evolution and version management",
                    "Right to license the protocol to non-competing FMIs",
                    "Research publications and thought leadership",
                    "Training and certification programmes for SI partners",
                    "Advisory role in architecture decisions",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground font-sans">
                      <CheckCircle2 className="w-4 h-4 text-[#002FA7] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-20 bg-gradient-to-b from-[#FAFAFA] to-white">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <div className="ec-divider mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                The Next Step
              </h2>
              <p className="text-lg text-muted-foreground font-sans mb-8">
                We propose a 2-hour discovery workshop with Euroclear's technology leadership
                and Finternet Labs to map the UNITS protocol architecture to Euroclear's
                existing infrastructure and identify the optimal pilot scope.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/executive-summary">
                  <span className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full ec-red-gradient text-white font-sans font-medium text-sm hover:opacity-90 transition-opacity shadow-md">
                    Read the Executive Summary
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
                <Link href="/proof-of-value">
                  <span className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-[#002FA7] text-[#002FA7] font-sans font-medium text-sm hover:bg-[#002FA7]/5 transition-colors">
                    View Proof of Value
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </div>
              <p className="text-xs text-muted-foreground font-sans mt-8">
                This proposal is confidential and intended solely for Euroclear Group leadership.
              </p>
            </div>
          </div>
        </section>
      </div>
    </PortalLayout>
  );
}
