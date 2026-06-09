import { MapPin, Car, Footprints, Compass } from "lucide-react";
import SectionReveal from "./SectionReveal";
import SectionHeader from "./SectionHeader";

const attractions = [
  { name: "Temple of the Sacred Tooth Relic", dist: "4 km", time: "15 min" },
  { name: "Kandy Lake", dist: "4 km", time: "15 min" },
  { name: "Royal Botanical Gardens", dist: "5 km", time: "12 min" },
  { name: "Bahirawakanda Buddha", dist: "3.9 km", time: "12 min" },
  { name: "Bio Foods Market", dist: "2.2 km", time: "8 min" },
  { name: "Kandyan Arts Restaurant", dist: "2.7 km", time: "10 min" },
];

const distGuide = [
  { icon: Footprints, title: "On Foot", items: ["City Centre – 15 min walk", "Local market – 5 min"] },
  { icon: Car, title: "Short Drive", items: ["Tooth Temple – 15 min", "Botanical Gardens – 12 min"] },
  { icon: Compass, title: "Day Trips", items: ["Sigiriya Rock – 2 hrs", "Nuwara Eliya – 2 hrs"] },
];

const Location = () => (
  <section id="location" className="section-padding bg-secondary/40">
    <div className="max-w-7xl mx-auto">
      <SectionHeader
        eyebrow="Location"
        title="Perfectly Positioned in Kandy"
        subtitle="343 George E. de Silva Mawatha · A quiet residential lane, minutes from the city centre."
      />

      <SectionReveal className="mt-16">
        <div className="rounded-md overflow-hidden border border-border/60 aspect-video max-h-[460px] shadow-sm">
          <iframe
            title="Kandy Villa Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.284!2d80.6307!3d7.2946!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae368ef9d2bc7a5%3A0x1c27e7c6a13eb27!2sKandy+Villa!5e0!3m2!1sen!2slk!4v1701234567890!5m2!1sen!2slk"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "saturate(0.8) contrast(1.05)" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </SectionReveal>

      <div className="mt-12 grid sm:grid-cols-3 gap-5">
        {distGuide.map((d) => (
          <SectionReveal key={d.title}>
            <div className="card-frame p-7 h-full group hover:border-accent/40 transition-colors">
              <div className="p-2.5 rounded-sm bg-accent/10 inline-flex mb-5">
                <d.icon size={20} className="text-accent" strokeWidth={1.5} />
              </div>
              <h3 className="font-heading text-xl font-medium text-primary">{d.title}</h3>
              <ul className="mt-4 space-y-2">
                {d.items.map((item) => (
                  <li key={item} className="font-body text-sm text-foreground/75 leading-relaxed flex items-start gap-2">
                    <span className="w-1 h-1 rotate-45 bg-accent shrink-0 mt-2" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </SectionReveal>
        ))}
      </div>

      <SectionReveal className="mt-20">
        <p className="eyebrow text-center">Nearby Attractions</p>
        <div className="ornament justify-center"><span className="ornament-dot" /></div>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4 max-w-5xl mx-auto">
          {attractions.map((a) => (
            <div key={a.name} className="flex items-start gap-3 font-body text-sm py-3 border-b border-border/40">
              <MapPin size={13} className="text-accent shrink-0 mt-0.5" strokeWidth={1.7} />
              <div className="flex-1 flex items-baseline justify-between gap-3">
                <span className="text-foreground leading-snug">{a.name}</span>
                <span className="text-muted-foreground text-xs whitespace-nowrap tabular-nums">{a.dist} · {a.time}</span>
              </div>
            </div>
          ))}
        </div>
      </SectionReveal>
    </div>
  </section>
);

export default Location;
