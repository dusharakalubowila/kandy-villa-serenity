import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import SectionReveal from "./SectionReveal";

const reviews = [
  {
    name: "Sarah & John",
    from: "UK",
    text: "Amazing location! The Botanical Gardens were just a 12-minute drive away - we went there every morning. So convenient!",
  },
  {
    name: "Emma & David",
    from: "Australia",
    text: "Perfect for exploring Kandy. Close to everything but quiet at night. The Arts & Craft Centre was so close for souvenir shopping!",
  },
  {
    name: "Marco & Lisa",
    from: "Germany",
    text: "Great base location. Easy access to the city center and all attractions. The villa's location made our Kandy trip perfect!",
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
        <SectionReveal>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary text-balance">
            What Guests Say
          </h2>
        </SectionReveal>

        <SectionReveal className="mt-12">
          <div className="flex justify-center gap-1 mb-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={18} className="text-accent fill-accent" />
            ))}
          </div>
          <blockquote className="font-body text-lg md:text-xl text-foreground/85 leading-relaxed italic min-h-[80px]">
            "{review.text}"
          </blockquote>
          <p className="mt-6 font-body font-bold text-foreground">{review.name}</p>
          <p className="font-body text-sm text-muted-foreground">{review.from}</p>

          <div className="mt-8 flex justify-center gap-4">
            <button
              onClick={prev}
              className="p-2 rounded-full border border-border hover:bg-secondary transition-colors"
              aria-label="Previous review"
            >
              <ChevronLeft size={20} className="text-foreground" />
            </button>
            <div className="flex items-center gap-2">
              {reviews.map((_, i) => (
                <span
                  key={i}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    i === idx ? "bg-accent" : "bg-muted"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="p-2 rounded-full border border-border hover:bg-secondary transition-colors"
              aria-label="Next review"
            >
              <ChevronRight size={20} className="text-foreground" />
            </button>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
};

export default Testimonials;
