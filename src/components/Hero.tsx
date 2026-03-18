import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => (
  <section id="home" className="relative min-h-svh flex items-center justify-center overflow-hidden">
    {/* Background */}
    <img
      src={heroBg}
      alt="Kandy Villa at dusk surrounded by lush gardens and misty hills"
      className="absolute inset-0 w-full h-full object-cover"
      loading="eager"
    />
    {/* Overlay */}
    <div className="absolute inset-0 bg-gradient-to-b from-[rgba(26,36,25,0.35)] via-[rgba(26,36,25,0.25)] to-[rgba(26,36,25,0.6)]" />

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      className="relative z-10 text-center px-6 max-w-3xl"
    >
      <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-[#FDFDFB] tracking-[-0.02em] text-balance leading-tight">
        Where Elegance Meets Tranquility
      </h1>
      <p className="mt-6 font-body text-lg md:text-xl text-[#FDFDFB]/85 leading-relaxed text-pretty max-w-xl mx-auto">
        Experience tranquility and luxury in the heart of Kandy. Choose Your Sanctuary.
      </p>
      <a
        href="https://www.booking.com"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-10 bg-accent text-accent-foreground px-8 py-4 rounded-lg font-body text-lg font-bold gold-glow hover:brightness-110 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
      >
        Book Now
      </a>
    </motion.div>

    {/* Scroll arrow */}
    <motion.a
      href="#about"
      animate={{ y: [0, 8, 0] }}
      transition={{ repeat: Infinity, duration: 2 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#FDFDFB]/70"
      aria-label="Scroll down"
    >
      <ChevronDown size={32} />
    </motion.a>
  </section>
);

export default Hero;
