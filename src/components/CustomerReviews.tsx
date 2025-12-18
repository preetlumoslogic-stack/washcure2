import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const reviews = [
  {
    name: "Priya Sharma",
    role: "Regular Customer",
    content: "WashCure has transformed my laundry routine. Their attention to detail is unmatched, and my clothes always come back looking brand new!",
    rating: 5
  },
  {
    name: "Rahul Mehta",
    role: "Business Professional",
    content: "As someone who needs crisp shirts daily, WashCure's express service is a lifesaver. Professional, punctual, and perfect results every time.",
    rating: 5
  },
  {
    name: "Anita Desai",
    role: "Homemaker",
    content: "The eco-friendly approach won me over. Finally, a laundry service that cares about both my family's clothes and the environment.",
    rating: 5
  },
  {
    name: "Vikram Singh",
    role: "IT Professional",
    content: "I've tried many laundry services, but WashCure stands out. Their pickup and delivery is always on time, and the quality is consistently excellent.",
    rating: 5
  },
  {
    name: "Meera Patel",
    role: "Fashion Designer",
    content: "They handle my delicate fabrics with such care! I trust WashCure with my most precious garments. Highly recommended for anyone who values quality.",
    rating: 5
  },
  {
    name: "Arjun Reddy",
    role: "Hotel Manager",
    content: "For our hotel's linen needs, WashCure has been exceptional. Their commercial services are reliable, and the turnaround time is impressive.",
    rating: 5
  },
  {
    name: "Sneha Kapoor",
    role: "Working Mother",
    content: "With two kids and a busy schedule, WashCure has been a blessing. They take care of everything from school uniforms to party dresses perfectly.",
    rating: 5
  },
  {
    name: "Amit Joshi",
    role: "Entrepreneur",
    content: "The app makes scheduling so easy! I love tracking my laundry in real-time. WashCure has modernized the laundry experience beautifully.",
    rating: 5
  }
];

export const CustomerReviews = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: true })]
  );
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <section className="py-20 lg:py-28 bg-primary-light/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 animate-fade-in-up">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-3 block">
            Testimonials
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground text-lg">
            Don't just take our word for it. Here's what our valued customers have to say about WashCure.
          </p>
        </div>

        {/* Reviews Carousel */}
        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex -ml-4">
              {reviews.map((review, index) => (
                <div
                  key={review.name}
                  className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-4"
                >
                  <div
                    className="bg-card rounded-2xl p-8 shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] 
                               transition-all duration-300 relative h-full"
                  >
                    {/* Quote Icon */}
                    <div className="absolute top-6 right-6 text-primary/10">
                      <Quote className="h-12 w-12" fill="currentColor" />
                    </div>

                    {/* Stars */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-accent fill-accent" />
                      ))}
                    </div>

                    {/* Content */}
                    <p className="text-foreground leading-relaxed mb-6 relative z-10">
                      "{review.content}"
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-primary font-semibold text-lg">
                          {review.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{review.name}</h4>
                        <p className="text-muted-foreground text-sm">{review.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={scrollPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-6 
                       w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-card shadow-lg border border-border
                       flex items-center justify-center hover:bg-secondary transition-colors
                       disabled:opacity-50 disabled:cursor-not-allowed z-10"
            aria-label="Previous review"
          >
            <ChevronLeft className="h-5 w-5 text-foreground" />
          </button>
          <button
            onClick={scrollNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-6
                       w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-card shadow-lg border border-border
                       flex items-center justify-center hover:bg-secondary transition-colors
                       disabled:opacity-50 disabled:cursor-not-allowed z-10"
            aria-label="Next review"
          >
            <ChevronRight className="h-5 w-5 text-foreground" />
          </button>
        </div>

        {/* Book Now CTA */}
        <div className="text-center mt-16 animate-fade-in-up">
          <p className="text-muted-foreground text-lg mb-6">
            Ready to experience premium laundry care?
          </p>
          <Button asChild size="lg" className="text-lg px-8 py-6">
            <Link to="/contact">
              Book Now
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};
