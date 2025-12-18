import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Us | WashCure</title>
        <meta
          name="description"
          content="Discover WashCure's story, values, and commitment to premium, eco-friendly laundry and dry cleaning services you can trust."
        />
        <link rel="canonical" href="https://washcure.com/about" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />

        <main className="pt-24 pb-20">
          {/* Section 1 – Origin Story / Hero */}
          <section className="bg-background">
            <div className="container mx-auto px-4">
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                {/* Centered portrait image */}
                <div className="lg:col-span-6 flex justify-center">
                  <div className="relative w-full max-w-md">
                    <div className="rounded-3xl overflow-hidden shadow-xl border border-border/60 bg-card">
                      <img
                        src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80"
                        alt="Founder of WashCure laundry services"
                        className="w-full h-[420px] md:h-[480px] object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 md:-bottom-8 md:left-auto md:right-4 md:translate-x-0 bg-primary text-primary-foreground px-6 py-3 rounded-2xl shadow-lg text-sm md:text-base font-medium">
                      Serving families & professionals with care – every single day.
                    </div>
                  </div>
                </div>

                {/* Text on the right */}
                <div className="lg:col-span-6 space-y-4">
                  <p className="text-sm font-semibold tracking-[0.16em] uppercase text-primary">
                    Our Story
                  </p>
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground">
                    A Modern Laundry Service Built on Old-School Care
                  </h1>
                  <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                    WashCure was born from a simple idea:{" "}
                    <span className="font-semibold text-foreground">
                      your clothes deserve the same attention you give to your
                      most important moments
                    </span>
                    . What started as a small neighborhood laundry solution has
                    grown into a trusted, technology-enabled garment care
                    partner for homes, professionals, and businesses.
                  </p>
                  <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                    From crisp office wear and delicate designer pieces to
                    everyday essentials, our specialists treat each item with
                    precision, respect, and care. At WashCure, we combine
                    modern dry cleaning science with human attention so your
                    wardrobe always looks and feels its best.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2 – Values & Trust */}
          <section className="mt-20 md:mt-24 bg-muted/40">
            <div className="container mx-auto px-4 py-12 md:py-16 rounded-3xl md:rounded-[2.25rem]">
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                {/* Text on the left */}
                <div className="lg:col-span-6 order-2 lg:order-1 space-y-5">
                  <p className="text-sm font-semibold tracking-[0.16em] uppercase text-primary">
                    What We Stand For
                  </p>
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-foreground">
                    Values That Keep Every Garment in Safe Hands
                  </h2>
                  <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                    Every WashCure order is handled as if it were our own.
                    Our team is trained not only in stain science and fabric
                    behavior, but also in the art of{" "}
                    <span className="font-semibold text-foreground">
                      earning and keeping customer trust
                    </span>
                    . That is why our processes are transparent, our
                    communication is clear, and our quality is consistent.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-background border border-border/70 p-4">
                      <h3 className="font-semibold text-foreground mb-1.5">
                        Commitment to Quality
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Multi-stage inspection, fabric-safe detergents, and
                        finishing standards that meet premium boutique levels.
                      </p>
                    </div>
                    <div className="rounded-2xl bg-background border border-border/70 p-4">
                      <h3 className="font-semibold text-foreground mb-1.5">
                        Hygiene & Gentle Care
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Separate wash cycles, sanitized drums, and carefully
                        measured solutions keep garments fresh and skin-safe.
                      </p>
                    </div>
                    <div className="rounded-2xl bg-background border border-border/70 p-4">
                      <h3 className="font-semibold text-foreground mb-1.5">
                        Reliability You Can Feel
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        On-time pickups and deliveries, predictable turnaround
                        times, and proactive updates at every stage.
                      </p>
                    </div>
                    <div className="rounded-2xl bg-background border border-border/70 p-4">
                      <h3 className="font-semibold text-foreground mb-1.5">
                        People First Service
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        A friendly team ready to listen, recommend, and tailor
                        services to the way you live, work, and dress.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Team / founder image on the right */}
                <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center">
                  <div className="relative w-full max-w-md">
                    <div className="rounded-3xl overflow-hidden shadow-xl border border-border/60 bg-card">
                      <img
                        src="https://images.unsplash.com/photo-1525134479668-1bee5c7c6845?auto=format&fit=crop&w=900&q=80"
                        alt="WashCure team member welcoming customers"
                        className="w-full h-[380px] md:h-[440px] object-cover"
                      />
                    </div>
                    <div className="absolute -top-6 -left-4 md:-top-8 md:-left-8 bg-background/80 backdrop-blur border border-border/70 rounded-2xl px-4 py-3 shadow-md max-w-[220px]">
                      <p className="text-xs md:text-sm text-muted-foreground">
                        “We are obsessed with the little details – pressed
                        collars, even pleats, and garments that feel new again.”
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3 – Journey, Technology & Sustainability */}
          <section className="mt-20 md:mt-24">
            <div className="container mx-auto px-4">
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                {/* Text on the left */}
                <div className="lg:col-span-6 space-y-5">
                  <p className="text-sm font-semibold tracking-[0.16em] uppercase text-primary">
                    Today & Tomorrow
                  </p>
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-foreground">
                    A Smarter, Greener Way to Care for Your Wardrobe
                  </h2>
                  <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                    Over the years, WashCure has evolved from manual processes
                    to a{" "}
                    <span className="font-semibold text-foreground">
                      technology-led laundry and dry cleaning studio
                    </span>{" "}
                    that keeps your garments – and the planet – in mind. Our
                    machines use optimized water cycles, energy-efficient
                    programs, and fabric-specific settings to protect every
                    fiber.
                  </p>
                  <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                    We prioritize biodegradable detergents, advanced solvent
                    recovery systems, and responsible waste management so your
                    fresh clothes come with a lighter footprint. Whether
                    you&apos;re a busy professional, a growing family, or a
                    local business, WashCure is your{" "}
                    <span className="font-semibold text-foreground">
                      dependable neighborhood partner
                    </span>{" "}
                    for spotless, worry-free garment care.
                  </p>
                  <div className="grid sm:grid-cols-3 gap-4 pt-2">
                    <div className="rounded-2xl bg-primary/5 border border-primary/20 p-3">
                      <p className="text-xs text-muted-foreground">
                        Eco-optimized wash cycles and water management.
                      </p>
                    </div>
                    <div className="rounded-2xl bg-primary/5 border border-primary/20 p-3">
                      <p className="text-xs text-muted-foreground">
                        Advanced spotting and stain-removal techniques.
                      </p>
                    </div>
                    <div className="rounded-2xl bg-primary/5 border border-primary/20 p-3">
                      <p className="text-xs text-muted-foreground">
                        Local pickup & delivery designed around your schedule.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Workspace image on the right */}
                <div className="lg:col-span-6 flex justify-center">
                  <div className="relative w-full max-w-xl">
                    <div className="rounded-3xl overflow-hidden shadow-xl border border-border/60 bg-card">
                      <img
                        src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1100&q=80"
                        alt="Modern dry cleaning and laundry workspace"
                        className="w-full h-[420px] md:h-[460px] object-cover"
                      />
                    </div>
                    <div className="absolute bottom-4 left-4 bg-background/85 backdrop-blur border border-border/70 rounded-2xl px-4 py-3 shadow-md max-w-[260px]">
                      <p className="text-xs md:text-sm text-muted-foreground">
                        From sorting to finishing, every step at WashCure is
                        monitored for consistency, cleanliness, and care.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default About;
