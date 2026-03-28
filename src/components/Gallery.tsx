import { useState } from "react";
import { X } from "lucide-react";
import SectionReveal from "./SectionReveal";

import verandaImg from "@/assets/gallery-veranda.jpg";
import chandelierImg from "@/assets/gallery-chandelier.jpg";
import exteriorImg from "@/assets/gallery-exterior.jpg";
import gardenPatioImg from "@/assets/gallery-garden-patio.jpg";
import outdoorSeatingImg from "@/assets/gallery-outdoor-seating.jpg";
import daybedImg from "@/assets/gallery-daybed.jpg";
import loungeImg from "@/assets/gallery-lounge.jpg";
import flowersImg from "@/assets/gallery-flowers.jpg";

const images = [
  { src: exteriorImg,      alt: "Kandy Villa front entrance" },
  { src: verandaImg,       alt: "Colonial veranda with arched pillars" },
  { src: chandelierImg,    alt: "Grand crystal chandelier in the main hall" },
  { src: gardenPatioImg,   alt: "Garden patio with bougainvillea" },
  { src: outdoorSeatingImg,alt: "Outdoor seating area with orange flowers" },
  { src: daybedImg,        alt: "Carved wooden daybed on the veranda" },
  { src: loungeImg,        alt: "Living lounge with home theatre" },
  { src: flowersImg,       alt: "Tropical flowers and interior decor" },
];

const Gallery = () => {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="gallery" className="section-padding bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <SectionReveal>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary text-center text-balance">
            A Glimpse of Kandy Villa
          </h2>
          <p className="text-center mt-3 font-body text-muted-foreground">
            Every corner tells a story of heritage and comfort
          </p>
        </SectionReveal>

        <SectionReveal className="mt-12 columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="block w-full overflow-hidden rounded-lg break-inside-avoid group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full object-cover group-hover:scale-105 transition-transform duration-500 card-shadow"
              />
            </button>
          ))}
        </SectionReveal>
      </div>

      {/* Lightbox */}
      {active !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          onClick={() => setActive(null)}
        >
          <button
            className="absolute top-4 right-4 text-white/80 hover:text-white"
            aria-label="Close"
            onClick={() => setActive(null)}
          >
            <X size={32} />
          </button>
          <img
            src={images[active].src}
            alt={images[active].alt}
            className="max-h-[90vh] max-w-full rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default Gallery;
