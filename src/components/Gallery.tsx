import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import SectionReveal from "./SectionReveal";
import SectionHeader from "./SectionHeader";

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

  const close = () => setActive(null);
  const prev = () =>
    setActive((i) => (i === null ? null : (i - 1 + images.length) % images.length));
  const next = () =>
    setActive((i) => (i === null ? null : (i + 1) % images.length));

  return (
    <section id="gallery" className="section-padding bg-secondary/40">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Gallery"
          title="A Glimpse of Kandy Villa"
          subtitle="Every corner tells a story of heritage, craft, and quiet comfort."
        />

        <SectionReveal className="mt-16 columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="relative block w-full overflow-hidden rounded-md break-inside-avoid group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                <span className="font-body text-[0.7rem] uppercase tracking-[0.22em] text-background/95">
                  {img.alt}
                </span>
              </span>
            </button>
          ))}
        </SectionReveal>
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/90 backdrop-blur-md p-6"
          onClick={close}
        >
          <button
            className="absolute top-6 right-6 text-background/80 hover:text-background transition"
            aria-label="Close"
            onClick={close}
          >
            <X size={28} />
          </button>
          <button
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-background/70 hover:text-background p-2 rounded-full border border-background/20 hover:border-background/60 transition"
            aria-label="Previous"
            onClick={(e) => { e.stopPropagation(); prev(); }}
          >
            <ChevronLeft size={24} />
          </button>
          <button
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-background/70 hover:text-background p-2 rounded-full border border-background/20 hover:border-background/60 transition"
            aria-label="Next"
            onClick={(e) => { e.stopPropagation(); next(); }}
          >
            <ChevronRight size={24} />
          </button>
          <figure
            className="max-h-[88vh] max-w-5xl flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[active].src}
              alt={images[active].alt}
              className="max-h-[80vh] max-w-full rounded-md shadow-2xl"
            />
            <figcaption className="mt-4 font-body text-[0.7rem] uppercase tracking-[0.22em] text-background/70">
              {images[active].alt}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
};

export default Gallery;
