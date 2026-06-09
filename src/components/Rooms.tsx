import SectionReveal from "./SectionReveal";
import SectionHeader from "./SectionHeader";
import deluxeImg from "@/assets/room-deluxe.jpg";
import superiorImg from "@/assets/room-superior.jpg";
import familyImg from "@/assets/new-family-room-1.jpg";
import honeymoonImg from "@/assets/room-honeymoon.jpg";
import presidentialImg from "@/assets/new-garden-exterior.jpg";

const BOOKING_URL =
  "https://www.booking.com/hotel/lk/kandy-villa-kandy4.en-gb.html?aid=311984&label=kandy-villa-kandy4-z9QQ0JaSfAkLlOWqMcf00QS782339795906%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-3652625671%3Alp9069783%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YbSsBl3MCvHsD8UKUHIRFxY&sid=1638d1b74a2054a9b635e375e5846c18&dest_id=-2222251&dest_type=city&dist=0&group_adults=1&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=1&req_children=0&room1=A&sb_price_type=total&sr_order=popularity&srepoch=1774718625&srpvid=4c457a4ddbbd0b6d&type=total&ucfs=1&";

type Room = {
  name: string;
  image: string;
  price: string;
  priceNote?: string;
  badge?: string;
  featured?: boolean;
  description?: string;
  features: string[];
};

const rooms: Room[] = [
  {
    name: "Presidential Villa",
    image: presidentialImg,
    price: "60,000",
    priceNote: "/ day · Entire villa",
    badge: "Exclusive Hire",
    featured: true,
    description: "Reserve the entire Kandy Villa — every room, every space, exclusively yours. Perfect for families, groups, and special celebrations.",
    features: [
      "All Rooms Included",
      "2 Private TV Lounges",
      "Fully Equipped Gym",
      "Full Kitchen Access",
      "Private Garden & Grounds",
      "Dedicated Parking",
      "Butler & Housekeeping",
      "All Facilities Included",
    ],
  },
  {
    name: "Honeymoon Suite",
    image: honeymoonImg,
    price: "12,000",
    priceNote: "/ night",
    badge: "Romance",
    features: ["Queen Size Bed", "Private Garden View", "Romantic Ambiance", "Outdoor Bath", "Balcony", "Concierge"],
  },
  {
    name: "Deluxe Garden Room",
    image: deluxeImg,
    price: "12,000",
    priceNote: "/ night",
    features: ["Queen Size Bed", "Private Balcony", "Garden View", "AC", "Free WiFi", "En-suite Bathroom"],
  },
  {
    name: "Superior View Room",
    image: superiorImg,
    price: "12,000",
    priceNote: "/ night",
    features: ["Queen Size Bed", "Sitting Area", "Free Parking", "Premium Amenities", "Breakfast Included"],
  },
  {
    name: "Family Suite",
    image: familyImg,
    price: "15,000",
    priceNote: "/ night",
    features: [
      "1 Queen Size Bed",
      "1 Single Bed",
      "Large Spacious Room",
      "Private Bath Tub",
      "Private Balcony",
      "All Facilities Included",
    ],
  },
];

const WHATSAPP = "https://wa.me/94740410957";

const RoomCard = ({ room }: { room: Room }) => {
  if (room.featured) {
    return (
      <article className="card-frame group h-full flex flex-col sm:flex-row overflow-hidden border-accent/30">
        <div className="relative sm:w-[45%] aspect-[4/3] sm:aspect-auto overflow-hidden shrink-0">
          <img
            src={room.image}
            alt={room.name}
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/50 via-transparent to-transparent" />
          <span className="absolute top-4 left-4 bg-accent text-accent-foreground text-[0.6rem] font-bold tracking-[0.2em] uppercase px-3 py-1.5 rounded-sm">
            {room.badge}
          </span>
          <div className="absolute bottom-4 left-4 right-4">
            <p className="font-body text-[0.65rem] uppercase tracking-[0.2em] text-background/70">Starting from</p>
            <p className="font-heading text-3xl font-medium text-background leading-tight">
              LKR {room.price}
            </p>
            <p className="font-body text-[0.7rem] text-background/70">{room.priceNote}</p>
          </div>
        </div>
        <div className="p-8 lg:p-10 flex flex-col flex-1">
          <p className="eyebrow text-accent">Exclusive Villa Hire</p>
          <h3 className="mt-2 font-heading text-3xl font-medium text-primary leading-tight">
            {room.name}
          </h3>
          {room.description && (
            <p className="mt-4 font-body text-sm text-muted-foreground leading-relaxed">
              {room.description}
            </p>
          )}
          <div className="mt-6 pb-6 border-b border-border/60">
            <p className="eyebrow text-xs text-muted-foreground mb-4">Everything included:</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {room.features.map((f) => (
                <li key={f} className="font-body text-[0.88rem] text-foreground/75 flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rotate-45 bg-accent shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <a
              href={`${WHATSAPP}?text=${encodeURIComponent("Hi, I'd like to enquire about the Presidential Villa exclusive hire.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary self-start gap-2"
            >
              Enquire via WhatsApp
            </a>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline self-start text-primary border-primary/30 hover:bg-primary/5"
            >
              Book on Booking.com
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="card-frame group h-full flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={room.image}
          alt={room.name}
          className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out"
          loading="lazy"
        />
        {room.badge ? (
          <span className="absolute top-4 left-4 bg-accent/90 text-accent-foreground text-[0.6rem] font-bold tracking-[0.2em] uppercase px-3 py-1.5 rounded-sm">
            {room.badge}
          </span>
        ) : (
          <span className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm text-accent text-[0.65rem] font-semibold tracking-[0.18em] uppercase px-3 py-1.5 rounded-sm">
            Save 20%
          </span>
        )}
      </div>
      <div className="p-7 flex flex-col flex-1">
        <h3 className="font-heading text-2xl font-medium text-primary leading-tight">
          {room.name}
        </h3>

        <div className="mt-4 pb-5 border-b border-border/60 flex items-baseline gap-2 flex-wrap">
          <span className="font-heading text-2xl font-medium text-foreground tabular-nums">
            LKR {room.price}
          </span>
          <span className="text-xs text-muted-foreground">{room.priceNote}</span>
        </div>

        <ul className="mt-5 space-y-2.5 flex-1">
          {room.features.map((f) => (
            <li key={f} className="font-body text-[0.9rem] text-foreground/75 flex items-center gap-3">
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
  );
};

const Rooms = () => (
  <section id="rooms" className="section-padding bg-secondary/40">
    <div className="max-w-7xl mx-auto">
      <SectionHeader
        eyebrow="Accommodations"
        title="Rooms & Suites"
        subtitle="Five rooms, each with its own character. Book direct and save 20% — guaranteed best rate."
      />

      <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {rooms.map((room) => (
          <SectionReveal
            key={room.name}
            className={room.featured ? "sm:col-span-2" : ""}
          >
            <RoomCard room={room} />
          </SectionReveal>
        ))}
      </div>

      <SectionReveal className="mt-14 text-center">
        <p className="font-body text-xs uppercase tracking-[0.22em] text-muted-foreground">
          All prices in LKR · Direct booking discount applied · Free cancellation available
        </p>
      </SectionReveal>
    </div>
  </section>
);

export default Rooms;
