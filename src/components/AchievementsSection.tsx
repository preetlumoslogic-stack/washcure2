import { Award, Users, Leaf } from "lucide-react";

const achievements = [
  {
    icon: Award,
    value: "15+",
    label: "Years Experience",
    description: "Over a decade of trusted service excellence"
  },
  {
    icon: Users,
    value: "50K+",
    label: "Happy Customers",
    description: "Satisfied clients across the region"
  },
  {
    icon: Leaf,
    value: "100%",
    label: "Eco-Friendly",
    description: "Sustainable practices in every wash"
  }
];

export function AchievementsSection() {
  return (
    <section className="py-16 md:py-20 bg-primary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-primary-foreground/10 text-primary-foreground text-sm font-semibold rounded-full mb-4">
            Our Achievements
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground">
            Trusted by Thousands
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {achievements.map((item, index) => (
            <div
              key={item.label}
              className="text-center group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 rounded-full bg-primary-foreground/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-foreground/20 transition-colors duration-300">
                <item.icon className="w-8 h-8 text-primary-foreground" />
              </div>
              <span className="block text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-2">
                {item.value}
              </span>
              <span className="block text-primary-foreground font-semibold mb-1">
                {item.label}
              </span>
              <p className="text-primary-foreground/70 text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
