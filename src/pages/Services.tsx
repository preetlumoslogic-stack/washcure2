import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/Navbar";
import { ServicesSection } from "@/components/ServicesSection";
import { Footer } from "@/components/Footer";

const Services = () => {
  return (
    <>
      <Helmet>
        <title>Our Services | washcure</title>
        <meta
          name="description"
          content="Explore washcure's premium laundry services including wash & fold, dry cleaning, stain removal, and more. Quality care for your wardrobe."
        />
        <link rel="canonical" href="https://washcure.com/services" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-20">
          <ServicesSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Services;
