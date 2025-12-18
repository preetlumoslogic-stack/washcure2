import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/Navbar";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

const Contact = () => {
  return (
    <>
      <Helmet>
        <title>Contact Us | washcure</title>
        <meta
          name="description"
          content="Get in touch with washcure. Contact us for inquiries about our laundry services, franchise opportunities, or general questions."
        />
        <link rel="canonical" href="https://washcure.com/contact" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-20">
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Contact;
