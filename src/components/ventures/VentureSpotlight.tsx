import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionEyebrow } from "@/components/ui/section-eyebrow";
import { VentureAnchorText } from "@/components/ventures/VentureAnchorText";
import type { Venture } from "@/data/ventures";

export function VentureSpotlight({ venture }: { venture: Venture }) {
  return (
    <section className="py-16 lg:py-24 bg-background" aria-labelledby={`spotlight-${venture.slug}`}>
      <div className="container mx-auto px-4 lg:px-8">
        <article className="project-card grid gap-8 rounded-lg border p-4 sm:p-6 lg:grid-cols-2 lg:items-center lg:gap-12 lg:p-8">
          <div className="aspect-[1200/630] overflow-hidden rounded-md border border-border bg-muted">
            <img src={venture.image} alt={venture.imageAlt} loading="lazy" decoding="async" width={1200} height={630} className="h-full w-full object-cover" />
          </div>
          <div>
            <SectionEyebrow>Featured Vertical Solution</SectionEyebrow>
            <h2 id={`spotlight-${venture.slug}`} className="mb-2 text-2xl md:text-3xl font-bold leading-snug text-heading">{venture.spotlight.heading}</h2>
            <p className="project-category mb-4 text-xs font-bold uppercase leading-relaxed">{venture.tagline}</p>
            <p className="project-description mb-4 text-sm leading-7">{venture.spotlight.text}</p>
            <VentureAnchorText anchor={venture.anchors.service} url={venture.url} className="project-description mb-7 text-sm leading-7" />
            <div className="flex flex-wrap gap-4">
              <Button asChild>
                <Link to={venture.path}>Read the {venture.shortName} case study<ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link>
              </Button>
              <Button asChild variant="outline" className="h-auto whitespace-normal py-2 text-left">
                <a href={venture.url} target="_blank" rel="noopener">{venture.linkLabel}<ExternalLink className="ml-2 h-4 w-4 shrink-0" aria-hidden="true" /></a>
              </Button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
