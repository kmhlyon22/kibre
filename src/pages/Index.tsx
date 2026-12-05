import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { ClientsSection } from "@/components/home/ClientsSection";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { ProjectsShowcase } from "@/components/home/ProjectsShowcase";
import { VenturesSection } from "@/components/ventures/VenturesSection";
import { StatsSection } from "@/components/home/StatsSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { CTASection } from "@/components/home/CTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <ClientsSection />
      <ServicesPreview />
      <VenturesSection />
      <ProjectsShowcase />
      <StatsSection />
      <WhyChooseSection />
      <ProcessSection />
      <ReviewsSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
