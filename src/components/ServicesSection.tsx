import { Shirt, Wind, Sparkles, Clock, WashingMachine, Droplets, Play } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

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

export function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-28 section-gradient">
      <div className="container mx-auto px-4">
        {/* NEW SECTION 1: Intro / About Services */}
        <div className="mb-20 md:mb-28">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image Side */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-card-hover">
                <img
                  src="https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=800&q=80"
                  alt="Hands holding a laundry basket with colorful clothes"
                  className="w-full h-[450px] md:h-[520px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
              </div>
            </div>

            {/* Content Side */}
            <div>
              <span className="inline-block px-4 py-1.5 bg-primary-light text-primary text-sm font-semibold rounded-full mb-4">
                Our Services
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
                Trusted Laundry & Dry Cleaning Experts
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                We offer a comprehensive range of laundry and dry cleaning services to meet all your needs. From laundry and dry/wet cleaning for all types of clothing to premium laundry care, we've got you covered. We also specialize in shoe, carpet, curtain, and sofa cleaning, ensuring every aspect of your home is spotless. Additionally, we provide car cleaning and steam ironing services for that perfect finish.
              </p>
            </div>
          </div>
        </div>

        {/* NEW SECTION 2: Video CTA Banner */}
        <div className="mb-20 md:mb-28">
          <div className="relative rounded-3xl overflow-hidden shadow-xl">
            <div className="relative h-[400px] md:h-[500px]">
              <img
                src="https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=1200&q=80"
                alt="WashCure laundry and dry cleaning services"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-black/70" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                <span className="inline-block px-4 py-1.5 bg-accent/20 text-accent text-sm font-semibold rounded-full mb-4">
                  Watch the Video
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-white mb-8 max-w-4xl">
                  Get Professional Laundry & Dry Cleaning Service Today
                </h2>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      size="lg"
                      className="rounded-full px-8 py-6 bg-accent hover:bg-accent/90 text-accent-foreground text-lg font-semibold shadow-lg hover:scale-110 transition-transform duration-300 flex items-center gap-2"
                    >
                      <Play className="w-6 h-6" fill="currentColor" />
                      Play Video
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl p-0">
                    <div className="aspect-video">
                      <iframe
                        className="w-full h-full"
                        src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                        title="WashCure Services Video"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>
        </div>

        {/* Third Section: Services Slider */}
        <div>
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
            <span className="inline-block px-4 py-1.5 bg-primary-light text-primary text-sm font-semibold rounded-full mb-4">
              All Services
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
              Explore Our Services
            </h2>
            <p className="text-muted-foreground text-lg">
              Discover our comprehensive range of laundry and dry cleaning services designed to meet all your garment care needs.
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
      </div>
    </section>
  );
}
