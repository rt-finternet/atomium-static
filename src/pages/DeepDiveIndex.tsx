import { Link } from "wouter";
import PortalLayout from "@/components/PortalLayout";
import { DEEP_DIVES } from "@shared/content";
import { Clock } from "lucide-react";

export default function DeepDiveIndex() {
  const categories = [
    { key: "protocol", label: "Protocol & Architecture", color: "bg-[#CC3333]/10 text-[#CC3333]" },
    { key: "asset-class", label: "Asset Classes", color: "bg-emerald-100 text-emerald-700" },
    { key: "infrastructure", label: "Infrastructure", color: "bg-amber-100 text-amber-700" },
  ];

  return (
    <PortalLayout>
      <div className="container py-12 lg:py-16 max-w-5xl">
        <div className="mb-10">
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">Deep Dives</h1>
          <p className="text-muted-foreground font-sans">14 comprehensive explorations of EuroclearN architecture, asset classes, and infrastructure.</p>
          <div className="ec-divider mt-4" />
        </div>

        {categories.map((cat) => {
          const items = DEEP_DIVES.filter((d) => d.category === cat.key);
          if (items.length === 0) return null;
          return (
            <div key={cat.key} className="mb-10">
              <div className="flex items-center gap-2 mb-4">
                <span className={`reading-badge font-sans ${cat.color}`}>
                  {cat.label}
                </span>
                <span className="text-xs text-muted-foreground font-sans">{items.length} articles</span>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((dd) => (
                  <Link key={dd.slug} href={`/deep-dives/${dd.slug}`}>
                    <div className="brand-card p-5 group h-full flex flex-col">
                      <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors mb-2 font-sans">
                        {dd.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed flex-1 font-sans">
                        {dd.subtitle}
                      </p>
                      <div className="flex items-center gap-1 mt-3 text-xs text-muted-foreground font-sans">
                        <Clock className="w-3 h-3" />
                        {dd.readingTime}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </PortalLayout>
  );
}
