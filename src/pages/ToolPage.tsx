import { useParams, Link } from "wouter";
import PortalLayout from "@/components/PortalLayout";
import { INTERACTIVE_TOOLS } from "@shared/content";
import { Button } from "@/components/ui/button";
import ValueCalculator from "@/components/tools/ValueCalculator";
import SNValueCalculator from "@/components/tools/SNValueCalculator";
import MigrationRoadmap from "@/components/tools/MigrationRoadmap";
import DistributorPortal from "@/components/tools/DistributorPortal";
import CredentialSimulator from "@/components/tools/CredentialSimulator";

const toolComponents: Record<string, React.ComponentType> = {
  "value-calculator": ValueCalculator,
  "sn-value-calculator": SNValueCalculator,
  "migration-roadmap": MigrationRoadmap,
  "distributor-portal": DistributorPortal,
  "credential-simulator": CredentialSimulator,
};

export default function ToolPage() {
  const { slug } = useParams<{ slug: string }>();
  const tool = INTERACTIVE_TOOLS.find((t) => t.slug === slug);

  if (!tool) {
    return (
      <PortalLayout>
        <div className="container py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4 font-sans">Tool Not Found</h1>
          <Link href="/tools"><Button variant="outline" className="rounded-full">Back to Tools</Button></Link>
        </div>
      </PortalLayout>
    );
  }

  const ToolComponent = toolComponents[tool.slug];

  return (
    <PortalLayout>
      <div className="container py-8 lg:py-12 max-w-5xl">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6 font-sans">
          <Link href="/tools"><span className="hover:text-primary transition-colors">Tools</span></Link>
          <span>/</span>
          <span className="text-foreground">{tool.title}</span>
        </div>
        <div className="mb-8">
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">{tool.title}</h1>
          <p className="text-muted-foreground font-sans">{tool.subtitle}</p>
          <div className="ec-divider mt-4" />
        </div>
        {ToolComponent ? <ToolComponent /> : (
          <div className="brand-card p-8 text-center">
            <p className="text-muted-foreground font-sans">This tool is being developed.</p>
          </div>
        )}
      </div>
    </PortalLayout>
  );
}
