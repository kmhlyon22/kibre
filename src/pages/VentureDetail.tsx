import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { SectionEyebrow } from "@/components/ui/section-eyebrow";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectVideoDialog } from "@/components/projects/ProjectVideoDialog";
import { VentureAnchorText } from "@/components/ventures/VentureAnchorText";
import { getVentureBySlug } from "@/data/ventures";
import { serviceDetails } from "@/data/service-details";
import { projects, type Project } from "@/data/projects";
import NotFound from "./NotFound";

export default function VentureDetail({ slug }: { slug: string }) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const venture = getVentureBySlug(slug);
  if (!venture) return <NotFound />;
  const service = serviceDetails[venture.serviceSlug];
  const deployments = projects.filter(project => venture.projectIds.includes(project.id));

  return (
    <Layout>
      <section className="bg-hero relative overflow-hidden py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-muted-foreground mb-8">
            <Link to="/" className="hover:text-primary">Home</Link><span aria-hidden="true">/</span>
            <Link to="/projects" className="hover:text-primary">Projects</Link><span aria-hidden="true">/</span>
            <span aria-current="page">{venture.name}</span>
          </nav>
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <SectionEyebrow>{venture.tagline}</SectionEyebrow>
              <h1 className="text-4xl md:text-5xl font-bold text-heading leading-tight mb-6">{venture.name}</h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">{venture.intro}</p>
              <Button asChild variant="hero" size="lg" className="h-auto whitespace-normal py-3 text-left">
                <a href={venture.url} target="_blank" rel="noopener">
                  {venture.linkLabel}
                  <ExternalLink className="h-5 w-5 shrink-0" aria-hidden="true" />
                </a>
              </Button>
            </div>
            <div className="aspect-[1200/630] w-full overflow-hidden rounded-lg border border-border bg-muted shadow-lg">
              <img src={venture.image} alt={venture.imageAlt} fetchPriority="high" loading="eager" decoding="async" width={1200} height={630} className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-background" aria-labelledby="venture-features">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <h2 id="venture-features" className="text-3xl font-bold text-heading mb-4">What {venture.shortName} handles for a gym</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">{venture.role}</p>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {venture.features.map(feature => (
              <li key={feature.title} className="project-card rounded-lg border p-5">
                <CheckCircle2 className="mb-4 h-6 w-6 text-primary" aria-hidden="true" />
                <h3 className="mb-2 text-lg font-bold leading-snug text-heading">{feature.title}</h3>
                <p className="project-description text-sm leading-7">{feature.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-secondary/30" aria-labelledby="venture-case-study">
        <div className="container mx-auto px-4 lg:px-8 grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionEyebrow>Case Study</SectionEyebrow>
            <h2 id="venture-case-study" className="text-3xl font-bold text-heading mb-6">{venture.caseStudy.heading}</h2>
            {venture.caseStudy.paragraphs.map(paragraph => (
              <p key={paragraph} className="text-muted-foreground leading-relaxed mb-5">{paragraph}</p>
            ))}
            <VentureAnchorText anchor={venture.anchors.page} url={venture.url} className="text-muted-foreground leading-relaxed" />
          </div>
          <div className="grid gap-6">
            {deployments.map(project => <ProjectCard key={project.id} project={project} onWatch={setSelectedProject} />)}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <h2 className="text-3xl font-bold text-heading mb-5">Built and supported by United Tech Ethiopia</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            {venture.shortName} comes from the same Addis Ababa team behind our{" "}
            <Link to={`/${venture.serviceSlug}`} className="text-primary font-medium underline underline-offset-4">{service.title}</Link>{" "}
            service. If your business needs a system shaped around a different industry, we can plan it with you.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild variant="hero" className="h-auto whitespace-normal py-3 text-left">
              <a href={venture.url} target="_blank" rel="noopener">{venture.linkLabel}<ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" /></a>
            </Button>
            <Button asChild variant="outline"><Link to="/contact">Talk to United Tech<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></Button>
          </div>
        </div>
      </section>
      <ProjectVideoDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
    </Layout>
  );
}
