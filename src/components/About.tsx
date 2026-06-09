import SectionReveal from "./SectionReveal";
import SectionHeader from "./SectionHeader";
import gardenImg from "@/assets/new-garden-path.jpg";
import villaImg from "@/assets/new-villa-entrance.jpg";
import verandaImg from "@/assets/new-colonial-lounge.jpg";

const stats = [
  { value: "4.8★", label: "Guest Rating", sub: "on Booking.com" },
  { value: "5", label: "Boutique Rooms", sub: "each unique" },
  { value: "10+", label: "Years Heritage", sub: "in Kandy" },
  { value: "2 km", label: "City Centre", sub: "15 min walk" },
];

const About = () => (
  <section id="about" className="section-padding bg-background">
    <div className="max-w-7xl mx-auto">
      <SectionHeader
        eyebrow="About the Villa"
        title="Your Perfect Kandy Getaway"
      />

      <div className="mt-20 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <SectionReveal className="lg:col-span-5">
          <p className="font-heading text-2xl md:text-[1.7rem] leading-[1.35] text-foreground font-light italic text-pretty">
            "A peaceful escape with stunning views, lush gardens, and warm, personal hospitality."
          </p>
          <p className="mt-8 font-body text-base leading-relaxed text-foreground/80 text-pretty">
            Nestled in the heart of Sri Lanka's cultural capital, Kandy Villa offers a unique blend of traditional charm and modern comfort — a quiet sanctuary whether you're exploring Kandy's heritage, unwinding in nature, or settling in for a long, slow holiday.
          </p>
          <p className="mt-5 font-body text-sm md:text-base text-muted-foreground leading-relaxed text-pretty">
            Comfortable rooms, thoughtful food, and a calm atmosphere — the cool hills of Kandy at their most welcoming.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-px bg-border/60 border border-border/60 rounded-md overflow-hidden">
            {stats.map((s) => (
              <div key={s.label} className="bg-background px-5 py-5">
                <p className="font-heading text-3xl font-medium text-accent">{s.value}</p>
                <p className="mt-1 font-body text-[0.82rem] font-semibold text-foreground">{s.label}</p>
                <p className="font-body text-[0.7rem] text-muted-foreground">{s.sub}</p>
              </div>
            ))}
          </div>
        </SectionReveal>

        <SectionReveal className="lg:col-span-7 grid grid-cols-6 gap-4">
          <img
            src={villaImg}
            alt="Kandy Villa exterior at dusk"
            className="rounded-md col-span-6 aspect-[16/10] object-cover card-shadow"
            loading="lazy"
          />
          <img
            src={gardenImg}
            alt="Lush tropical garden"
            className="rounded-md col-span-3 aspect-square object-cover card-shadow"
            loading="lazy"
          />
          <img
            src={verandaImg}
            alt="Villa veranda with colonial columns"
            className="rounded-md col-span-3 aspect-square object-cover card-shadow translate-y-6"
            loading="lazy"
          />
        </SectionReveal>
      </div>
    </div>
  </section>
);

export default About;
