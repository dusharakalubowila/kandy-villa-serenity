import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const BOOKING_URL =
  "https://www.booking.com/hotel/lk/kandy-villa-kandy4.en-gb.html?aid=311984&label=kandy-villa-kandy4-z9QQ0JaSfAkLlOWqMcf00QS782339795906%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-3652625671%3Alp9069783%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YbSsBl3MCvHsD8UKUHIRFxY&sid=1638d1b74a2054a9b635e375e5846c18&dest_id=-2222251&dest_type=city&dist=0&group_adults=1&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=1&req_children=0&room1=A&sb_price_type=total&sr_order=popularity&srepoch=1774718625&srpvid=4c457a4ddbbd0b6d&type=total&ucfs=1&";

const Hero = () => (
  <section
    id="home"
    className="relative min-h-svh flex items-center justify-center overflow-hidden"
  >
    <img
      src={heroBg}
      alt="Kandy Villa at dusk surrounded by lush gardens and misty hills"
      className="absolute inset-0 w-full h-full object-cover"
      loading="eager"
    />
    <div className="absolute inset-0 bg-gradient-to-b from-[rgba(20,30,24,0.65)] via-[rgba(20,30,24,0.5)] to-[rgba(20,30,24,0.78)]" />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,30,24,0.35)_0%,transparent_65%)]" />

    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.22, 0.61, 0.36, 1] }}
      className="relative z-10 text-center px-6 max-w-4xl"
    >
      <p
        className="eyebrow text-[#F0DFB8]"
        style={{ textShadow: "0 2px 12px rgba(0,0,0,0.7)" }}
      >
        Boutique Villa · Kandy, Sri Lanka
      </p>

      <div className="ornament justify-center text-[#F0DFB8]/80 my-8">
        <span className="ornament-dot" style={{ background: "#F0DFB8" }} />
      </div>

      <h1
        className="font-heading text-[2.5rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] font-medium text-[#FDFDFB] leading-[1.05] text-balance"
        style={{ textShadow: "0 4px 24px rgba(0,0,0,0.65), 0 2px 6px rgba(0,0,0,0.5)" }}
      >
        Where <em className="not-italic font-light text-[#F0DFB8]">Elegance</em>
        <br className="hidden sm:block" /> Meets Tranquility
      </h1>

      <p
        className="mt-8 font-body text-base md:text-lg text-[#FDFDFB]/95 leading-relaxed text-pretty max-w-xl mx-auto"
        style={{ textShadow: "0 2px 14px rgba(0,0,0,0.7), 0 1px 3px rgba(0,0,0,0.5)" }}
      >
        A heritage retreat in the cool hills of Sri Lanka's cultural capital — quiet rooms, warm service, and a garden that breathes.
      </p>

      <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          Reserve Your Stay
        </a>
        <a
          href="#rooms"
          className="btn-outline text-[#FDFDFB] hover:bg-white/10"
        >
          Explore Rooms
        </a>
      </div>
    </motion.div>

    <motion.a
      href="#about"
      animate={{ y: [0, 8, 0], opacity: [0.9, 0.4, 0.9] }}
      transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#FDFDFB]/70"
      aria-label="Scroll down"
    >
      <span className="font-body text-[0.65rem] uppercase tracking-[0.32em]">Scroll</span>
      <span className="block w-px h-10 bg-[#FDFDFB]/40" />
    </motion.a>
  </section>
);

export default Hero;
