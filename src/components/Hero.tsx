import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Users, ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const BOOKING_URL =
  "https://www.booking.com/hotel/lk/kandy-villa-kandy4.en-gb.html?aid=311984&label=kandy-villa-kandy4-z9QQ0JaSfAkLlOWqMcf00QS782339795906%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-3652625671%3Alp9069783%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YbSsBl3MCvHsD8UKUHIRFxY&sid=1638d1b74a2054a9b635e375e5846c18&dest_id=-2222251&dest_type=city&dist=0&group_adults=1&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=1&req_children=0&room1=A&sb_price_type=total&sr_order=popularity&srepoch=1774718625&srpvid=4c457a4ddbbd0b6d&type=total&ucfs=1&";

const today = new Date().toISOString().split("T")[0];
const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];

const Hero = () => {
  const [checkin, setCheckin] = useState(today);
  const [checkout, setCheckout] = useState(tomorrow);
  const [guests, setGuests] = useState(2);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    const url = `${BOOKING_URL}&checkin=${checkin}&checkout=${checkout}&group_adults=${guests}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="home"
      className="relative min-h-svh flex flex-col overflow-hidden"
    >
      <img
        src={heroBg}
        alt="Kandy Villa at dusk surrounded by lush gardens and misty hills"
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(20,30,24,0.65)] via-[rgba(20,30,24,0.45)] to-[rgba(20,30,24,0.82)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,30,24,0.25)_0%,transparent_65%)]" />

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 0.61, 0.36, 1] }}
        className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6"
      >
        <p
          className="eyebrow text-[#F0DFB8]"
          style={{ textShadow: "0 2px 12px rgba(0,0,0,0.7)" }}
        >
          Boutique Villa · Yoga · Ayurveda · Kandy, Sri Lanka
        </p>

        <div className="ornament justify-center text-[#F0DFB8]/80 my-6">
          <span className="ornament-dot" style={{ background: "#F0DFB8" }} />
        </div>

        <h1
          className="font-heading text-[2.5rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] font-medium text-[#FDFDFB] leading-[1.05] text-balance max-w-4xl"
          style={{ textShadow: "0 4px 24px rgba(0,0,0,0.65), 0 2px 6px rgba(0,0,0,0.5)" }}
        >
          Where <em className="not-italic font-light text-[#F0DFB8]">Elegance</em>
          <br className="hidden sm:block" /> Meets Tranquility
        </h1>

        <p
          className="mt-7 font-body text-base md:text-lg text-[#FDFDFB]/95 leading-relaxed text-pretty max-w-xl"
          style={{ textShadow: "0 2px 14px rgba(0,0,0,0.7), 0 1px 3px rgba(0,0,0,0.5)" }}
        >
          A heritage retreat in the cool hills of Sri Lanka's cultural capital — quiet rooms, warm service, and a garden that breathes.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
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

      {/* Booking Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
        className="relative z-10 w-full px-4 sm:px-6 pb-10"
      >
        <div className="max-w-5xl mx-auto">
          <form
            onSubmit={handleBook}
            className="bg-background/95 backdrop-blur-md border border-border/40 rounded-md shadow-2xl"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border/40">
              {/* Check-in */}
              <label className="flex flex-col gap-1 px-5 py-4 cursor-pointer group">
                <span className="flex items-center gap-2 eyebrow text-muted-foreground group-focus-within:text-accent transition-colors">
                  <CalendarDays size={13} className="shrink-0" />
                  Check-in
                </span>
                <input
                  type="date"
                  value={checkin}
                  min={today}
                  onChange={(e) => setCheckin(e.target.value)}
                  className="bg-transparent font-body text-sm text-foreground focus:outline-none"
                />
              </label>

              {/* Check-out */}
              <label className="flex flex-col gap-1 px-5 py-4 cursor-pointer group">
                <span className="flex items-center gap-2 eyebrow text-muted-foreground group-focus-within:text-accent transition-colors">
                  <CalendarDays size={13} className="shrink-0" />
                  Check-out
                </span>
                <input
                  type="date"
                  value={checkout}
                  min={checkin || today}
                  onChange={(e) => setCheckout(e.target.value)}
                  className="bg-transparent font-body text-sm text-foreground focus:outline-none"
                />
              </label>

              {/* Guests */}
              <label className="flex flex-col gap-1 px-5 py-4 cursor-pointer group">
                <span className="flex items-center gap-2 eyebrow text-muted-foreground group-focus-within:text-accent transition-colors">
                  <Users size={13} className="shrink-0" />
                  Guests
                </span>
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="bg-transparent font-body text-sm text-foreground focus:outline-none cursor-pointer"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "Adult" : "Adults"}
                    </option>
                  ))}
                </select>
              </label>

              {/* Book button */}
              <div className="flex items-center px-5 py-4">
                <button
                  type="submit"
                  className="btn-primary w-full justify-center gap-2"
                >
                  Check Availability
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </form>

          <p className="text-center mt-3 font-body text-[0.65rem] uppercase tracking-[0.22em] text-[#FDFDFB]/45">
            Best rate guaranteed · Direct booking saves 20%
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
