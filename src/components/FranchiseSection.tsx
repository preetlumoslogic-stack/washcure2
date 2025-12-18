import {
  BarChart3,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  LineChart,
  MapPin,
  Percent,
  PiggyBank,
  Store,
  TrendingUp,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const opportunityHighlights = [
  {
    icon: TrendingUp,
    title: "Rising Urban Demand",
    description: "Busy professionals prefer reliable laundry partners who value their time.",
  },
  {
    icon: Building2,
    title: "Plug & Play Format",
    description: "Compact, high-yield stores that fit easily into modern neighbourhoods.",
  },
  {
    icon: Users,
    title: "Trusted Everyday Service",
    description: "Laundry is a repeat-need category with customers returning week after week.",
  },
  {
    icon: PiggyBank,
    title: "Optimised Investments",
    description: "Smart layouts, energy-efficient machines and bulk procurement save costs.",
  },
];

const whyInvestCards = [
  {
    icon: LineChart,
    title: "Growing Laundry Industry",
    description: "Rising urbanisation and dual-income households are driving steady demand for professional care.",
  },
  {
    icon: BarChart3,
    title: "Proven Business Model",
    description: "Standardised processes, digital tools and ready-made playbooks reduce guesswork.",
  },
  {
    icon: Store,
    title: "Scalable Opportunity",
    description: "Start with one store and expand into multi-outlet or city franchise models with ease.",
  },
  {
    icon: PiggyBank,
    title: "Low Operating Costs",
    description: "Lean staffing, optimised utilities and centralised procurement protect your margins.",
  },
];

const modelStats = [
  {
    icon: MapPin,
    label: "Typical Store Area",
    value: "400 – 600 sq. ft.",
    helper: "High street or dense residential clusters",
  },
  {
    icon: Percent,
    label: "Franchise & Royalty",
    value: "Franchise fee + revenue share",
    helper: "Designed for win–win growth",
  },
  {
    icon: Clock,
    label: "Break-even Period",
    value: "18 – 24 months*",
    helper: "*Indicative; depends on city & scale",
  },
  {
    icon: LineChart,
    label: "Expected ROI",
    value: "30%+ annualised*",
    helper: "With optimised operations and marketing",
  },
  {
    icon: Store,
    label: "Avg. Monthly Revenue",
    value: "₹4L – ₹8L*",
    helper: "Based on store size & location",
  },
  {
    icon: PiggyBank,
    label: "Gross Profit Margin",
    value: "35% – 45%*",
    helper: "After utilities, rent & staffing",
  },
];

const supportPoints = [
  "End-to-end guidance for site selection, layout and machinery planning.",
  "Structured training for owners and on-ground teams on SOPs and customer service.",
  "Centralised digital platform for orders, billing and operational visibility.",
  "Brand-led marketing campaigns, launch support and local store promotions.",
  "Bulk procurement of detergents, consumables and packaging at optimised rates.",
  "Dedicated franchise success managers and periodic business reviews.",
];

type IconType = React.ComponentType<React.SVGProps<SVGSVGElement>>;

interface InfoCardProps {
  icon: IconType;
  label: string;
  value: string;
  helper?: string;
}

const InfoCard = ({ icon: Icon, label, value, helper }: InfoCardProps) => (
  <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
    <div className="mt-1 flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
      <Icon className="h-5 w-5" />
    </div>
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <p className="mt-1 text-base font-semibold text-slate-900">{value}</p>
      {helper && (
        <p className="mt-1 text-xs text-slate-500 leading-relaxed">{helper}</p>
      )}
    </div>
  </div>
);

interface FeatureCardProps {
  icon: IconType;
  title: string;
  description: string;
}

const FeatureCard = ({ icon: Icon, title, description }: FeatureCardProps) => (
  <div className="flex flex-col items-start rounded-2xl border border-red-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl">
    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-600">
      <Icon className="h-5 w-5" />
    </div>
    <h3 className="mb-2 text-base font-semibold text-slate-900">
      {title}
    </h3>
    <p className="text-sm leading-relaxed text-slate-600">{description}</p>
  </div>
);

interface BulletPointProps {
  text: string;
}

const BulletPoint = ({ text }: BulletPointProps) => (
  <li className="flex items-start gap-3 text-sm text-slate-700">
    <span className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-50 text-red-600">
      <CheckCircle2 className="h-3.5 w-3.5" />
    </span>
    <span>{text}</span>
  </li>
);

export function FranchiseSection() {
  return (
    <>
      {/* SECTION 1 – Franchise Opportunity Overview */}
      <section className="relative overflow-hidden bg-slate-50 py-16 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-red-50 via-white to-slate-50 opacity-80" />
        <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full border border-red-100 bg-red-50/40" />
        <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full border border-slate-200 bg-slate-50" />

        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-16 px-4 sm:px-6 lg:flex-row lg:items-stretch lg:gap-20 lg:px-8">
          {/* Left – Circular infographic */}
          <div className="relative mx-auto flex h-[320px] w-[320px] items-center justify-center rounded-full bg-white shadow-xl shadow-slate-200/60 ring-4 ring-red-50 lg:h-[360px] lg:w-[360px]">
            <div className="absolute inset-6 rounded-full border-2 border-dashed border-slate-200" />
            <div className="absolute inset-14 rounded-full bg-gradient-to-br from-red-50 via-white to-slate-50" />

            {/* Center label */}
            <div className="relative z-10 flex h-40 w-40 flex-col items-center justify-center rounded-full bg-red-600 text-center text-white shadow-lg">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-red-100">
                WashCure
              </span>
              <p className="mt-1 text-xs font-medium text-red-100/80">
                The perfect blend of
              </p>
              <p className="mt-1 text-sm font-semibold">
                An Ideal Business
                <br />
                Opportunity
              </p>
            </div>

            {/* Orbiting benefits */}
            {opportunityHighlights.map((item, index) => {
              const angle = (index / opportunityHighlights.length) * Math.PI * 2;
              const radius = 120;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              return (
                <div
                  key={item.title}
                  className="absolute w-40 max-w-[160px] rounded-xl border border-slate-200 bg-white/95 p-3 text-left shadow-sm backdrop-blur"
                  style={{
                    transform: `translate(${x}px, ${y}px)`,
                  }}
                >
                  <div className="mb-2 flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-red-50 text-red-600">
                      <item.icon className="h-3.5 w-3.5" />
                    </span>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-700">
                      {item.title}
                    </p>
                  </div>
                  <p className="text-[11px] leading-snug text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right – Copy */}
          <div className="relative max-w-xl space-y-6 text-left lg:py-4">
            <span className="inline-flex items-center rounded-full bg-red-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-red-600">
              Franchise
            </span>
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Start a Profitable Laundry Franchise
              <span className="text-red-600"> with WashCure</span>
            </h1>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              WashCure is built for the new-age family that values time, hygiene and
              hassle-free care for their everyday wardrobe. With our tech-enabled
              operations and curated service mix, franchise partners plug into a
              brand that customers can trust from day one.
            </p>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              From store design and staff training to marketing and performance
              dashboards, we help you launch fast and scale confidently while
              maintaining consistently high service standards.
            </p>

            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Ideal for
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  First-time entrepreneurs & investors
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Business Format
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  High-repeat, service-led neighbourhood franchise
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                size="lg"
                className="rounded-full bg-red-600 px-6 text-sm font-semibold text-white shadow-md shadow-red-200 transition hover:bg-red-700 hover:shadow-lg"
                asChild
              >
                <Link to="/contact">Explore Franchise Opportunities</Link>
              </Button>
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-800 shadow-sm transition hover:border-red-200 hover:bg-red-50/60"
              >
                Download Info Deck
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 – Why Invest in a Laundry Franchise? */}
      <section className="relative overflow-hidden bg-slate-950 py-16 sm:py-20 lg:py-24">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/3993246/pexels-photo-3993246.jpeg?auto=compress&cs=tinysrgb&w=1600')",
          }}
        />
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" />

        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full bg-red-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-red-200">
            Why WashCure
          </span>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
            Why Invest in a <span className="text-red-400">WashCure Franchise?</span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200/90 sm:text-base">
            The laundry category is transforming from an unorganised chore to a
            trusted neighbourhood service. WashCure brings together technology,
            training and brand trust so you can build a sustainable, future-ready
            business.
          </p>

          <div className="mt-10 grid w-full gap-6 md:grid-cols-2 lg:grid-cols-4">
            {whyInvestCards.map((item) => (
              <div
                key={item.title}
                className="flex h-full flex-col rounded-2xl border border-red-400/30 bg-white/5 p-6 text-left shadow-[0_18px_40px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-red-400/80 hover:bg-white/10"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-red-400/60 bg-red-500/10 text-red-200">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-200/90">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 – Low-Investment & Small Format Model */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px  -4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600">
              Our Business Model
            </span>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl">
              Low-Investment &amp; Small Format Model
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Designed to fit into compact urban spaces while delivering
              full-service laundry and dry-cleaning capabilities. Every element
              is optimised to maximise throughput per square foot.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:gap-6">
            {modelStats.map((item) => (
              <InfoCard
                key={item.label}
                icon={item.icon}
                label={item.label}
                value={item.value}
                helper={item.helper}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 – What WashCure Offers */}
      <section className="overflow-hidden bg-slate-50 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 sm:px-6 lg:flex-row lg:items-stretch lg:gap-16 lg:px-8">
          {/* Left – Content */}
          <div className="flex-1 space-y-6 lg:py-4">
            <span className="inline-flex items-center rounded-full bg-red-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-red-600">
              Support
            </span>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl">
              What WashCure Offers to
              <span className="text-red-600"> Franchise Partners</span>
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              We believe that a great franchise partnership goes beyond opening
              day. From your first store visit to your fifth outlet launch, our
              teams stay invested in your growth, performance and on-ground
              experience.
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-4">
              {supportPoints.map((point) => (
                <BulletPoint key={point} text={point} />
              ))}
            </ul>
          </div>

          {/* Right – Image */}
          <div className="relative flex-1">
            <div className="absolute -left-8 -top-8 h-24 w-24 rounded-3xl bg-red-100/70 blur-2xl" />
            <div className="absolute -right-10 -bottom-10 h-28 w-28 rounded-full bg-slate-200/80 blur-2xl" />

            <div className="relative h-[260px] overflow-hidden rounded-3xl bg-slate-900 shadow-[0_24px_60px_rgba(15,23,42,0.35)] sm:h-[320px] lg:h-full">
              <img
                src="https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="WashCure franchise support team"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/30 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/90 p-4 text-sm shadow-md sm:bottom-6 sm:left-6 sm:right-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-red-500">
                  Real-time Support
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  A dedicated franchise success team that is just a call away for
                  every operational query.
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Monthly reviews, performance dashboards and on-ground audits
                  keep your store future-ready.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 – Contact / Franchise Application Form */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-red-50 px  -3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-red-600">
              Contact Us
            </span>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl">
              Submit Your Franchise Application
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Share a few details about yourself and your preferred location. Our
              franchise team will connect with you to understand your plans and
              walk you through the WashCure opportunity.
            </p>
          </div>

          <form
            className="mt-10 grid gap-6 rounded-3xl border border-slate-200 bg-slate-50/60 p-6 shadow-sm backdrop-blur-sm sm:p-8 lg:grid-cols-2"
            onSubmit={(event) => event.preventDefault()}
          >
            <div className="space-y-6">
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="block text-xs font-medium uppercase tracking-wide text-slate-600"
                >
                  Your Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  className="block w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="block text-xs font-medium uppercase tracking-wide text-slate-600"
                >
                  Your Email <span className="text-red-500">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="name@company.com"
                  className="block w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="city"
                  className="block text-xs font-medium uppercase tracking-wide text-slate-600"
                >
                  Your City <span className="text-red-500">*</span>
                </label>
                <input
                  id="city"
                  type="text"
                  required
                  placeholder="City / Locality you are exploring"
                  className="block w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="phone"
                  className="block text-xs font-medium uppercase tracking-wide text-slate-600"
                >
                  Your Phone <span className="text-red-500">*</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  placeholder="+91-XXXXXXXXXX"
                  className="block w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="message"
                className="mb-2 block text-xs font-medium uppercase tracking-wide text-slate-600"
              >
                Message / Application Details{" "}
                <span className="text-red-500">*</span>
              </label>
              <textarea
                id="message"
                required
                placeholder="Tell us about your background, preferred locations and investment range."
                className="min-h-[220px] flex-1 resize-none rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
              />

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-slate-500">
                  By submitting this form, you consent to being contacted by the
                  WashCure franchise team via phone, email or WhatsApp.
                </p>
                <Button
                  type="submit"
                  size="lg"
                  className="inline-flex items-center justify-center rounded-full bg-red-600 px-6 text-sm font-semibold text-white shadow-md shadow-red-200 transition hover:bg-red-700 hover:shadow-lg"
                >
                  Submit <span className="ml-2 text-lg leading-none">→</span>
                </Button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* EXISTING FRANCHISE PAGE CONTENT – MOVED TO BOTTOM WITHOUT CHANGES */}
      <ExistingFranchiseSection />
    </>
  );
}

const benefits = [
  {
    icon: TrendingUp,
    title: "Proven Business Model",
    description:
      "Our franchise system has been refined over years of operation with consistent profitability.",
  },
  {
    icon: Users,
    title: "Comprehensive Training",
    description:
      "Full training program covering operations, marketing, customer service, and management.",
  },
  {
    icon: MapPin,
    title: "Territory Protection",
    description:
      "Exclusive territory rights ensuring you have a protected market for your business.",
  },
  {
    icon: Briefcase,
    title: "Ongoing Support",
    description:
      "Continuous guidance from our experienced team in marketing, operations, and growth strategies.",
  },
];

function ExistingFranchiseSection() {
  return (
    <section
      id="franchise"
      className="relative overflow-hidden bg-primary py-20 md:py-28"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute left-10 top-10 h-40 w-40 rounded-full border-2 border-primary-foreground" />
        <div className="absolute bottom-20 right-20 h-60 w-60 rounded-full border-2 border-primary-foreground" />
        <div className="absolute left-1/3 top-1/2 h-20 w-20 rounded-full border border-primary-foreground" />
      </div>

      <div className="relative z-10 mx-auto container px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Content */}
          <div>
            <span className="mb-4 inline-block rounded-full bg-primary-foreground/20 px-4 py-1.5 text-sm font-semibold text-primary-foreground">
              Franchise Opportunity
            </span>
            <h2 className="mb-6 text-3xl font-display font-bold text-primary-foreground md:text-4xl lg:text-5xl">
              Partner with washcure
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-primary-foreground/80">
              Join our growing family of successful franchise owners. With a low
              initial investment and high-profit potential, washcure offers an
              exciting opportunity for entrepreneurs looking to enter the
              thriving laundry services industry.
            </p>

            <div className="mb-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-primary-foreground/20 bg-primary-foreground/10 p-4 backdrop-blur-sm">
                <span className="text-2xl font-display font-bold text-primary-foreground">
                  $50K-$100K
                </span>
                <p className="text-sm text-primary-foreground/70">
                  Initial Investment
                </p>
              </div>
              <div className="rounded-lg border border-primary-foreground/20 bg-primary-foreground/10 p-4 backdrop-blur-sm">
                <span className="text-2xl font-display font-bold text-primary-foreground">
                  25+ Locations
                </span>
                <p className="text-sm text-primary-foreground/70">Nationwide</p>
              </div>
            </div>

            <Button
              size="lg"
              variant="secondary"
              className="text-base font-semibold"
              asChild
            >
              <Link to="/contact">Request Franchise Info</Link>
            </Button>
          </div>

          {/* Benefits Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit, index) => (
              <div
                key={benefit.title}
                className="rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 p-6 backdrop-blur-sm transition-colors duration-300 hover:bg-primary-foreground/20"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary-foreground/20">
                  <benefit.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="mb-2 text-lg font-display font-semibold text-primary-foreground">
                  {benefit.title}
                </h3>
                <p className="text-sm leading-relaxed text-primary-foreground/70">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
