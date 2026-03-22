import { Link } from "wouter";
import PortalLayout from "@/components/PortalLayout";
import { WORKFLOWS } from "@shared/content";

export default function WorkflowIndex() {
  return (
    <PortalLayout>
      <div className="container py-12 lg:py-16 max-w-5xl">
        <div className="mb-10">
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">Workflows</h1>
          <p className="text-muted-foreground font-sans">Step-by-step process visualisations for EuroclearN operations.</p>
          <div className="ec-divider mt-4" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {WORKFLOWS.map((wf) => (
            <Link key={wf.slug} href={`/workflows/${wf.slug}`}>
              <div className="brand-card p-5 group h-full flex flex-col">
                <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors mb-2 font-sans">
                  {wf.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1 font-sans">
                  {wf.subtitle}
                </p>
                <div className="flex items-center gap-2 mt-3">
                  <span className="reading-badge bg-[#CC3333]/10 text-[#CC3333] font-sans">
                    {wf.steps} steps
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </PortalLayout>
  );
}
