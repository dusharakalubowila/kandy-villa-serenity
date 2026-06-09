import { Wifi, Wind, ChefHat, Sparkles, HeadphonesIcon, Home } from "lucide-react";
import SectionReveal from "./SectionReveal";
import SectionHeader from "./SectionHeader";
import diningImg from "@/assets/dining.jpg";

const amenities = [
  { icon: ChefHat, label: "Fully Equipped Kitchen", desc: "Fresh local ingredients" },
  { icon: Wind, label: "Air Conditioning", desc: "Climate-controlled rooms" },
  { icon: Wifi, label: "Free WiFi", desc: "High-speed throughout" },
  { icon: Sparkles, label: "Daily Housekeeping", desc: "Impeccable standards" },
  { icon: HeadphonesIcon, label: "24/7 Support", desc: "Always on call" },
  { icon: Home, label: "Private Spaces", desc: "Your own sanctuary" },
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
            <div className="absolute -bottom-6 -right-6 hidden md:block bg-accent text-accent-foreground p-6 rounded-md max-w-[200px] shadow-xl">
              <p className="font-heading text-3xl font-light italic leading-tight">Open</p>
              <p className="font-body text-[0.7rem] uppercase tracking-[0.22em] mt-1 opacity-80">All Day Dining</p>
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
          <p className="mt-4 font-body text-sm text-muted-foreground leading-relaxed text-pretty">
            Hoppers, kottu, fresh sambols, and tropical fruit — a genuine taste of Sri Lanka, served with care.
          </p>

          <div className="mt-12 pt-10 border-t border-border/60">
            <p className="eyebrow">Villa Amenities</p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {amenities.map((a) => (
                <div
                  key={a.label}
                  className="flex items-center gap-4 p-3.5 rounded-sm bg-secondary/60 hover:bg-secondary transition-colors"
                >
                  <div className="p-2 rounded-sm bg-accent/10 shrink-0">
                    <a.icon size={15} className="text-accent" strokeWidth={1.7} />
                  </div>
                  <div>
                    <p className="font-body text-sm font-semibold text-foreground">{a.label}</p>
                    <p className="font-body text-xs text-muted-foreground">{a.desc}</p>
                  </div>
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
