import { MapPin, Car, Footprints, Compass } from "lucide-react";
import SectionReveal from "./SectionReveal";
import SectionHeader from "./SectionHeader";

const attractions = [
  { name: "Temple of the Sacred Tooth Relic", dist: "4 km", time: "15 min drive" },
  { name: "Kandy Lake", dist: "4 km", time: "15 min" },
  { name: "Royal Botanical Gardens", dist: "5 km", time: "12 min" },
  { name: "Bahirawakanda Buddha", dist: "3.9 km", time: "12 min" },
  { name: "Bio Foods", dist: "2.2 km", time: "8 min" },
  { name: "Kandyan Arts Restaurant", dist: "2.7 km", time: "10 min" },
];

const distGuide = [
  { icon: Footprints, title: "Walking", items: ["City Center – 15 min"] },
  { icon: Car, title: "Short Drive", items: ["Tooth Temple – 15 min", "Botanical Gardens – 12 min"] },
  { icon: Compass, title: "Day Trips", items: ["Sigiriya – 2 hrs", "Nuwara Eliya – 2 hrs"] },
];

const Location = () => (
  <section id="location" className="section-padding bg-secondary/40">
    <div className="max-w-7xl mx-auto">
      <SectionHeader
        eyebrow="Location"
        title="Perfectly Positioned in Kandy"
        subtitle="343 George E. de Silva Mawatha · A quiet residential lane, minutes from the city center."
      />

      <SectionReveal className="mt-16">
        <div className="rounded-md overflow-hidden border border-border/60 aspect-video max-h-[440px]">
          <iframe
            title="Kandy Villa Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.5!2d80.6123!3d7.2829!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMTYnNTguNyJOIDgwwrAzNic0NC4zIkU!5e0!3m2!1sen!2slk!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "grayscale(0.7) contrast(1.05)" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </SectionReveal>

      <div className="mt-16 grid sm:grid-cols-3 gap-5">
        {distGuide.map((d) => (
          <SectionReveal key={d.title}>
            <div className="card-frame p-7 h-full">
              <d.icon size={22} className="text-accent" strokeWidth={1.5} />
              <h3 className="mt-5 font-heading text-xl font-medium text-primary">{d.title}</h3>
              <ul className="mt-4 space-y-2">
                {d.items.map((item) => (
                  <li key={item} className="font-body text-sm text-foreground/75 leading-relaxed">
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
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5 max-w-5xl mx-auto">
          {attractions.map((a) => (
            <div key={a.name} className="flex items-start gap-3 font-body text-sm py-2 border-b border-border/40">
              <MapPin size={14} className="text-accent shrink-0 mt-1" strokeWidth={1.6} />
              <div className="flex-1 flex items-baseline justify-between gap-3">
                <span className="text-foreground">{a.name}</span>
                <span className="text-muted-foreground text-xs whitespace-nowrap">{a.dist} · {a.time}</span>
              </div>
            </div>
          ))}
        </div>
      </SectionReveal>
    </div>
  </section>
);

export default Location;
