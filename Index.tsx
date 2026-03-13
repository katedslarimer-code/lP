import AnnouncementBar from "@/components/landing/AnnouncementBar";
import FloatingNavbar from "@/components/landing/FloatingNavbar";
import HeroSection from "@/components/landing/HeroSection";
import MarketAwarenessSection from "@/components/landing/MarketAwarenessSection";
import MarqueeTicker from "@/components/landing/MarqueeTicker";
import OutcomesSection from "@/components/landing/OutcomesSection";
import WhyAIFailsSection from "@/components/landing/WhyAIFailsSection";
import CurriculumSection from "@/components/landing/CurriculumSection";
import AboutBrandSection from "@/components/landing/AboutBrandSection";
import SANGValueSection from "@/components/landing/SANGValueSection";
import TestimonialSection from "@/components/landing/TestimonialSection";
import OfferSection from "@/components/landing/OfferSection";
import FAQSection from "@/components/landing/FAQSection";
import FinalCTA from "@/components/landing/FinalCTA";
import StickyMobileCTA from "@/components/landing/StickyMobileCTA";

const Index = () => {
  return (
    <div className="min-h-screen bg-background grid-texture">
      <AnnouncementBar />
      <FloatingNavbar />

      {/* Hero Zone */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] bg-[hsla(338,100%,59%,0.06)] blur-[150px] rounded-full" />
          <div className="absolute top-[40%] -right-[10%] w-[40vw] h-[40vw] bg-[hsla(228,60%,40%,0.08)] blur-[150px] rounded-full" />
        </div>

        <HeroSection />
      </div>

      {/* Market awareness — why AI matters now */}
      <MarketAwarenessSection />

      {/* Outcomes — proof of output */}
      <OutcomesSection />




      {/* Why AI fails — pain amplifier */}
      <CurriculumSection />

      
      <AboutBrandSection />
      <SANGValueSection />
      <TestimonialSection />
      <OfferSection />
      <FAQSection />
      <FinalCTA />

      <footer className="border-t border-border py-8 md:py-12 px-5 md:px-8">
        <div className="container-section text-center space-y-3 md:space-y-4">
          <p className="text-xs md:text-sm text-muted-foreground">
            © 2026 Khóa Học Bản Sao AI. All rights reserved.
          </p>
          <div className="flex items-center justify-center gap-4 md:gap-6 text-xs md:text-sm text-muted-foreground/60">
            <a href="#" className="hover:text-foreground transition-colors py-2">Chính sách bảo mật</a>
            <a href="#" className="hover:text-foreground transition-colors py-2">Điều khoản dịch vụ</a>
          </div>
        </div>
      </footer>

      <StickyMobileCTA />
    </div>
  );
};

export default Index;