import { useState, useEffect, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SectionReveal from "./SectionReveal";
import SectionHeader from "./SectionHeader";

const reviews = [
  {
    name: "Sarah & John",
    from: "United Kingdom",
    text: "Amazing location! The Botanical Gardens were just a 12-minute drive away — we went there every morning. The villa's calm atmosphere made it impossible to leave.",
    score: "9.4",
  },
  {
    name: "Emma & David",
    from: "Australia",
    text: "Perfect for exploring Kandy. Close to everything but wonderfully quiet at night. The staff went above and beyond to recommend hidden gems around the city.",
    score: "9.6",
  },
  {
    name: "Marco & Lisa",
    from: "Germany",
    text: "Fantastic base for our Sri Lanka trip. Easy access to the city center and all the major attractions. Clean rooms, great WiFi, and genuinely warm hospitality.",
    score: "9.2",
  },
  {
    name: "Priya & Raj",
    from: "Singapore",
    text: "The breakfast was spectacular — fresh Sri Lankan hoppers, tropical fruit, and the best pol sambol we tasted in the whole country. We came back every morning.",
    score: "9.8",
  },
  {
    name: "Anne & Thomas",
    from: "France",
    text: "Our honeymoon suite was pure magic. Waking up to a garden view at sunrise with birdsong outside our window — we extended our stay twice and didn't regret it.",
    score: "10",
  },
  {
    name: "Michael",
    from: "United States",
    text: "Stayed for a week and didn't want to leave. The staff remembered my name by day two and my preferences by day three. That kind of personal touch is rare anywhere.",
    score: "9.5",
  },
];

const Testimonials = () => {
  const [idx, setIdx] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = useCallback(
    (next: number) => {
      setDirection(next > idx ? 1 : -1);
      setIdx(next);
    },
    [idx]
  );

  const prev = () => go(idx === 0 ? reviews.length - 1 : idx - 1);
  const next = () => go(idx === reviews.length - 1 ? 0 : idx + 1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setIdx((i) => (i === reviews.length - 1 ? 0 : i + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const review = reviews[idx];

  return (
    <section className="section-padding bg-background overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <SectionHeader eyebrow="Guest Stories" title="What Our Guests Say" />

        {/* Overall score */}
        <SectionReveal className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
          <div className="flex items-center gap-2 bg-accent/10 border border-accent/25 rounded-sm px-5 py-3">
            <span className="font-heading text-2xl font-medium text-accent">9.2</span>
            <div className="text-left">
              <p className="font-body text-[0.72rem] font-semibold text-foreground">Superb</p>
              <p className="font-body text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">Booking.com score</p>
            </div>
          </div>
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={16} className="text-accent fill-accent" />
            ))}
          </div>
          <p className="font-body text-sm text-muted-foreground">Based on verified guest reviews</p>
        </SectionReveal>

        <SectionReveal className="mt-16">
          <div
            className="font-heading text-[6rem] md:text-[8rem] leading-none text-accent/20 select-none text-center"
            aria-hidden
          >
            &ldquo;
          </div>

          <div className="-mt-10">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.blockquote
                key={idx}
                custom={direction}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -40 }}
                transition={{ duration: 0.4, ease: [0.22, 0.61, 0.36, 1] }}
                className="font-heading text-xl md:text-[1.55rem] text-foreground/85 leading-[1.55] italic font-light min-h-[120px] text-center text-pretty px-4"
              >
                {review.text}
              </motion.blockquote>
            </AnimatePresence>

            <div className="ornament justify-center mt-8">
              <span className="ornament-dot" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`meta-${idx}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center"
              >
                <p className="font-body font-semibold text-foreground tracking-wide">{review.name}</p>
                <p className="font-body text-xs uppercase tracking-[0.22em] text-muted-foreground mt-1">
                  {review.from}
                </p>
                <div className="mt-2 inline-flex items-center gap-1.5 bg-accent/10 rounded-full px-3 py-1">
                  <Star size={11} className="text-accent fill-accent" />
                  <span className="font-body text-[0.7rem] font-semibold text-accent">{review.score} / 10</span>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex justify-center items-center gap-6">
              <button
                onClick={prev}
                className="p-2.5 rounded-full border border-border/70 hover:border-accent hover:text-accent transition-colors"
                aria-label="Previous review"
              >
                <ChevronLeft size={18} />
              </button>
              <div className="flex items-center gap-2">
                {reviews.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => go(i)}
                    aria-label={`Review ${i + 1}`}
                    className={`h-px transition-all duration-300 ${
                      i === idx ? "w-8 bg-accent" : "w-3 bg-muted-foreground/30"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="p-2.5 rounded-full border border-border/70 hover:border-accent hover:text-accent transition-colors"
                aria-label="Next review"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
};

export default Testimonials;
