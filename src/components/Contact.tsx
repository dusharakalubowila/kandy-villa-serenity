import { useState } from "react";
import { Phone, Mail, MessageCircle } from "lucide-react";
import SectionReveal from "./SectionReveal";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", dates: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Name: ${form.name}%0AEmail: ${form.email}%0ADates: ${form.dates}%0AMessage: ${form.message}`;
    window.open(`https://wa.me/94740410957?text=${msg}`, "_blank");
  };

  return (
    <section id="contact" className="section-padding bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <SectionReveal>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary text-center text-balance">
            Ready to Book?
          </h2>
        </SectionReveal>

        <div className="mt-14 grid lg:grid-cols-2 gap-12">
          <SectionReveal>
            <form onSubmit={handleSubmit} className="space-y-4">
              {(["name", "email", "dates", "message"] as const).map((field) => (
                <div key={field}>
                  <label className="font-body text-sm font-medium text-foreground capitalize">{field === "dates" ? "Check-in / Check-out" : field}</label>
                  {field === "message" ? (
                    <textarea
                      value={form[field]}
                      onChange={(e) => setForm((f) => ({ ...f, [field]: e.target.value }))}
                      rows={4}
                      className="mt-1 w-full bg-card border border-input rounded-md px-4 py-2.5 font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  ) : (
                    <input
                      type={field === "email" ? "email" : "text"}
                      value={form[field]}
                      onChange={(e) => setForm((f) => ({ ...f, [field]: e.target.value }))}
                      className="mt-1 w-full bg-card border border-input rounded-md px-4 py-2.5 font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  )}
                </div>
              ))}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href="https://www.booking.com/hotel/lk/kandy-villa-kandy4.en-gb.html?aid=311984&label=kandy-villa-kandy4-z9QQ0JaSfAkLlOWqMcf00QS782339795906%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-3652625671%3Alp9069783%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YbSsBl3MCvHsD8UKUHIRFxY&sid=1638d1b74a2054a9b635e375e5846c18&dest_id=-2222251&dest_type=city&dist=0&group_adults=1&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=1&req_children=0&room1=A&sb_price_type=total&sr_order=popularity&srepoch=1774718625&srpvid=4c457a4ddbbd0b6d&type=total&ucfs=1&"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center bg-accent text-accent-foreground py-3 rounded-md font-body font-bold gold-glow hover:brightness-110 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                >
                  Book on Booking.com
                </a>
                <button
                  type="submit"
                  className="flex-1 bg-primary text-primary-foreground py-3 rounded-md font-body font-bold hover:brightness-110 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                >
                  WhatsApp Now
                </button>
              </div>
            </form>
          </SectionReveal>

          <SectionReveal>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Phone size={20} className="text-accent shrink-0 mt-1" />
                <div>
                  <p className="font-body font-bold text-foreground">Phone</p>
                  <a href="tel:+94740410957" className="font-body text-sm text-foreground/75 hover:text-accent transition-colors">+94 74 041 0957 (WhatsApp)</a>
                  <br />
                  <a href="tel:+94812226118" className="font-body text-sm text-foreground/75 hover:text-accent transition-colors">+94 81 222 6118</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail size={20} className="text-accent shrink-0 mt-1" />
                <div>
                  <p className="font-body font-bold text-foreground">Email</p>
                  <a href="mailto:kandyvillainfo@gmail.com" className="font-body text-sm text-foreground/75 hover:text-accent transition-colors">kandyvillainfo@gmail.com</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MessageCircle size={20} className="text-accent shrink-0 mt-1" />
                <div>
                  <p className="font-body font-bold text-foreground">Address</p>
                  <p className="font-body text-sm text-foreground/75">343 George E. de Silva Mawatha, CP 20000, Kandy, Sri Lanka</p>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
