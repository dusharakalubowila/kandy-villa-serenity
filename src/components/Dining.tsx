import { Wifi, Wind, ChefHat, Sparkles, HeadphonesIcon, Home } from "lucide-react";
import SectionReveal from "./SectionReveal";
import diningImg from "@/assets/dining.jpg";

const amenities = [
  { icon: ChefHat, label: "Fully Equipped Kitchen" },
  { icon: Wind, label: "Air Conditioning" },
  { icon: Wifi, label: "Free WiFi" },
  { icon: Sparkles, label: "Daily Housekeeping" },
  { icon: HeadphonesIcon, label: "24/7 Support" },
  { icon: Home, label: "Private Spaces" },
];

const Dining = () => (
  <section id="dining" className="section-padding bg-background">
    <div className="max-w-7xl mx-auto">
      <SectionReveal>
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary text-center text-balance">
          Indulge & Unwind
        </h2>
      </SectionReveal>

      <div className="mt-14 grid lg:grid-cols-2 gap-12 items-center">
        <SectionReveal>
          <div className="space-y-4">
            <h3 className="font-heading text-2xl font-bold text-foreground">Garden Restaurant</h3>
            <p className="font-body text-xs uppercase tracking-widest text-accent font-bold">
              Open Full Day
            </p>
            <p className="font-body text-base text-foreground/80 leading-relaxed">
              Indulge in exceptional local cuisine prepared with the freshest ingredients from our garden and local suppliers. From hearty Sri Lankan breakfasts to candlelit dinners, every meal is an experience.
            </p>
          </div>
          <div className="mt-10">
            <h4 className="font-body text-sm font-bold text-muted-foreground uppercase tracking-widest mb-4">
              Amenities
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {amenities.map((a) => (
                <div key={a.label} className="flex items-center gap-3 font-body text-sm text-foreground/80">
                  <a.icon size={18} className="text-accent shrink-0" />
                  {a.label}
                </div>
              ))}
            </div>
          </div>
        </SectionReveal>

        <SectionReveal>
          <img
            src={diningImg}
            alt="Garden restaurant with fresh cuisine"
            className="rounded-lg aspect-[4/3] object-cover card-shadow w-full"
            loading="lazy"
          />
        </SectionReveal>
      </div>
    </div>
  </section>
);

export default Dining;
