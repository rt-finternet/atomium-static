import { useParams, Link } from "wouter";
import PortalLayout from "@/components/PortalLayout";
import { WORKFLOWS } from "@shared/content";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { workflowContent } from "@/lib/workflowContent";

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

  const content = workflowContent[wf.slug];

  return (
    <PortalLayout>
      <div className="container py-8 lg:py-12 max-w-4xl">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6 font-sans">
          <Link href="/workflows">
            <span className="hover:text-foreground transition-colors">Workflows</span>
          </Link>
          <span>/</span>
          <span className="text-foreground">{wf.title}</span>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-3">{wf.title}</h1>
          <p className="text-lg text-muted-foreground font-sans">{wf.subtitle}</p>
          <div className="ec-divider mt-6" />
        </div>

        {content ? (
          <div className="max-w-3xl">
            {content.overview && (
              <p className="text-sm text-muted-foreground leading-relaxed mb-8 font-sans">{content.overview}</p>
            )}

            <div className="space-y-6">
              {content.steps.map((step, i) => (
                <div key={i} className="relative flex gap-4">
                  {i < content.steps.length - 1 && (
                    <div className="absolute left-[19px] top-10 bottom-0 w-px bg-border" />
                  )}
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0 relative z-10">
                    <span className="text-white font-bold text-sm font-sans">{i + 1}</span>
                  </div>
                  <div className="brand-card p-5 flex-1">
                    <h3 className="text-base font-semibold text-foreground mb-2 font-sans">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3 font-sans">{step.description}</p>
                    {step.details && (
                      <ul className="space-y-1.5">
                        {step.details.map((d, j) => (
                          <li key={j} className="flex items-start gap-2 text-xs text-muted-foreground font-sans">
                            <CheckCircle2 className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {step.participants && (
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {step.participants.map((p, j) => (
                          <span key={j} className="reading-badge bg-[#CC3333]/10 text-[#CC3333] font-sans">
                            {p}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {content.outcome && (
              <div className="brand-card p-6 border-l-4 border-l-[#CC3333] mt-8">
                <h3 className="text-base font-semibold text-foreground mb-2 font-sans">Outcome</h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-sans">{content.outcome}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="brand-card p-8 text-center max-w-3xl">
            <p className="text-muted-foreground font-sans">Workflow content is being prepared.</p>
          </div>
        )}

        <div className="flex items-center justify-between mt-12 pt-8 border-t border-border max-w-3xl">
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
