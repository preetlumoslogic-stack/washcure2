import { Shirt, Wind, Sparkles, Clock, WashingMachine, Droplets } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const services = [
  {
    icon: Shirt,
    title: "Premium Dry Cleaning",
    description:
      "Meticulous dry cleaning for suits, ethnic wear, and occasion outfits with fabric-safe solvents and hand finishing.",
  },
  {
    icon: Wind,
    title: "Wash & Fold",
    description:
      "Everyday laundry with gentle detergents, careful sorting, and neat folding so your clothes are ready to wear.",
  },
  {
    icon: Sparkles,
    title: "Advanced Stain Care",
    description:
      "Targeted treatment for tough stains like coffee, oil, makeup, and ink using expert spotting techniques.",
  },
  {
    icon: Clock,
    title: "Express Turnaround",
    description:
      "Priority same‑day and next‑day cleaning for when you need your garments back in a hurry.",
  },
  {
    icon: Sparkles,
    title: "Steam Finishing",
    description:
      "Crisp, wrinkle‑free finishing for shirts, trousers, sarees, and more with temperature‑controlled pressing.",
  },
  {
    icon: WashingMachine,
    title: "Household Laundry",
    description:
      "Careful cleaning for linens, curtains, duvets, and blankets to keep your home feeling fresh and cozy.",
  },
  {
    icon: Droplets,
    title: "Delicate Fabric Care",
    description:
      "Special programs for silks, chiffons, and woolens that protect texture, color, and shape.",
  },
  {
    icon: Sparkles,
    title: "Shoe & Bag Refresh",
    description:
      "Cleaning and deodorizing for everyday footwear and bags so they look and feel renewed.",
  },
];

export function HomeServicesSection() {
  return (
    <section id="services" className="py-20 md:py-28 section-gradient">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
          <span className="inline-block px-4 py-1.5 bg-primary-light text-primary text-sm font-semibold rounded-full mb-4">
            All Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
            Explore Our Services
          </h2>
          <p className="text-muted-foreground text-lg">
            Discover our comprehensive range of laundry and dry cleaning services designed to meet all your garment care
            needs.
          </p>
        </div>

        {/* Services Slider */}
        <div className="relative">
          <Carousel
            className="w-full"
            opts={{
              align: "start",
              loop: true,
            }}
          >
            <CarouselContent className="pb-6">
              {services.map((service, index) => (
                <CarouselItem
                  key={service.title}
                  className="basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
                >
                  <div
                    className="h-full group bg-card rounded-xl p-6 md:p-7 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] border border-border/50 cursor-pointer"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-14 h-14 rounded-xl bg-primary-light flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                      <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <h3 className="text-xl font-display font-semibold text-card-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex bg-background/80 backdrop-blur-sm border-border/70" />
            <CarouselNext className="hidden md:flex bg-background/80 backdrop-blur-sm border-border/70" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}


