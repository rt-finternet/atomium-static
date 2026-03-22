import { useParams, Link } from "wouter";
import PortalLayout from "@/components/PortalLayout";
import { WORKFLOWS } from "@shared/content";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import WorkflowSimulator from "@/components/WorkflowSimulator";
import { workflowSimulatorData } from "@/lib/workflowSimulatorData";

export default function WorkflowPage() {
  const { slug } = useParams<{ slug: string }>();
  const wf = WORKFLOWS.find((w) => w.slug === slug);
  const currentIndex = WORKFLOWS.findIndex((w) => w.slug === slug);
  const prev = currentIndex > 0 ? WORKFLOWS[currentIndex - 1] : null;
  const next = currentIndex < WORKFLOWS.length - 1 ? WORKFLOWS[currentIndex + 1] : null;

  if (!wf) {
    return (
      <PortalLayout>
        <div className="container py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4 font-sans">Workflow Not Found</h1>
          <Link href="/workflows">
            <Button variant="outline" className="rounded-full font-sans">Back to Workflows</Button>
          </Link>
        </div>
      </PortalLayout>
    );
  }

  const simData = workflowSimulatorData[wf.slug];

  return (
    <PortalLayout>
      <div className="container py-8 lg:py-12 max-w-5xl">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6 font-sans">
          <Link href="/workflows">
            <span className="hover:text-foreground transition-colors cursor-pointer">Workflows</span>
          </Link>
          <span>/</span>
          <span className="text-foreground">{wf.title}</span>
        </div>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <span className="reading-badge bg-primary/10 text-primary font-sans">Interactive Simulation</span>
            <span className="reading-badge bg-muted text-muted-foreground font-sans">
              {simData ? simData.steps.length : 0} Steps
            </span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-3">{wf.title}</h1>
          <p className="text-lg text-muted-foreground font-sans">{wf.subtitle}</p>
          {simData && (
            <p className="text-sm text-muted-foreground font-sans mt-2 italic">{simData.subtitle}</p>
          )}
          <div className="ec-divider mt-6" />
        </div>

        {/* Simulator or Fallback */}
        {simData ? (
          <WorkflowSimulator key={wf.slug} data={simData} />
        ) : (
          <div className="brand-card p-8 text-center">
            <p className="text-muted-foreground font-sans">Workflow simulation is being prepared.</p>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
          {prev ? (
            <Link href={`/workflows/${prev.slug}`}>
              <Button variant="ghost" className="gap-2 text-sm font-sans">
                <ArrowLeft className="w-4 h-4" /> {prev.title}
              </Button>
            </Link>
          ) : <div />}
          {next ? (
            <Link href={`/workflows/${next.slug}`}>
              <Button variant="ghost" className="gap-2 text-sm font-sans">
                {next.title} <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          ) : <div />}
        </div>
      </div>
    </PortalLayout>
  );
}
