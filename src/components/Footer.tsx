import { Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-primary-foreground section-padding py-12">
    <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
      <div>
        <h3 className="font-heading text-xl font-bold">
          Kandy <span className="text-accent">Villa</span>
        </h3>
        <p className="mt-3 font-body text-sm text-primary-foreground/60 leading-relaxed">
          Where Elegance Meets Tranquility. Your luxury escape in the heart of Kandy, Sri Lanka.
        </p>
      </div>
      <div>
        <h4 className="font-body text-xs uppercase tracking-widest text-primary-foreground/50 mb-3">Contact</h4>
        <div className="space-y-2 font-body text-sm text-primary-foreground/70">
          <div className="flex items-center gap-2"><Phone size={14} className="text-accent" /> +94 74 041 0957</div>
          <div className="flex items-center gap-2"><Phone size={14} className="text-accent" /> +94 81 222 6118</div>
          <div className="flex items-center gap-2"><Mail size={14} className="text-accent" /> kandyvillainfo@gmail.com</div>
        </div>
      </div>
      <div>
        <h4 className="font-body text-xs uppercase tracking-widest text-primary-foreground/50 mb-3">Address</h4>
        <div className="flex items-start gap-2 font-body text-sm text-primary-foreground/70">
          <MapPin size={14} className="text-accent shrink-0 mt-0.5" />
          343 George E. de Silva Mawatha, CP 20000, Kandy, Sri Lanka
        </div>
      </div>
      <div>
        <h4 className="font-body text-xs uppercase tracking-widest text-primary-foreground/50 mb-3">Follow Us</h4>
        <div className="flex gap-3">
          <a href="#" aria-label="Instagram" className="p-2 rounded-full bg-primary-foreground/10 hover:bg-accent/20 transition-colors">
            <Instagram size={18} className="text-accent" />
          </a>
          <a href="#" aria-label="Facebook" className="p-2 rounded-full bg-primary-foreground/10 hover:bg-accent/20 transition-colors">
            <Facebook size={18} className="text-accent" />
          </a>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-primary-foreground/10 text-center font-body text-xs text-primary-foreground/40">
      © {new Date().getFullYear()} Kandy Villa. All rights reserved.
    </div>
  </footer>
);

export default Footer;
