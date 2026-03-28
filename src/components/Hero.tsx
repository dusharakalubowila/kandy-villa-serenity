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
      <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-semibold text-[#FDFDFB] tracking-wide text-balance leading-tight">
        Where Elegance Meets Tranquility
      </h1>
      <p className="mt-6 font-body text-lg md:text-xl text-[#FDFDFB]/85 leading-relaxed text-pretty max-w-xl mx-auto">
        Experience tranquility and luxury in the heart of Kandy. Choose Your Sanctuary.
      </p>
      <a
        href="https://www.booking.com/hotel/lk/kandy-villa-kandy4.en-gb.html?aid=311984&label=kandy-villa-kandy4-z9QQ0JaSfAkLlOWqMcf00QS782339795906%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-3652625671%3Alp9069783%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YbSsBl3MCvHsD8UKUHIRFxY&sid=1638d1b74a2054a9b635e375e5846c18&dest_id=-2222251&dest_type=city&dist=0&group_adults=1&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=1&req_children=0&room1=A&sb_price_type=total&sr_order=popularity&srepoch=1774718625&srpvid=4c457a4ddbbd0b6d&type=total&ucfs=1&"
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
