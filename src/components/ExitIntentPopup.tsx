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
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[rgba(26,36,25,0.6)] backdrop-blur-sm px-4">
      <div className="bg-card rounded-lg p-8 max-w-md w-full card-shadow relative">
        <button onClick={() => setShow(false)} className="absolute top-3 right-3 text-muted-foreground hover:text-foreground" aria-label="Close">
          <X size={20} />
        </button>
        <h3 className="font-heading text-2xl font-bold text-primary text-center">
          Wait! Get 20% Off
        </h3>
        <p className="mt-3 font-body text-sm text-muted-foreground text-center">
          Enter your email for an exclusive special deal on your Kandy Villa stay.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            window.open(`https://wa.me/94740410957?text=Special%20deal%20request%20from%20${email}`, "_blank");
            setShow(false);
          }}
          className="mt-6 flex gap-2"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
            className="flex-1 bg-background border border-input rounded-md px-4 py-2.5 font-body text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button
            type="submit"
            className="bg-accent text-accent-foreground px-5 py-2.5 rounded-md font-body font-bold text-sm gold-glow hover:brightness-110 transition-all"
          >
            Get Deal
          </button>
        </form>
      </div>
    </div>
  );
};

export default ExitIntentPopup;
