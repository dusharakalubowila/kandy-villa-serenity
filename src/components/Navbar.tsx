import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/KAndy villa Logo.jpeg";
import logoLight from "@/assets/KAndy villa Logo.jpeg";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Rooms", href: "#rooms" },
  { label: "Gallery", href: "#gallery" },
  { label: "Dining", href: "#dining" },
  { label: "Experiences", href: "#experiences" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];

const BOOKING_URL =
  "https://www.booking.com/hotel/lk/kandy-villa-kandy4.en-gb.html?aid=311984&label=kandy-villa-kandy4-z9QQ0JaSfAkLlOWqMcf00QS782339795906%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-3652625671%3Alp9069783%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YbSsBl3MCvHsD8UKUHIRFxY&sid=1638d1b74a2054a9b635e375e5846c18&dest_id=-2222251&dest_type=city&dist=0&group_adults=1&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=1&req_children=0&room1=A&sb_price_type=total&sr_order=popularity&srepoch=1774718625&srpvid=4c457a4ddbbd0b6d&type=total&ucfs=1&";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks.map((l) => l.href.slice(1));
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { threshold: 0.35 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const linkColor = scrolled
    ? "text-foreground/80 hover:text-accent"
    : "text-white/90 hover:text-accent nav-link-on-hero";

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border/50 shadow-sm"
            : "bg-gradient-to-b from-black/55 via-black/20 to-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
          <a href="#home" className="flex items-center" aria-label="Kandy Villa home">
            <img
              src={logo}
              alt="Kandy Villa"
              className={`h-16 md:h-20 w-auto transition-all duration-500 ${
                scrolled || open
                  ? "[mix-blend-mode:multiply]"
                  : "[filter:invert(1)_brightness(1.15)] [mix-blend-mode:screen]"
              }`}
            />
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`nav-link ${linkColor} ${
                  active === l.href.slice(1)
                    ? "after:!scale-x-100 text-accent"
                    : ""
                }`}
              >
                {l.label}
              </a>
            ))}
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary py-2.5 px-5 text-[0.7rem]"
            >
              Reserve
            </a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className={`md:hidden p-1 transition-colors z-[60] relative ${
              open ? "text-foreground" : scrolled ? "text-foreground" : "text-white"
            }`}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <AnimatePresence mode="wait">
              {open ? (
                <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <X size={24} />
                </motion.span>
              ) : (
                <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <Menu size={24} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* Full-screen mobile menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 0.61, 0.36, 1] }}
            className="md:hidden fixed inset-0 z-40 bg-background flex flex-col"
          >
            {/* Top spacer for navbar height */}
            <div className="h-[88px] border-b border-border/40 shrink-0" />

            {/* Nav links — scrollable if needed */}
            <div className="flex-1 overflow-y-auto px-8 py-6">
              <nav className="space-y-1">
                {navLinks.map((l, i) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.06, duration: 0.3 }}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between py-4 border-b border-border/30 transition-colors ${
                      active === l.href.slice(1)
                        ? "text-accent"
                        : "text-foreground/80 hover:text-accent"
                    }`}
                  >
                    <span className="font-body text-base uppercase tracking-[0.25em]">
                      {l.label}
                    </span>
                    {active === l.href.slice(1) && (
                      <span className="w-1.5 h-1.5 rotate-45 bg-accent" />
                    )}
                  </motion.a>
                ))}
              </nav>
            </div>

            {/* Bottom CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="px-8 py-6 border-t border-border/40 bg-secondary/40 shrink-0"
            >
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="btn-primary w-full justify-center text-base py-4"
              >
                Reserve Now
              </a>
              <p className="text-center font-body text-xs text-muted-foreground mt-3 uppercase tracking-[0.18em]">
                Best rate guaranteed · Save 20%
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
