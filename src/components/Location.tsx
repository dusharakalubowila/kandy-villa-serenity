import { MapPin, Car, Footprints, Compass } from "lucide-react";
import SectionReveal from "./SectionReveal";

const attractions = [
  { name: "Temple of the Sacred Tooth Relic", dist: "4km", time: "15 min drive" },
  { name: "Kandy Lake", dist: "4km", time: "15 min" },
  { name: "Royal Botanical Gardens", dist: "5km", time: "12 min" },
  { name: "Bahirawakanda Buddha", dist: "3.9km", time: "12 min" },
  { name: "Bio Foods", dist: "2.2km", time: "8 min" },
  { name: "Kandyan Arts Restaurant", dist: "2.7km", time: "10 min" },
];

const distGuide = [
  { icon: Footprints, title: "Walking", items: ["City Center – 15 min"] },
  { icon: Car, title: "Short Drive", items: ["Tooth Temple – 15 min", "Botanical Gardens – 12 min"] },
  { icon: Compass, title: "Day Trips", items: ["Sigiriya – 2 hrs", "Nuwara Eliya – 2 hrs"] },
];

const Location = () => (
  <section id="location" className="section-padding bg-secondary/30">
    <div className="max-w-7xl mx-auto">
      <SectionReveal>
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary text-center text-balance">
          Perfectly Positioned in Kandy
        </h2>
        <p className="text-center mt-3 font-body text-muted-foreground text-sm">
          343 George E. de Silva Mawatha, CP 20000, Kandy · Quiet residential area, close to city center
        </p>
      </SectionReveal>

      {/* Map */}
      <SectionReveal className="mt-10">
        <div className="rounded-lg overflow-hidden card-shadow aspect-video max-h-[400px]">
          <iframe
            title="Kandy Villa Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.5!2d80.6123!3d7.2829!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMTYnNTguNyJOIDgwwrAzNic0NC4zIkU!5e0!3m2!1sen!2slk!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "grayscale(0.6) contrast(1.1)" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </SectionReveal>

      {/* Distance Guide */}
      <div className="mt-12 grid sm:grid-cols-3 gap-6">
        {distGuide.map((d) => (
          <SectionReveal key={d.title}>
            <div className="bg-card p-6 rounded-lg card-shadow">
              <div className="flex items-center gap-3 mb-4">
                <d.icon size={20} className="text-accent" />
                <h3 className="font-heading text-lg font-bold text-foreground">{d.title}</h3>
              </div>
              <ul className="space-y-2">
                {d.items.map((item) => (
                  <li key={item} className="font-body text-sm text-foreground/75">{item}</li>
                ))}
              </ul>
            </div>
          </SectionReveal>
        ))}
      </div>

      {/* Attractions grid */}
      <SectionReveal className="mt-12">
        <h3 className="font-heading text-xl font-bold text-foreground mb-6">Nearby Attractions</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {attractions.map((a) => (
            <div key={a.name} className="flex items-start gap-3 font-body text-sm">
              <MapPin size={16} className="text-accent shrink-0 mt-0.5" />
              <div>
                <span className="text-foreground font-medium">{a.name}</span>
                <span className="text-muted-foreground ml-2">{a.dist} · {a.time}</span>
              </div>
            </div>
          ))}
        </div>
      </SectionReveal>
    </div>
  </section>
);

export default Location;
