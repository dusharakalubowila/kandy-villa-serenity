import SectionReveal from "./SectionReveal";
import SectionHeader from "./SectionHeader";
import deluxeImg from "@/assets/room-deluxe.jpg";
import superiorImg from "@/assets/room-superior.jpg";
import familyImg from "@/assets/room-family.jpg";
import honeymoonImg from "@/assets/room-honeymoon.jpg";
import presidentialImg from "@/assets/room-presidential.jpg";

const BOOKING_URL =
  "https://www.booking.com/hotel/lk/kandy-villa-kandy4.en-gb.html?aid=311984&label=kandy-villa-kandy4-z9QQ0JaSfAkLlOWqMcf00QS782339795906%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-3652625671%3Alp9069783%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YbSsBl3MCvHsD8UKUHIRFxY&sid=1638d1b74a2054a9b635e375e5846c18&dest_id=-2222251&dest_type=city&dist=0&group_adults=1&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=1&req_children=0&room1=A&sb_price_type=total&sr_order=popularity&srepoch=1774718625&srpvid=4c457a4ddbbd0b6d&type=total&ucfs=1&";

const rooms = [
  {
    name: "Deluxe Garden Room",
    image: deluxeImg,
    original: "15,000",
    price: "12,000",
    features: ["Queen Size Bed", "Private Balcony", "Garden View", "AC", "Free WiFi"],
  },
  {
    name: "Superior View Room",
    image: superiorImg,
    original: "15,000",
    price: "12,000",
    features: ["Queen Size Bed", "Sitting Area", "Free Parking", "Premium Amenities", "Breakfast Included"],
  },
  {
    name: "Family Suite",
    image: familyImg,
    original: "15,000",
    price: "12,000",
    features: ["Queen Size Bed", "Living Area", "Mountain Views", "Smart TV", "Butler Service"],
  },
  {
    name: "Honeymoon Suite",
    image: honeymoonImg,
    original: "20,000",
    price: "15,000",
    features: ["Queen Size Bed", "Private Terrace", "Garden", "Romantic Ambiance", "Concierge"],
  },
  {
    name: "Presidential Villa",
    image: presidentialImg,
    original: "20,000",
    price: "15,000",
    features: ["Queen Size Bed", "Kitchenette", "Panoramic Views", "Fitness Center", "Terrace"],
  },
];

const Rooms = () => (
  <section id="rooms" className="section-padding bg-secondary/40">
    <div className="max-w-7xl mx-auto">
      <SectionHeader
        eyebrow="Accommodations"
        title="Rooms & Suites"
        subtitle="Five rooms, each with its own character. Limited availability — direct guests save 20%."
      />

      <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {rooms.map((room) => (
          <SectionReveal key={room.name}>
            <article className="card-frame group h-full flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <span className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm text-accent text-[0.65rem] font-semibold tracking-[0.18em] uppercase px-3 py-1.5 rounded-sm">
                  Save 20%
                </span>
              </div>
              <div className="p-7 flex flex-col flex-1">
                <h3 className="font-heading text-2xl font-medium text-primary leading-tight">
                  {room.name}
                </h3>

                <div className="mt-4 pb-5 border-b border-border/60 flex items-baseline gap-3">
                  <span className="font-body text-[0.7rem] uppercase tracking-[0.22em] text-muted-foreground">
                    From
                  </span>
                  <span className="font-body text-xs text-muted-foreground line-through tabular-nums">
                    LKR {room.original}
                  </span>
                  <span className="font-heading text-2xl font-medium text-foreground tabular-nums">
                    LKR {room.price}
                  </span>
                  <span className="text-xs text-muted-foreground">/ night</span>
                </div>

                <ul className="mt-5 space-y-2 flex-1">
                  {room.features.map((f) => (
                    <li
                      key={f}
                      className="font-body text-[0.9rem] text-foreground/75 flex items-center gap-3"
                    >
                      <span className="w-1 h-1 rotate-45 bg-accent shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center justify-center border-b border-accent text-accent font-body text-[0.78rem] font-semibold uppercase tracking-[0.22em] py-2 hover:text-foreground hover:border-foreground transition-colors"
                >
                  Reserve This Room
                </a>
              </div>
            </article>
          </SectionReveal>
        ))}
      </div>

      <p className="text-center mt-14 font-body text-xs uppercase tracking-[0.22em] text-muted-foreground">
        All prices in LKR · Direct booking discount applied
      </p>
    </div>
  </section>
);

export default Rooms;
