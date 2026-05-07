import { useState } from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import SectionReveal from "./SectionReveal";
import SectionHeader from "./SectionHeader";

const BOOKING_URL =
  "https://www.booking.com/hotel/lk/kandy-villa-kandy4.en-gb.html?aid=311984&label=kandy-villa-kandy4-z9QQ0JaSfAkLlOWqMcf00QS782339795906%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-3652625671%3Alp9069783%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YbSsBl3MCvHsD8UKUHIRFxY&sid=1638d1b74a2054a9b635e375e5846c18&dest_id=-2222251&dest_type=city&dist=0&group_adults=1&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=1&req_children=0&room1=A&sb_price_type=total&sr_order=popularity&srepoch=1774718625&srpvid=4c457a4ddbbd0b6d&type=total&ucfs=1&";

const fields = [
  { key: "name", label: "Full Name", type: "text" },
  { key: "email", label: "Email Address", type: "email" },
  { key: "dates", label: "Check-in / Check-out", type: "text" },
] as const;

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", dates: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Name: ${form.name}%0AEmail: ${form.email}%0ADates: ${form.dates}%0AMessage: ${form.message}`;
    window.open(`https://wa.me/94740410957?text=${msg}`, "_blank");
  };

  return (
    <section id="contact" className="section-padding bg-secondary/40">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Reservations"
          title="Ready to Book?"
          subtitle="Send a quick enquiry, or reserve directly on Booking.com — we reply within hours."
        />

        <div className="mt-20 grid lg:grid-cols-12 gap-12 lg:gap-20">
          <SectionReveal className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-7">
              {fields.map((field) => (
                <div key={field.key}>
                  <label className="eyebrow block">{field.label}</label>
                  <input
                    type={field.type}
                    value={form[field.key]}
                    onChange={(e) => setForm((f) => ({ ...f, [field.key]: e.target.value }))}
                    className="field-line mt-2"
                  />
                </div>
              ))}

              <div>
                <label className="eyebrow block">Message</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  rows={3}
                  className="field-line mt-2 resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex-1"
                >
                  Book on Booking.com
                </a>
                <button
                  type="submit"
                  className="btn-outline flex-1 text-primary border-primary/40 hover:bg-primary/5"
                >
                  WhatsApp Now
                </button>
              </div>
            </form>
          </SectionReveal>

          <SectionReveal className="lg:col-span-5">
            <div className="lg:pl-10 lg:border-l lg:border-border/60 space-y-8">
              <div>
                <p className="eyebrow">Get in Touch</p>
                <h3 className="mt-3 font-heading text-2xl font-medium text-primary">
                  We're here to help plan your stay.
                </h3>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Phone size={18} className="text-accent shrink-0 mt-1" strokeWidth={1.6} />
                  <div className="space-y-1">
                    <p className="eyebrow">Phone</p>
                    <a
                      href="tel:+94740410957"
                      className="block font-body text-sm text-foreground/80 hover:text-accent transition-colors"
                    >
                      +94 74 041 0957 (WhatsApp)
                    </a>
                    <a
                      href="tel:+94812226118"
                      className="block font-body text-sm text-foreground/80 hover:text-accent transition-colors"
                    >
                      +94 81 222 6118
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail size={18} className="text-accent shrink-0 mt-1" strokeWidth={1.6} />
                  <div className="space-y-1">
                    <p className="eyebrow">Email</p>
                    <a
                      href="mailto:kandyvillainfo@gmail.com"
                      className="font-body text-sm text-foreground/80 hover:text-accent transition-colors"
                    >
                      kandyvillainfo@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin size={18} className="text-accent shrink-0 mt-1" strokeWidth={1.6} />
                  <div className="space-y-1">
                    <p className="eyebrow">Address</p>
                    <p className="font-body text-sm text-foreground/80 leading-relaxed">
                      343 George E. de Silva Mawatha,<br />
                      CP 20000, Kandy, Sri Lanka
                    </p>
                  </div>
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
