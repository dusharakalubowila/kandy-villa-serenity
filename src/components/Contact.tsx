import { useState } from "react";
import { Phone, Mail, MapPin, MessageSquare } from "lucide-react";
import SectionReveal from "./SectionReveal";
import SectionHeader from "./SectionHeader";

const BOOKING_URL =
  "https://www.booking.com/hotel/lk/kandy-villa-kandy4.en-gb.html?aid=311984&label=kandy-villa-kandy4-z9QQ0JaSfAkLlOWqMcf00QS782339795906%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-3652625671%3Alp9069783%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YbSsBl3MCvHsD8UKUHIRFxY&sid=1638d1b74a2054a9b635e375e5846c18&dest_id=-2222251&dest_type=city&dist=0&group_adults=1&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=1&req_children=0&room1=A&sb_price_type=total&sr_order=popularity&srepoch=1774718625&srpvid=4c457a4ddbbd0b6d&type=total&ucfs=1&";

const today = new Date().toISOString().split("T")[0];

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    checkin: "",
    checkout: "",
    guests: "2",
    message: "",
  });

  const set = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parts = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.checkin && `Check-in: ${form.checkin}`,
      form.checkout && `Check-out: ${form.checkout}`,
      `Guests: ${form.guests}`,
      form.message && `Message: ${form.message}`,
    ].filter(Boolean);
    window.open(
      `https://wa.me/94740410957?text=${encodeURIComponent(parts.join("\n"))}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section id="contact" className="section-padding bg-secondary/40">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Reservations"
          title="Ready to Book?"
          subtitle="Send a quick enquiry or reserve directly on Booking.com — we reply within hours."
        />

        <div className="mt-20 grid lg:grid-cols-12 gap-12 lg:gap-20">
          <SectionReveal className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-7">
              {/* Name & Email row */}
              <div className="grid sm:grid-cols-2 gap-7">
                <div>
                  <label className="eyebrow block">Full Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={set("name")}
                    placeholder="Your name"
                    className="field-line mt-2"
                    required
                  />
                </div>
                <div>
                  <label className="eyebrow block">Email Address</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={set("email")}
                    placeholder="your@email.com"
                    className="field-line mt-2"
                    required
                  />
                </div>
              </div>

              {/* Dates row */}
              <div className="grid sm:grid-cols-3 gap-7">
                <div>
                  <label className="eyebrow block">Check-in</label>
                  <input
                    type="date"
                    value={form.checkin}
                    min={today}
                    onChange={set("checkin")}
                    className="field-line mt-2"
                  />
                </div>
                <div>
                  <label className="eyebrow block">Check-out</label>
                  <input
                    type="date"
                    value={form.checkout}
                    min={form.checkin || today}
                    onChange={set("checkout")}
                    className="field-line mt-2"
                  />
                </div>
                <div>
                  <label className="eyebrow block">Guests</label>
                  <select
                    value={form.guests}
                    onChange={set("guests")}
                    className="field-line mt-2 cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Adult" : "Adults"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="eyebrow block">Message</label>
                <textarea
                  value={form.message}
                  onChange={set("message")}
                  rows={3}
                  placeholder="Special requests, room preferences…"
                  className="field-line mt-2 resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex-1 justify-center"
                >
                  Book on Booking.com
                </a>
                <button
                  type="submit"
                  className="btn-outline flex-1 justify-center text-primary border-primary/40 hover:bg-primary/5 gap-2"
                >
                  <MessageSquare size={15} />
                  WhatsApp Enquiry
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
                <p className="mt-3 font-body text-sm text-muted-foreground leading-relaxed">
                  Reach us by phone, WhatsApp, or email. We typically reply within 2 hours.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-sm bg-accent/10 shrink-0">
                    <Phone size={15} className="text-accent" strokeWidth={1.7} />
                  </div>
                  <div className="space-y-1">
                    <p className="eyebrow">Phone & WhatsApp</p>
                    <a href="tel:+94740410957" className="block font-body text-sm text-foreground/80 hover:text-accent transition-colors">
                      +94 74 041 0957
                    </a>
                    <a href="tel:+94812226118" className="block font-body text-sm text-foreground/80 hover:text-accent transition-colors">
                      +94 81 222 6118
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-sm bg-accent/10 shrink-0">
                    <Mail size={15} className="text-accent" strokeWidth={1.7} />
                  </div>
                  <div className="space-y-1">
                    <p className="eyebrow">Email</p>
                    <a href="mailto:kandyvillainfo@gmail.com" className="font-body text-sm text-foreground/80 hover:text-accent transition-colors">
                      kandyvillainfo@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-sm bg-accent/10 shrink-0">
                    <MapPin size={15} className="text-accent" strokeWidth={1.7} />
                  </div>
                  <div className="space-y-1">
                    <p className="eyebrow">Address</p>
                    <p className="font-body text-sm text-foreground/80 leading-relaxed">
                      343 George E. de Silva Mawatha,<br />
                      CP 20000, Kandy, Sri Lanka
                    </p>
                  </div>
                </div>
              </div>

              {/* Trust badges */}
              <div className="pt-4 border-t border-border/60">
                <p className="eyebrow mb-4">Book with Confidence</p>
                <div className="space-y-2.5">
                  {[
                    "Best rate guaranteed — book direct",
                    "Free cancellation on most rooms",
                    "Reply within 2 hours",
                  ].map((t) => (
                    <div key={t} className="flex items-center gap-3 font-body text-sm text-foreground/75">
                      <span className="w-1 h-1 rotate-45 bg-accent shrink-0" />
                      {t}
                    </div>
                  ))}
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
