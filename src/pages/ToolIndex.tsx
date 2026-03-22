import { Link } from "wouter";
import PortalLayout from "@/components/PortalLayout";
import { INTERACTIVE_TOOLS } from "@shared/content";
import { Zap } from "lucide-react";

export default function ToolIndex() {
  return (
    <PortalLayout>
      <div className="container py-12 lg:py-16 max-w-5xl">
        <div className="mb-10">
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">Interactive Tools</h1>
          <p className="text-muted-foreground font-sans">Calculators, roadmaps, and prototypes to explore the EuroclearN value proposition.</p>
          <div className="ec-divider mt-4" />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {INTERACTIVE_TOOLS.map((tool) => (
            <Link key={tool.slug} href={`/tools/${tool.slug}`}>
              <div className="brand-card p-6 group h-full">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center shrink-0">
                    <Zap className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors font-sans">
                    {tool.title}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed font-sans">{tool.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </PortalLayout>
  );
}
