import { useState, useEffect } from "react";
import { X, Tag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const BOOKING_URL =
  "https://www.booking.com/hotel/lk/kandy-villa-kandy4.en-gb.html?aid=311984&label=kandy-villa-kandy4-z9QQ0JaSfAkLlOWqMcf00QS782339795906%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-3652625671%3Alp9069783%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YbSsBl3MCvHsD8UKUHIRFxY&sid=1638d1b74a2054a9b635e375e5846c18";

const SHOWN_KEY = "exit_shown";

const ExitIntentPopup = () => {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (sessionStorage.getItem(SHOWN_KEY)) return;

    // Desktop: mouse leaves viewport top
    const onLeave = (e: MouseEvent) => {
      if (e.clientY < 10) markShown();
    };

    // Mobile/all: 45s time-based fallback
    const timer = setTimeout(() => markShown(), 45000);

    const cleanup = () => {
      document.removeEventListener("mouseleave", onLeave);
      clearTimeout(timer);
    };

    // Show only once per session, then stop listening
    function markShown() {
      cleanup();
      if (sessionStorage.getItem(SHOWN_KEY)) return;
      sessionStorage.setItem(SHOWN_KEY, "1");
      setShow(true);
    }

    document.addEventListener("mouseleave", onLeave);
    return cleanup;
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(
      `https://wa.me/94740410957?text=${encodeURIComponent(`Special deal request from: ${email}`)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/70 backdrop-blur-sm px-4"
          onClick={() => setShow(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 0.61, 0.36, 1] }}
            className="bg-card border border-border/60 rounded-md p-10 max-w-md w-full relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShow(false)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors p-1"
              aria-label="Close"
            >
              <X size={17} />
            </button>

            <div className="flex items-center justify-center w-10 h-10 rounded-sm bg-accent/15 mx-auto mb-5">
              <Tag size={18} className="text-accent" strokeWidth={1.7} />
            </div>

            <p className="eyebrow text-center">Exclusive Offer</p>
            <div className="ornament justify-center"><span className="ornament-dot" /></div>

            <h3 className="font-heading text-3xl font-medium text-primary text-center leading-tight">
              Save 20% on Your Stay
            </h3>
            <p className="mt-4 font-body text-sm text-muted-foreground text-center leading-relaxed">
              Book direct and receive our best rate — guaranteed. Leave your email and we'll send a personal offer for your Kandy Villa stay.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div>
                <label className="eyebrow block mb-2">Your Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="field-line"
                />
              </div>
              <button type="submit" className="btn-primary w-full justify-center">
                Claim My 20% Discount
              </button>
            </form>

            <div className="mt-5 text-center">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShow(false)}
                className="font-body text-xs text-muted-foreground hover:text-accent transition-colors underline underline-offset-2"
              >
                Or book directly on Booking.com →
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ExitIntentPopup;
