import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { AboutSection } from "@/components/AboutSection";
import { HomeServicesSection } from "@/components/HomeServicesSection";
import { AchievementsSection } from "@/components/AchievementsSection";
import { CustomerReviews } from "@/components/CustomerReviews";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>WashCure | Premium Laundry & Dry Cleaning Services</title>
        <meta
          name="description"
          content="Experience premium laundry and dry cleaning services with WashCure. Eco-friendly practices, expert care, and convenient pickup & delivery. Fresh clothes, brighter days."
        />
        <meta name="keywords" content="laundry, dry cleaning, wash and fold, stain removal, pickup delivery, eco-friendly laundry, WashCure" />
        <meta property="og:title" content="WashCure | Premium Laundry & Dry Cleaning Services" />
        <meta property="og:description" content="Fresh clothes, brighter days. Premium laundry services with eco-friendly practices." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://washcure.com" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <HeroSection />
          <WhyChooseUs />
          <AboutSection />
          <HomeServicesSection />
          <AchievementsSection />
          <CustomerReviews />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
