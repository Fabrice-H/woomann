import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { HeroSection } from "@/components/sections/HeroSection";
import { MarqueeSection } from "@/components/sections/MarqueeSection";
import { ManifestoSection } from "@/components/sections/ManifestoSection";
import { CollectionsSection } from "@/components/sections/CollectionsSection";
import { BestSellersSection } from "@/components/sections/BestSellersSection";
import { LookbookSection } from "@/components/sections/LookbookSection";
import { ValuesSection } from "@/components/sections/ValuesSection";
import { UniversSection } from "@/components/sections/UniversSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { NewsletterSection } from "@/components/sections/NewsletterSection";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <MarqueeSection />
        <ManifestoSection />
        <CollectionsSection />
        <BestSellersSection />
        <LookbookSection />
        <ValuesSection />
        <UniversSection />
        <TestimonialsSection />
        <NewsletterSection />
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
