import { Instagram, Facebook, MapPin, Phone, Mail, ExternalLink } from "lucide-react";
import logo from "@/assets/KAndy villa Logo.jpeg";

const BOOKING_URL =
  "https://www.booking.com/hotel/lk/kandy-villa-kandy4.en-gb.html?aid=311984&label=kandy-villa-kandy4-z9QQ0JaSfAkLlOWqMcf00QS782339795906%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-3652625671%3Alp9069783%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YbSsBl3MCvHsD8UKUHIRFxY&sid=1638d1b74a2054a9b635e375e5846c18";

const quickLinks = [
  { label: "Rooms & Suites", href: "#rooms" },
  { label: "Gallery", href: "#gallery" },
  { label: "Dining", href: "#dining" },
  { label: "Experiences", href: "#experiences" },
  { label: "Location", href: "#location" },
  { label: "Contact Us", href: "#contact" },
];

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-20">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="lg:col-span-1">
          <img
            src={logo}
            alt="Kandy Villa"
            className="h-20 w-auto [filter:invert(1)_brightness(1.1)] [mix-blend-mode:screen]"
          />
          <p className="mt-5 font-body text-sm text-primary-foreground/60 leading-relaxed">
            Where elegance meets tranquility — a heritage retreat in the heart of Kandy, Sri Lanka.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="p-2.5 rounded-full border border-primary-foreground/15 hover:border-accent hover:text-accent transition-colors"
            >
              <Instagram size={15} className="text-primary-foreground/60" strokeWidth={1.6} />
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="p-2.5 rounded-full border border-primary-foreground/15 hover:border-accent hover:text-accent transition-colors"
            >
              <Facebook size={15} className="text-primary-foreground/60" strokeWidth={1.6} />
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="eyebrow text-primary-foreground/50">Explore</h4>
          <ul className="mt-5 space-y-3">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="font-body text-sm text-primary-foreground/65 hover:text-accent transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 font-body text-sm text-accent hover:text-accent/80 transition-colors"
              >
                Book on Booking.com <ExternalLink size={11} />
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="eyebrow text-primary-foreground/50">Contact</h4>
          <div className="mt-5 space-y-3.5 font-body text-sm text-primary-foreground/65">
            <a href="tel:+94740410957" className="flex items-center gap-3 hover:text-accent transition-colors">
              <Phone size={13} className="text-accent shrink-0" strokeWidth={1.7} />
              +94 74 041 0957 (WhatsApp)
            </a>
            <a href="tel:+94812226118" className="flex items-center gap-3 hover:text-accent transition-colors">
              <Phone size={13} className="text-accent shrink-0" strokeWidth={1.7} />
              +94 81 222 6118
            </a>
            <a href="mailto:kandyvillainfo@gmail.com" className="flex items-center gap-3 hover:text-accent transition-colors">
              <Mail size={13} className="text-accent shrink-0" strokeWidth={1.7} />
              kandyvillainfo@gmail.com
            </a>
          </div>
        </div>

        {/* Address */}
        <div>
          <h4 className="eyebrow text-primary-foreground/50">Find Us</h4>
          <div className="mt-5 flex items-start gap-3 font-body text-sm text-primary-foreground/65 leading-relaxed">
            <MapPin size={13} className="text-accent shrink-0 mt-1" strokeWidth={1.7} />
            <span>
              343 George E. de Silva Mawatha,<br />
              CP 20000, Kandy,<br />
              Sri Lanka
            </span>
          </div>
          <a
            href="https://maps.google.com/?q=Kandy+Villa+343+George+E+de+Silva+Mawatha+Kandy"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center gap-1.5 font-body text-xs uppercase tracking-[0.18em] text-accent hover:text-accent/80 transition-colors"
          >
            Get Directions <ExternalLink size={10} />
          </a>
        </div>
      </div>

      <div className="mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-3 font-body text-xs text-primary-foreground/35">
        <span>© {new Date().getFullYear()} Kandy Villa. All rights reserved.</span>
        <span className="uppercase tracking-[0.22em]">Kandy · Sri Lanka · Est. 2010</span>
      </div>
    </div>
  </footer>
);

export default Footer;
