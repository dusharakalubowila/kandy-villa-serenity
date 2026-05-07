import { Wifi, Wind, ChefHat, Sparkles, HeadphonesIcon, Home } from "lucide-react";
import SectionReveal from "./SectionReveal";
import SectionHeader from "./SectionHeader";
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
      <SectionHeader eyebrow="Dining & Amenities" title="Indulge & Unwind" />

      <div className="mt-20 grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <SectionReveal>
          <div className="relative">
            <img
              src={diningImg}
              alt="Garden restaurant with fresh cuisine"
              className="rounded-md aspect-[4/5] object-cover w-full card-shadow"
              loading="lazy"
            />
            <div className="absolute -bottom-6 -right-6 hidden md:block bg-accent text-accent-foreground p-6 rounded-md max-w-[200px]">
              <p className="font-heading text-3xl font-light italic leading-tight">Open</p>
              <p className="font-body text-[0.7rem] uppercase tracking-[0.22em] mt-1">All Day</p>
            </div>
          </div>
        </SectionReveal>

        <SectionReveal>
          <p className="eyebrow text-accent">The Garden Restaurant</p>
          <h3 className="mt-4 font-heading text-3xl md:text-4xl font-medium text-primary leading-tight text-balance">
            Local cuisine, picked from the garden.
          </h3>
          <p className="mt-6 font-body text-base text-foreground/80 leading-relaxed text-pretty">
            From hearty Sri Lankan breakfasts to candlelit dinners, every meal draws on the freshest ingredients — many of them grown a few steps from the kitchen.
          </p>

          <div className="mt-12 pt-10 border-t border-border/60">
            <p className="eyebrow">Amenities</p>
            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4">
              {amenities.map((a) => (
                <div
                  key={a.label}
                  className="flex items-center gap-3 font-body text-sm text-foreground/80 py-1"
                >
                  <a.icon size={16} className="text-accent shrink-0" strokeWidth={1.6} />
                  {a.label}
                </div>
              ))}
            </div>
          </div>
        </SectionReveal>
      </div>
    </div>
  </section>
);

export default Dining;
