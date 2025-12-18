import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/Navbar";
import { FranchiseSection } from "@/components/FranchiseSection";
import { Footer } from "@/components/Footer";

const Franchisee = () => {
  return (
    <>
      <Helmet>
        <title>Franchise Opportunities | washcure</title>
        <meta
          name="description"
          content="Join the washcure franchise network. Discover the benefits of partnering with a premium laundry brand and grow your business."
        />
        <link rel="canonical" href="https://washcure.com/franchisee" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-20">
          <FranchiseSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Franchisee;
