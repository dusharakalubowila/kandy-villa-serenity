import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SectionReveal from "./SectionReveal";
import SectionHeader from "./SectionHeader";

// Original assets
import verandaImg from "@/assets/gallery-veranda.jpg";
import chandelierImg from "@/assets/gallery-chandelier.jpg";
import exteriorImg from "@/assets/gallery-exterior.jpg";
import gardenPatioImg from "@/assets/gallery-garden-patio.jpg";
import outdoorSeatingImg from "@/assets/gallery-outdoor-seating.jpg";
import daybedImg from "@/assets/gallery-daybed.jpg";
import loungeImg from "@/assets/gallery-lounge.jpg";
import flowersImg from "@/assets/gallery-flowers.jpg";

// New real villa photos
import villaEntrance from "@/assets/new-villa-entrance.jpg";
import villaEvening from "@/assets/new-villa-evening.jpg";
import gardenEvening from "@/assets/new-garden-evening.jpg";
import kitchenImg from "@/assets/new-kitchen.jpg";
import bbqArea from "@/assets/new-bbq-area.jpg";
import familyRoom1 from "@/assets/new-family-room-1.jpg";
import familyRoom2 from "@/assets/new-family-room-2.jpg";
import gardenSeating from "@/assets/new-garden-seating.jpg";
import gardenPath from "@/assets/new-garden-path.jpg";
import gardenExterior from "@/assets/new-garden-exterior.jpg";
import villaExterior from "@/assets/new-villa-exterior.jpg";
import colonialLounge from "@/assets/new-colonial-lounge.jpg";
import archedRoom from "@/assets/new-arched-room.jpg";
import elegantInterior from "@/assets/new-elegant-interior.jpg";
import staircase from "@/assets/new-staircase.jpg";
import bathroom from "@/assets/new-bathroom.jpg";
import bedroomDesk from "@/assets/new-bedroom-desk.jpg";
import entranceDoor from "@/assets/new-entrance-door.jpg";
import livingRoomTv from "@/assets/new-living-room-tv.jpg";
import livingRoomLounge from "@/assets/new-living-room-lounge.jpg";
import bedroomWindow from "@/assets/new-bedroom-window.jpg";
import decorWall from "@/assets/new-decor-wall.jpg";
import roomGardenView from "@/assets/new-room-garden-view.jpg";
import staircaseHall from "@/assets/new-staircase-hall.jpg";

const images = [
  // Exterior & gardens first
  { src: exteriorImg,        alt: "Kandy Villa front entrance",              cat: "Exterior" },
  { src: villaEntrance,      alt: "Villa entrance and colonial facade",      cat: "Exterior" },
  { src: villaEvening,       alt: "Villa exterior at evening",               cat: "Exterior" },
  { src: gardenSeating,      alt: "Garden seating area on the lawn",         cat: "Garden" },
  { src: gardenPath,         alt: "Lush tropical garden pathway",            cat: "Garden" },
  { src: gardenEvening,      alt: "Garden path at dusk",                     cat: "Garden" },
  { src: gardenExterior,     alt: "Villa garden and exterior",               cat: "Exterior" },
  { src: villaExterior,      alt: "Villa exterior side view",                cat: "Exterior" },
  // Common areas
  { src: verandaImg,         alt: "Colonial veranda with arched pillars",    cat: "Common" },
  { src: chandelierImg,      alt: "Grand crystal chandelier in the hall",    cat: "Common" },
  { src: colonialLounge,     alt: "Colonial-style lounge with large windows",cat: "Common" },
  { src: archedRoom,         alt: "Bright room with arched windows",         cat: "Common" },
  { src: elegantInterior,    alt: "Elegant interior with arched window",     cat: "Common" },
  { src: staircase,          alt: "Colonial wooden staircase",               cat: "Common" },
  { src: staircaseHall,      alt: "Staircase and hallway",                   cat: "Common" },
  { src: entranceDoor,       alt: "Villa entrance with colonial door",       cat: "Common" },
  { src: decorWall,          alt: "Sinhala Niwasa wall decor and art",       cat: "Common" },
  // Rooms
  { src: familyRoom1,        alt: "Family Suite — bedroom",                  cat: "Rooms" },
  { src: familyRoom2,        alt: "Family Suite — interior",                 cat: "Rooms" },
  { src: bedroomDesk,        alt: "Bedroom with wooden desk",                cat: "Rooms" },
  { src: bedroomWindow,      alt: "Bedroom with garden window view",         cat: "Rooms" },
  { src: roomGardenView,     alt: "Room with lush garden view",              cat: "Rooms" },
  { src: bathroom,           alt: "Modern private bathroom",                 cat: "Rooms" },
  // Living & lounge
  { src: kitchenImg,         alt: "Fully equipped shared kitchen",           cat: "Common" },
  { src: bbqArea,            alt: "Outdoor BBQ and grill area",              cat: "Garden" },
  { src: livingRoomTv,       alt: "Living room with smart TV",               cat: "Common" },
  { src: livingRoomLounge,   alt: "Lounge area with colourful furnishings",  cat: "Common" },
  { src: loungeImg,          alt: "Home theatre lounge",                     cat: "Common" },
  // Garden detail
  { src: gardenPatioImg,     alt: "Garden patio with bougainvillea",         cat: "Garden" },
  { src: outdoorSeatingImg,  alt: "Outdoor seating with tropical flowers",   cat: "Garden" },
  { src: daybedImg,          alt: "Carved wooden daybed on the veranda",     cat: "Common" },
  { src: flowersImg,         alt: "Tropical flowers and interior decor",     cat: "Garden" },
];

const CATS = ["All", "Exterior", "Garden", "Rooms", "Common"];

const Gallery = () => {
  const [active, setActive] = useState<number | null>(null);
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? images : images.filter(i => i.cat === filter);

  const close = useCallback(() => setActive(null), []);
  const prev = useCallback(
    () => setActive((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length)),
    [filtered.length]
  );
  const next = useCallback(
    () => setActive((i) => (i === null ? null : (i + 1) % filtered.length)),
    [filtered.length]
  );

  useEffect(() => {
    if (active === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [active, close, prev, next]);

  useEffect(() => {
    document.body.style.overflow = active !== null ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [active]);

  // Close lightbox when filter changes
  useEffect(() => { setActive(null); }, [filter]);

  return (
    <section id="gallery" className="section-padding bg-secondary/40">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Gallery"
          title="A Glimpse of Kandy Villa"
          subtitle="Every corner tells a story of heritage, craft, and quiet comfort."
        />

        {/* Category filter */}
        <SectionReveal className="mt-10">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none justify-start md:justify-center px-1">
            {CATS.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`font-body text-[0.72rem] uppercase tracking-[0.2em] px-4 py-2 rounded-sm border transition-all duration-200 whitespace-nowrap flex-shrink-0 ${
                  filter === cat
                    ? "bg-accent text-accent-foreground border-accent"
                    : "border-border/60 text-muted-foreground hover:border-accent hover:text-accent"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </SectionReveal>

        <SectionReveal className="mt-10 columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
          {filtered.map((img, i) => (
            <button
              key={`${filter}-${i}`}
              onClick={() => setActive(i)}
              className="relative block w-full overflow-hidden rounded-md break-inside-avoid group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label={`View: ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-out"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col items-end justify-start p-3">
                <ZoomIn size={16} className="text-background/90" />
              </span>
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 p-3">
                <span className="font-body text-[0.65rem] uppercase tracking-[0.2em] text-background/90">
                  {img.alt}
                </span>
              </span>
            </button>
          ))}
        </SectionReveal>

        <SectionReveal className="mt-8 text-center">
          <p className="font-body text-xs uppercase tracking-[0.22em] text-muted-foreground">
            {filtered.length} photos · Click to enlarge · Use ← → keys to navigate
          </p>
        </SectionReveal>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/92 backdrop-blur-md p-4 md:p-8"
            onClick={close}
          >
            <button
              className="absolute top-5 right-5 text-background/70 hover:text-background p-2 rounded-full border border-background/20 hover:border-background/60 transition"
              aria-label="Close"
              onClick={close}
            >
              <X size={20} />
            </button>
            <button
              className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 text-background/70 hover:text-background p-2.5 rounded-full border border-background/20 hover:border-background/60 transition"
              aria-label="Previous"
              onClick={(e) => { e.stopPropagation(); prev(); }}
            >
              <ChevronLeft size={22} />
            </button>
            <button
              className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 text-background/70 hover:text-background p-2.5 rounded-full border border-background/20 hover:border-background/60 transition"
              aria-label="Next"
              onClick={(e) => { e.stopPropagation(); next(); }}
            >
              <ChevronRight size={22} />
            </button>

            <AnimatePresence mode="wait">
              <motion.figure
                key={active}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                className="max-h-[85vh] max-w-5xl flex flex-col items-center"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={filtered[active].src}
                  alt={filtered[active].alt}
                  className="max-h-[80vh] max-w-full rounded-md shadow-2xl object-contain"
                />
                <figcaption className="mt-4 flex items-center gap-4">
                  <span className="font-body text-[0.7rem] uppercase tracking-[0.22em] text-background/60">
                    {filtered[active].alt}
                  </span>
                  <span className="font-body text-[0.65rem] text-background/40">
                    {active + 1} / {filtered.length}
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
