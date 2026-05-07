import { useState, useEffect } from "react";
import { X } from "lucide-react";

const ExitIntentPopup = () => {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (e.clientY < 10 && !sessionStorage.getItem("exit_shown")) {
        setShow(true);
        sessionStorage.setItem("exit_shown", "1");
      }
    };
    document.addEventListener("mouseleave", handler);
    return () => document.removeEventListener("mouseleave", handler);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/70 backdrop-blur-sm px-4 animate-in fade-in duration-300">
      <div className="bg-card border border-border/60 rounded-md p-10 max-w-md w-full relative card-shadow-hover">
        <button
          onClick={() => setShow(false)}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        <p className="eyebrow text-center">Exclusive Offer</p>
        <div className="ornament justify-center"><span className="ornament-dot" /></div>

        <h3 className="font-heading text-3xl font-medium text-primary text-center leading-tight">
          Wait — Save 20%
        </h3>
        <p className="mt-4 font-body text-sm text-muted-foreground text-center leading-relaxed">
          Leave your email and we'll send a personal deal for your Kandy Villa stay.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            window.open(
              `https://wa.me/94740410957?text=Special%20deal%20request%20from%20${email}`,
              "_blank"
            );
            setShow(false);
          }}
          className="mt-8 space-y-4"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
            className="field-line"
          />
          <button type="submit" className="btn-primary w-full">
            Get My Deal
          </button>
        </form>
      </div>
    </div>
  );
};

export default ExitIntentPopup;
