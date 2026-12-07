import { Star, Quote } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/section-eyebrow";
import afroTattooLogo from "@/assets/clients/afro-tattoo-logo.webp";
import honeyBadgerLogo from "@/assets/clients/honey-badger-logo-new.webp";
import kmgLogo from "@/assets/clients/kmg-logo.webp";
import unitedConstructionLogo from "@/assets/clients/ucon-logo-new.webp";
import afroEagleLogo from "@/assets/clients/afro-eagle-logo.webp";

const MAPS_URL = "https://maps.app.goo.gl/aChkWngdQGw49bRq9";
export const googleReviewCount = 25;

const reviews = [
  { name: "Kaleab Solomon", role: "Owner, Afro Tattoo Studio", logo: afroTattooLogo, text: "As the owner of Afro Tattoo Studio in Addis Ababa, I cannot highly recommend Kibreab and the United Tech team enough. They built a top-notch, visually stunning website for us with incredible SEO performance." },
  { name: "HoneyBadger Ethiopia", role: "HoneyBadger Courses", logo: honeyBadgerLogo, text: "United Tech built our course selling platform. They are very professional and skilled. I definitely recommend them. They are the best software company in Ethiopia!" },
  { name: "KMG Smart Maintenance", role: "Owner, KMG Electrical & Sanitary Group", logo: kmgLogo, text: "United Tech built a quality website for us — definitely recommend it. One of the best software companies in Addis Ababa, Ethiopia." },
  { name: "United Construction", role: "United Construction Team", logo: unitedConstructionLogo, text: "As United construction team, we would like to give our heartfelt appreciation to the united tech team for developing and indexing a quality website for our company!" },
  { name: "atyano Fetsum", role: "Afro-Eagle E-M Engineering and Trading PLC", logo: afroEagleLogo, text: "Excellent Website Development Service\n\nWe are very pleased with the outstanding service provided by United Tech in developing our official company website. Their professionalism, technical expertise, commitment, and attention to detail have resulted in a high-quality website with excellent performance, a modern design, and a user-friendly interface.\n\nThe entire experience has been highly satisfactory, and we truly appreciate their dedication to delivering a reliable and professional digital solution for our company.\n\nWe highly recommend United Tech to anyone looking for quality website development services. Thank you for your excellent work and continued commitment to customer satisfaction!" },
];

export function ReviewsSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <SectionEyebrow>Client Reviews</SectionEyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-heading mt-3 mb-4">What Our Clients Say</h2>
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <div className="flex">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}</div>
            <span className="font-semibold text-heading">5.0</span>
            <span>· {googleReviewCount} Google reviews</span>
          </div>
        </div>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 items-start">
          {reviews.map((r) => (
            <div key={r.name} className="relative rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all">
              <Quote className="absolute top-5 right-5 w-8 h-8 text-primary/15" />
              <div className="flex mb-4">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}</div>
              <p className="text-foreground/80 mb-6 leading-relaxed whitespace-pre-line">“{r.text}”</p>
              <div className="flex items-center gap-3">
                <img src={r.logo} alt={r.name} loading="lazy" className="w-12 h-12 shrink-0 rounded-full object-contain bg-card border border-border p-1" />
                <div className="min-w-0">
                  <p className="font-semibold text-heading">{r.name}</p>
                  <p className="text-xs text-muted-foreground">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">See all reviews on Google →</a>
        </div>
      </div>
    </section>
  );
}
