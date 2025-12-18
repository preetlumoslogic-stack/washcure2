import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 hero-gradient" />

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          <span className="inline-block px-4 py-2 bg-primary-foreground/10 backdrop-blur-sm rounded-full text-primary-foreground text-sm font-medium mb-6 animate-fade-in-down border border-primary-foreground/20">
            Premium Laundry & Dry Cleaning Services
          </span>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground leading-tight mb-6 animate-fade-in-up">
            Fresh Clothes,{" "}
            <span className="italic">Brighter</span> Days
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 leading-relaxed animate-fade-in-up delay-100">
            Experience the art of garment care with washcure. We combine modern technology 
            with eco-friendly practices to deliver spotless results every time. Your clothes 
            deserve the best treatment.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-200">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="font-semibold text-base group"
            >
              <Link to="/contact">
                Schedule Pickup
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="font-semibold text-base bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <Link to="/services">Explore Services</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-primary-foreground/20 animate-fade-in-up delay-300">
            <div>
              <span className="block text-3xl md:text-4xl font-display font-bold text-primary-foreground">15+</span>
              <span className="text-primary-foreground/70 text-sm">Years Experience</span>
            </div>
            <div>
              <span className="block text-3xl md:text-4xl font-display font-bold text-primary-foreground">50K+</span>
              <span className="text-primary-foreground/70 text-sm">Happy Customers</span>
            </div>
            <div>
              <span className="block text-3xl md:text-4xl font-display font-bold text-primary-foreground">100%</span>
              <span className="text-primary-foreground/70 text-sm">Eco-Friendly</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/40 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary-foreground/60 rounded-full" />
        </div>
      </div>
    </section>
  );
}
