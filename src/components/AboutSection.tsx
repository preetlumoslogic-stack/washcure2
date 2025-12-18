import { Link } from "react-router-dom";
import { Leaf, Award, Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  { icon: Leaf, text: "100% Eco-Friendly Products" },
  { icon: Award, text: "Industry-Certified Professionals" },
  { icon: Heart, text: "Customer Satisfaction Guaranteed" },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-card-hover">
              <img
                src="https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=800&q=80"
                alt="Professional laundry service"
                className="w-full h-[450px] md:h-[520px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 md:bottom-8 md:-right-8 bg-card p-6 rounded-xl shadow-card-hover border border-border/50 max-w-[200px]">
              <span className="text-4xl md:text-5xl font-display font-bold text-primary">15+</span>
              <p className="text-muted-foreground text-sm mt-1">Years of Trusted Service</p>
            </div>
          </div>

          {/* Content Side */}
          <div>
            <span className="inline-block px-4 py-1.5 bg-accent-light text-accent text-sm font-semibold rounded-full mb-4">
              About Us
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
              Where Quality Meets Care
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Founded with a passion for excellence, WashCure has grown from a single neighborhood 
              laundromat to a trusted name in premium garment care. Our team of trained professionals 
              uses state-of-the-art equipment and eco-conscious methods to deliver exceptional results.
            </p>

            {/* Features */}
            <div className="space-y-4 mb-8">
              {features.map((feature) => (
                <div key={feature.text} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">{feature.text}</span>
                </div>
              ))}
            </div>

            {/* Mission Statement */}
            <div className="bg-secondary/50 rounded-xl p-6 border-l-4 border-primary mb-8">
              <p className="text-foreground italic font-display text-lg">
                "Our mission is simple: deliver exceptional care for your garments while 
                protecting the planet we all share."
              </p>
            </div>

            {/* Read More Button */}
            <Button asChild variant="outline" className="group">
              <Link to="/about">
                Read More
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
