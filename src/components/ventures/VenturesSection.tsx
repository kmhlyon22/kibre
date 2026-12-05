import { Link } from "react-router-dom";
import { ArrowRight, Check, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionEyebrow } from "@/components/ui/section-eyebrow";
import { ventures } from "@/data/ventures";

export function VenturesSection() {
  return (
    <section className="py-20 lg:py-28 bg-secondary/30" aria-labelledby="ventures-heading">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <SectionEyebrow>Our Ventures</SectionEyebrow>
          <h2 id="ventures-heading" className="text-3xl md:text-5xl font-bold text-heading mb-3">
            Products We Build and Run
          </h2>
          <p className="text-muted-foreground">
            Alongside client work, United Tech Ethiopia develops and supports its own software products.
          </p>
        </div>

        {ventures.map((venture) => (
          <article
            key={venture.url}
            className="project-card grid gap-8 rounded-lg border p-4 sm:p-6 lg:grid-cols-2 lg:items-center lg:gap-12 lg:p-8"
          >
            <div className="aspect-[1200/630] overflow-hidden rounded-md border border-border bg-muted">
              <img
                src={venture.image}
                alt={venture.imageAlt}
                loading="lazy"
                decoding="async"
                width={1200}
                height={630}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="project-category mb-2 text-xs font-bold uppercase leading-relaxed">{venture.tagline}</p>
              <h3 className="mb-4 text-2xl md:text-3xl font-bold leading-snug text-heading">{venture.name}</h3>
              <p className="project-description mb-4 text-sm leading-7">{venture.role}</p>
              <p className="mb-5 text-sm font-semibold leading-7 text-heading">{venture.highlight}</p>
              <ul className="mb-7 grid gap-2 sm:grid-cols-2">
                {venture.features.map((feature) => (
                  <li key={feature.title} className="project-description flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    {feature.title}
                  </li>
                ))}
              </ul>
              <Button asChild size="lg" className="h-auto whitespace-normal py-3 text-left">
                <a href={venture.url} target="_blank" rel="noopener">
                  {venture.linkLabel}
                  <ExternalLink className="ml-2 h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </Button>
              <p className="mt-5">
                <Link to={venture.path} className="project-action inline-flex items-center gap-2 text-sm font-bold underline underline-offset-4">
                  Read the {venture.shortName} case study
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
