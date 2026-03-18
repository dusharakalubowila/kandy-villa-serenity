import { MessageCircle } from "lucide-react";

const WhatsAppBubble = () => (
  <a
    href="https://wa.me/94740410957"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 bg-[#25D366] p-4 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-transform duration-200"
    aria-label="Chat on WhatsApp"
  >
    <MessageCircle size={24} className="text-[#FDFDFB]" />
    {/* Pulse ring */}
    <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-pulse-ring" />
  </a>
);

export default WhatsAppBubble;
