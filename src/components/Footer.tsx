import { Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react";
import logo from "@/assets/KAndy villa Logo.jpeg";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="section-padding py-16">
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="lg:col-span-1">
          <img
            src={logo}
            alt="Kandy Villa"
            className="h-24 w-auto [filter:invert(1)] [mix-blend-mode:screen]"
          />
          <p className="mt-5 font-body text-sm text-primary-foreground/65 leading-relaxed">
            Where elegance meets tranquility — a heritage retreat in the heart of Kandy, Sri Lanka.
          </p>
        </div>

        <div>
          <h4 className="eyebrow text-primary-foreground/60">Contact</h4>
          <div className="mt-5 space-y-3 font-body text-sm text-primary-foreground/75">
            <a href="tel:+94740410957" className="flex items-center gap-3 hover:text-accent transition-colors">
              <Phone size={14} className="text-accent" strokeWidth={1.6} /> +94 74 041 0957
            </a>
            <a href="tel:+94812226118" className="flex items-center gap-3 hover:text-accent transition-colors">
              <Phone size={14} className="text-accent" strokeWidth={1.6} /> +94 81 222 6118
            </a>
            <a href="mailto:kandyvillainfo@gmail.com" className="flex items-center gap-3 hover:text-accent transition-colors">
              <Mail size={14} className="text-accent" strokeWidth={1.6} /> kandyvillainfo@gmail.com
            </a>
          </div>
        </div>

        <div>
          <h4 className="eyebrow text-primary-foreground/60">Address</h4>
          <div className="mt-5 flex items-start gap-3 font-body text-sm text-primary-foreground/75 leading-relaxed">
            <MapPin size={14} className="text-accent shrink-0 mt-1" strokeWidth={1.6} />
            <span>
              343 George E. de Silva Mawatha,<br />
              CP 20000, Kandy, Sri Lanka
            </span>
          </div>
        </div>

        <div>
          <h4 className="eyebrow text-primary-foreground/60">Follow</h4>
          <div className="mt-5 flex gap-3">
            <a
              href="#"
              aria-label="Instagram"
              className="p-2.5 rounded-full border border-primary-foreground/15 hover:border-accent hover:text-accent transition-colors"
            >
              <Instagram size={16} className="text-accent" strokeWidth={1.6} />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="p-2.5 rounded-full border border-primary-foreground/15 hover:border-accent hover:text-accent transition-colors"
            >
              <Facebook size={16} className="text-accent" strokeWidth={1.6} />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-3 font-body text-xs text-primary-foreground/45">
        <span>© {new Date().getFullYear()} Kandy Villa. All rights reserved.</span>
        <span className="uppercase tracking-[0.22em]">Kandy · Sri Lanka</span>
      </div>
    </div>
  </footer>
);

export default Footer;
