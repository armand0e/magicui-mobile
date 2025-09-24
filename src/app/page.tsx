import { Benefits } from "@/components/sections/benefits";
import { BentoGrid } from "@/components/sections/bento";
import { CTA } from "@/components/sections/cta";
import { FAQ } from "@/components/sections/faq";
import { FeatureHighlight } from "@/components/sections/feature-highlight";
import { FeatureScroll } from "@/components/sections/feature-scroll";
import { Features } from "@/components/sections/features";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { Pricing } from "@/components/sections/pricing";
import { Testimonials } from "@/components/sections/testimonials";
import { getWordPressSiteConfig } from "@/lib/wp-config";

export default async function Home() {
  const siteConfig = await getWordPressSiteConfig();

  return (
    <main className="relative">
      <Header siteConfig={siteConfig} />
      <Hero siteConfig={siteConfig} />
      <FeatureScroll siteConfig={siteConfig} />
      <FeatureHighlight siteConfig={siteConfig} />
      <BentoGrid siteConfig={siteConfig} />
      <Benefits siteConfig={siteConfig} />
      <Features siteConfig={siteConfig} />
      <Testimonials siteConfig={siteConfig} />
      <Pricing siteConfig={siteConfig} />
      <FAQ siteConfig={siteConfig} />
      <CTA siteConfig={siteConfig} />
      <Footer siteConfig={siteConfig} />
    </main>
  );
}
