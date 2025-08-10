import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import FeaturedProfiles from "@/components/featured-profiles";
import FeaturesSection from "@/components/features-section";
import SuccessStories from "@/components/success-stories";
import RegistrationCta from "@/components/registration-cta";
import Footer from "@/components/footer";
import FloatingHearts from "@/components/floating-hearts";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden relative">
      <FloatingHearts />
      <Navigation />
      <HeroSection />
      <FeaturedProfiles />
      <FeaturesSection />
      <SuccessStories />
      <RegistrationCta />
      <Footer />
    </div>
  );
}
