import PortalLayout from "@/components/PortalLayout";
import { Link } from "wouter";
import { ArrowRight, Shield, Zap, Globe, Layers, BookOpen, Workflow, Wrench, MessageSquare } from "lucide-react";

const HERO_STATS = [
  { value: "EUR 37.6T", label: "Assets Under Custody", highlight: true },
  { value: "EUR 1,071T", label: "Annual Transaction Value", highlight: true },
  { value: "50+", label: "Markets Connected", highlight: false },
  { value: "2,000+", label: "Participants", highlight: false },
];

const SECTIONS = [
  {
    title: "Executive Summary",
    description: "The 5-minute overview: what EuroclearN is, why it matters, and what we are proposing.",
    href: "/executive-summary",
    icon: Shield,
    recommended: true,
  },
  {
    title: "Proof of Value",
    description: "Quantified value drivers: settlement efficiency, collateral optimisation, revenue uplift.",
    href: "/proof-of-value",
    icon: Zap,
  },
  {
    title: "The Portfolio Toket",
    description: "The most transformative concept for a depository. 1 P-toket = 50 custody positions.",
    href: "/p-toket",
    icon: Layers,
    featured: true,
  },
  {
    title: "Deep Dives",
    description: "14 technical deep dives covering UNITS Protocol, tokenisation, settlement, and asset classes.",
    href: "/deep-dives",
    icon: BookOpen,
  },
  {
    title: "Workflows",
    description: "8 step-by-step workflows from bond issuance to collateral mobilisation.",
    href: "/workflows",
    icon: Workflow,
  },
  {
    title: "Interactive Tools",
    description: "Value calculators, migration roadmap, and distributor portal prototype.",
    href: "/tools",
    icon: Wrench,
  },
  {
    title: "AI Assistant",
    description: "Ask anything about EuroclearN. Get instant, contextual answers.",
    href: "/chat",
    icon: MessageSquare,
  },
];

export default function Home() {
  return (
    <PortalLayout>
      {/* Hero */}
      <section className="py-16 lg:py-28">
        <div className="container max-w-5xl">
          <div className="max-w-3xl">
            {/* Euroclear Red divider - brand signal */}
            <div className="ec-divider mb-6" />
            <p className="text-sm font-sans font-medium text-[#002FA7] uppercase tracking-wider mb-4">
              A Proposal by Finternet Labs
            </p>
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-[1.1] mb-6 tracking-tight">
              Euroclear<span className="text-[#CC3333]">N</span>
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground font-sans leading-relaxed mb-4">
              A Euroclear-operated identity, tokenisation and interoperability layer — 
              transforming <span className="ec-stat">EUR 37.6 trillion</span> in assets under custody into programmable, 
              identity-anchored securities infrastructure.
            </p>
            <p className="amber-tagline text-base font-sans mb-8">
              "Imagination &gt; Knowledge"
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/executive-summary">
                <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full ec-red-gradient text-white font-sans font-medium text-sm hover:opacity-90 transition-opacity shadow-sm">
                  Start Here: Executive Summary
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
              <Link href="/chat">
                <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#002FA7]/20 text-[#002FA7] font-sans font-medium text-sm hover:bg-[#002FA7]/5 transition-colors">
                  <MessageSquare className="w-4 h-4" />
                  Ask the AI Assistant
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar - Key figures in Euroclear Red per style guide */}
      <section className="py-8 border-y border-border bg-secondary/30">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {HERO_STATS.map((stat, i) => (
              <div key={i} className="text-center">
                <p className={`text-xl lg:text-2xl font-bold font-sans ${stat.highlight ? "text-[#CC3333]" : "text-foreground"}`}>
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground font-sans mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reading Paths */}
      <section className="py-12 lg:py-16">
        <div className="container max-w-5xl">
          <div className="mb-8">
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2 ec-section-header">Explore the Proposal</h2>
            <p className="text-muted-foreground font-sans mt-4">
              Choose your entry point based on your role and available time.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SECTIONS.map((section, i) => {
              const Icon = section.icon;
              return (
                <Link key={i} href={section.href}>
                  <div className={`${section.featured ? "brand-card-red" : "brand-card"} p-5 h-full group`}>
                    {section.recommended && (
                      <span className="reading-badge bg-[#CC3333]/10 text-[#CC3333] font-sans text-[10px] mb-3 inline-block">
                        Start Here
                      </span>
                    )}
                    {section.featured && (
                      <span className="reading-badge bg-[#CC3333]/10 text-[#CC3333] font-sans text-[10px] mb-3 inline-block">
                        Featured
                      </span>
                    )}
                    <div className={`w-8 h-8 rounded-lg ${section.featured ? "bg-[#CC3333]/10" : "bg-[#CC3333]/5"} flex items-center justify-center mb-3`}>
                      <Icon className={`w-4 h-4 ${section.featured ? "text-[#CC3333]" : "text-[#CC3333]/70"}`} />
                    </div>
                    <h3 className="font-semibold text-foreground font-sans mb-1 group-hover:text-[#CC3333] transition-colors">
                      {section.title}
                    </h3>
                    <p className="text-xs text-muted-foreground font-sans leading-relaxed">
                      {section.description}
                    </p>
                    <div className="mt-3 flex items-center gap-1 text-xs text-[#CC3333] font-sans font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      Explore <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Confidentiality Notice */}
      <section className="py-8 border-t border-border">
        <div className="container max-w-5xl text-center">
          <div className="ec-divider mx-auto mb-4" />
          <p className="text-xs text-muted-foreground font-sans">
            This portal contains highly restricted material prepared by Finternet Labs for Euroclear. 
            Distribution or reproduction without written consent is prohibited.
          </p>
          <p className="text-xs text-muted-foreground font-sans mt-1">
            Author: Rajeev Tummala · <span className="text-[#002FA7]">Finternet Labs</span>
          </p>
        </div>
      </section>
    </PortalLayout>
  );
}
