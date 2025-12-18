import { Link } from "react-router-dom";
import { ArrowRight, Award, Wallet, HandHeart, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Award,
    title: "Premium Quality",
    description: "We use state-of-the-art equipment and premium detergents to ensure your garments receive the finest care possible."
  },
  {
    icon: Wallet,
    title: "Affordable Pricing",
    description: "Quality laundry care doesn't have to break the bank. Enjoy competitive rates with no compromise on service."
  },
  {
    icon: HandHeart,
    title: "Gentle Care",
    description: "Our trained professionals handle every fabric with expertise, from delicate silks to everyday cottons."
  },
  {
    icon: Clock,
    title: "Quick Turnaround",
    description: "Life moves fast. Get your fresh, clean clothes back in record time with our express service options."
  }
];

export const WhyChooseUs = () => {
  return (
    <section className="py-20 lg:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="animate-fade-in-up">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-3 block">
              Our Benefits
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              Why Choose Us?
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-lg">
              At WashCure, we believe in delivering more than just clean clothes. We provide peace of mind 
              through exceptional service, eco-friendly practices, and a commitment to treating every 
              garment as if it were our own. Experience the difference with WashCure.
            </p>
            <Button asChild className="group">
              <Link to="/services">
                Read More 
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>

          {/* Right - Feature Cards Grid */}
          <div className="grid sm:grid-cols-2 gap-5 lg:gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="group bg-card rounded-xl p-6 shadow-card hover:shadow-card-hover 
                           transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] animate-fade-in-up cursor-pointer"
                style={{ animationDelay: `${(index + 1) * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-lg border-2 border-accent flex items-center justify-center mb-4 group-hover:bg-accent group-hover:border-accent transition-all duration-300">
                  <feature.icon className="h-7 w-7 text-accent group-hover:text-accent-foreground transition-colors duration-300" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
