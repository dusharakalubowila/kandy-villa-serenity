import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import SectionReveal from "./SectionReveal";
import SectionHeader from "./SectionHeader";
import verandaImg from "@/assets/yoga-session.jpg";
import gardenPatioImg from "@/assets/nirwaan-spa.jpg";

const WHATSAPP = "https://wa.me/94740410957";

const experiences = [
  {
    tag: "On-Site · Daily",
    title: "Yoga & Meditation",
    description:
      "Begin your mornings with a guided yoga session in the villa's lush garden. A certified instructor visits the property, leading private and small-group sessions tailored to all levels — from restorative stretches to mindful breathwork.",
    highlights: ["Private & group sessions", "Certified instructor", "Garden & veranda setting", "All levels welcome"],
    image: verandaImg,
    imageAlt: "Kandy Villa veranda — yoga session space",
    cta: "Arrange a Session",
    accent: false,
  },
  {
    tag: "Partner Retreat · 15 min away",
    title: "Ayurvedic Spa at Nirwaan",
    description:
      "As exclusive partners with Nirwaan Retreat — Kandy's premier Ayurvedic wellness centre — our guests receive preferential access and special rates on authentic treatments. Nirwaan's licensed doctors and therapists offer everything from Shirodhara to full Panchakarma programs.",
    highlights: ["Abhyanga full-body massage", "Shirodhara warm oil therapy", "Herbal steam & Pinda Sweda", "Special rates for villa guests"],
    image: gardenPatioImg,
    imageAlt: "Nirwaan Ayurvedic Retreat garden",
    cta: "Book a Treatment",
    accent: true,
  },
];

const Experiences = () => (
  <section id="experiences" className="section-padding bg-primary/[0.03]">
    <div className="max-w-7xl mx-auto">
      <SectionHeader
        eyebrow="Experiences"
        title="Wellness, Culture & Calm"
        subtitle="Beyond the room — curated experiences that make your Kandy stay truly restorative."
      />

      <div className="mt-20 space-y-10">
        {experiences.map((exp, i) => (
          <SectionReveal key={exp.title}>
            <div
              className={`card-frame overflow-hidden grid lg:grid-cols-2 ${
                i % 2 === 1 ? "lg:[direction:rtl]" : ""
              }`}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] lg:aspect-auto overflow-hidden lg:[direction:ltr]">
                <img
                  src={exp.image}
                  alt={exp.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700 ease-out"
                />
                {exp.accent && (
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
                )}
                <span className="absolute top-5 left-5 bg-background/90 backdrop-blur-sm text-accent text-[0.62rem] font-bold tracking-[0.2em] uppercase px-3 py-1.5 rounded-sm">
                  {exp.tag}
                </span>
              </div>

              {/* Content */}
              <div className={`p-10 lg:p-14 flex flex-col justify-center lg:[direction:ltr]`}>
                <p className="eyebrow text-accent">
                  {i === 0 ? "At the Villa" : "Partner Experience"}
                </p>
                <h3 className="mt-3 font-heading text-3xl md:text-4xl font-medium text-primary leading-tight">
                  {exp.title}
                </h3>
                <p className="mt-5 font-body text-base text-foreground/80 leading-relaxed text-pretty">
                  {exp.description}
                </p>

                <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {exp.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-3 font-body text-sm text-foreground/75"
                    >
                      <span className="w-1 h-1 rotate-45 bg-accent shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-10 flex flex-col sm:flex-row gap-4">
                  <a
                    href={`${WHATSAPP}?text=${encodeURIComponent(
                      `Hi, I'd like to arrange: ${exp.title}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary gap-2 self-start"
                  >
                    <MessageCircle size={14} />
                    {exp.cta}
                  </a>
                  {i === 1 && (
                    <a
                      href="https://nirwaan.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline self-start text-primary border-primary/30 hover:bg-primary/5 text-[0.78rem]"
                    >
                      Visit Nirwaan Retreat ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          </SectionReveal>
        ))}
      </div>

      {/* Bottom strip — extra offerings */}
      <SectionReveal className="mt-14">
        <div className="border border-border/60 rounded-md bg-background p-8 md:p-10">
          <div className="grid sm:grid-cols-3 gap-8 text-center sm:text-left">
            <div>
              <p className="eyebrow text-accent">Cultural Tours</p>
              <p className="mt-2 font-heading text-xl font-medium text-primary">Explore Kandy</p>
              <p className="mt-2 font-body text-sm text-muted-foreground leading-relaxed">
                Temple of the Tooth, Botanical Gardens, local markets — we arrange guided tours and tuk-tuks on request.
              </p>
            </div>
            <div className="sm:border-x sm:border-border/50 sm:px-8">
              <p className="eyebrow text-accent">Garden Dining</p>
              <p className="mt-2 font-heading text-xl font-medium text-primary">Sri Lankan Cuisine</p>
              <p className="mt-2 font-body text-sm text-muted-foreground leading-relaxed">
                Fresh hoppers, curries, and tropical fruit — served in the garden or on the veranda, all day.
              </p>
            </div>
            <div>
              <p className="eyebrow text-accent">Day Retreats</p>
              <p className="mt-2 font-heading text-xl font-medium text-primary">Combined Packages</p>
              <p className="mt-2 font-body text-sm text-muted-foreground leading-relaxed">
                Yoga morning + Ayurvedic treatment afternoon + garden dinner — ask us to arrange your perfect day.
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-border/50 text-center">
            <p className="font-body text-sm text-muted-foreground mb-4">
              All experiences are arranged personally — enquire via WhatsApp and we'll take care of everything.
            </p>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary gap-2 inline-flex"
            >
              <MessageCircle size={14} />
              Plan My Experience
            </a>
          </div>
        </div>
      </SectionReveal>
    </div>
  </section>
);

export default Experiences;
