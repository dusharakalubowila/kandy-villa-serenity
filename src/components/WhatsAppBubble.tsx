import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WhatsAppBubble = () => {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="fixed bottom-6 right-4 sm:right-6 z-50 flex items-center gap-3">
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, x: 10, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="bg-foreground text-background font-body text-xs font-medium px-3 py-2 rounded-sm shadow-lg whitespace-nowrap"
          >
            Chat with us on WhatsApp
          </motion.div>
        )}
      </AnimatePresence>

      <a
        href="https://wa.me/94740410957"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative bg-[#25D366] p-4 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-transform duration-200"
      >
        <MessageCircle size={24} className="text-white" />
        <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-pulse-ring pointer-events-none" />
      </a>
    </div>
  );
};

export default WhatsAppBubble;
