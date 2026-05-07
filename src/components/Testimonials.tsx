import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import SectionReveal from "./SectionReveal";
import SectionHeader from "./SectionHeader";

const reviews = [
  {
    name: "Sarah & John",
    from: "United Kingdom",
    text: "Amazing location! The Botanical Gardens were just a 12-minute drive away — we went there every morning. So convenient.",
  },
  {
    name: "Emma & David",
    from: "Australia",
    text: "Perfect for exploring Kandy. Close to everything but quiet at night. The Arts & Craft Centre was so close for souvenir shopping.",
  },
  {
    name: "Marco & Lisa",
    from: "Germany",
    text: "Great base location. Easy access to the city center and all the attractions. The villa's location made our Kandy trip perfect.",
  },
];

const Testimonials = () => {
  const [idx, setIdx] = useState(0);
  const prev = () => setIdx((i) => (i === 0 ? reviews.length - 1 : i - 1));
  const next = () => setIdx((i) => (i === reviews.length - 1 ? 0 : i + 1));
  const review = reviews[idx];

  return (
    <section className="section-padding bg-background">
      <div className="max-w-3xl mx-auto text-center">
        <SectionHeader eyebrow="Guest Stories" title="What Guests Say" />

        <SectionReveal className="mt-16">
          <div
            className="font-heading text-[7rem] md:text-[9rem] leading-none text-accent/25 select-none"
            aria-hidden
          >
            &ldquo;
          </div>

          <div className="-mt-12">
            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} className="text-accent fill-accent" />
              ))}
            </div>

            <blockquote
              key={idx}
              className="font-heading text-xl md:text-[1.6rem] text-foreground/85 leading-[1.5] italic font-light min-h-[120px] text-pretty"
            >
              {review.text}
            </blockquote>

            <div className="ornament justify-center mt-8"><span className="ornament-dot" /></div>

            <p className="font-body font-medium text-foreground tracking-wide">{review.name}</p>
            <p className="font-body text-xs uppercase tracking-[0.22em] text-muted-foreground mt-1">
              {review.from}
            </p>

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
                    onClick={() => setIdx(i)}
                    aria-label={`Review ${i + 1}`}
                    className={`h-px transition-all duration-300 ${
                      i === idx ? "w-8 bg-accent" : "w-4 bg-muted-foreground/40"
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
