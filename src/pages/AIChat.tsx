import PortalLayout from "@/components/PortalLayout";
import { Sparkles, Lock } from "lucide-react";

const SUGGESTED_PROMPTS = [
  "What is EuroclearN and how does it differ from the current Euroclear infrastructure?",
  "Explain the UNITS protocol three-plane architecture",
  "How do Token Programs replace traditional securities lifecycle management?",
  "What is the difference between proxy mode and native mode tokenisation?",
  "How does UILP enable atomic cross-CSD settlement?",
  "Explain the six Verifiable Credential types and their roles",
  "How does Continuous Economic Entitlement eliminate manufactured dividends?",
  "What is the migration roadmap from legacy to EuroclearN?",
  "How do P-tokets compare to ETFs? What is the cost advantage?",
  "Explain the structured notes opportunity with EUR 1,000 minimum tickets",
  "How does VC-06 automate withholding tax across jurisdictions?",
  "What is the commercial framework and revenue model for EuroclearN?",
  "How does EuroclearN integrate with the digital euro?",
  "What is the Collateral Highway transformation under EuroclearN?",
  "How does the credential model enable compliance by construction?",
  "What are the 10 UNITS-enabled opportunities for structured note distributors?",
];

export default function AIChat() {
  return (
    <PortalLayout>
      <div className="container py-8 lg:py-12 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">AI Assistant</h1>
          <p className="text-muted-foreground font-sans">Ask anything about EuroclearN, UNITS Protocol, or the migration roadmap.</p>
          <div className="ec-divider mt-4" />
        </div>

        {/* Coming soon notice */}
        <div className="flex flex-col items-center justify-center py-16">
          <div className="w-16 h-16 rounded-2xl ec-red-gradient flex items-center justify-center mb-6 shadow-lg">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-xl font-semibold text-foreground mb-3 font-sans">AI Assistant Coming Soon</h2>
          <p className="text-muted-foreground text-center max-w-md font-sans leading-relaxed mb-8">
            Our conversational AI assistant will be available in the authenticated version of this portal. 
            It can answer detailed questions about EuroclearN, the UNITS Protocol architecture, 
            migration roadmaps, and commercial frameworks.
          </p>
          
          <div className="brand-card p-6 max-w-lg w-full">
            <p className="text-sm font-semibold text-foreground mb-3 font-sans flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#CC3333]" />
              Sample questions the AI can answer:
            </p>
            <div className="grid gap-2">
              {SUGGESTED_PROMPTS.slice(0, 6).map((prompt, i) => (
                <div
                  key={i}
                  className="text-left p-3 rounded-lg bg-secondary/50 text-xs text-muted-foreground font-sans"
                >
                  {prompt}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}
