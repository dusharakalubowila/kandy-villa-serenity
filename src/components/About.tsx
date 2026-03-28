import SectionReveal from "./SectionReveal";
import gardenImg from "@/assets/garden-view.jpg";
import villaImg from "@/assets/about-villa.jpg";
import verandaImg from "@/assets/about-veranda.jpg";

const About = () => (
  <section id="about" className="section-padding bg-background">
    <div className="max-w-7xl mx-auto">
      <SectionReveal>
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary text-balance text-center">
          Your Perfect Kandy Getaway
        </h2>
      </SectionReveal>

      <div className="mt-14 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <SectionReveal>
          <p className="font-body text-base md:text-lg leading-relaxed text-foreground/85 text-pretty">
            Nestled in the heart of the cultural capital of Sri Lanka, Kandy Villa offers a unique blend of traditional charm and modern comfort. It provides a peaceful escape with stunning views, lush gardens, and a warm, personalized experience for every guest. It serves as a perfect getaway whether guests are exploring Kandy's heritage, unwinding in nature, or enjoying a cozy holiday retreat.
          </p>
          <p className="mt-6 font-body text-sm md:text-base text-muted-foreground leading-relaxed text-pretty">
            Kandy Villa offers comfortable rooms, tasty food, and a peaceful atmosphere—your perfect getaway in the cool hills of Kandy.
          </p>
        </SectionReveal>

        <SectionReveal className="grid grid-cols-2 gap-3">
          <img
            src={villaImg}
            alt="Kandy Villa exterior at dusk"
            className="rounded-lg col-span-2 aspect-video object-cover card-shadow"
            loading="lazy"
          />
          <img
            src={gardenImg}
            alt="Lush tropical garden"
            className="rounded-md aspect-square object-cover card-shadow"
            loading="lazy"
          />
          <img
            src={verandaImg}
            alt="Villa veranda with colonial columns"
            className="rounded-md aspect-square object-cover card-shadow"
            loading="lazy"
          />
        </SectionReveal>
      </div>
    </div>
  </section>
);

export default About;
