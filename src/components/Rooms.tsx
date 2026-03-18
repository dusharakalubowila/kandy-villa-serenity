import SectionReveal from "./SectionReveal";
import deluxeImg from "@/assets/room-deluxe.jpg";
import superiorImg from "@/assets/room-superior.jpg";
import familyImg from "@/assets/room-family.jpg";
import honeymoonImg from "@/assets/room-honeymoon.jpg";
import presidentialImg from "@/assets/room-presidential.jpg";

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
  <section id="rooms" className="section-padding bg-secondary/30">
    <div className="max-w-7xl mx-auto">
      <SectionReveal>
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary text-center text-balance">
          Luxury Rooms at Unbeatable Prices
        </h2>
        <p className="text-center mt-3 text-accent font-body font-bold text-sm tracking-wide">
          Limited Availability – Save 20% When You Book Direct!
        </p>
      </SectionReveal>

      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map((room) => (
          <SectionReveal key={room.name}>
            <div className="bg-card rounded-lg overflow-hidden card-shadow hover:card-shadow-hover transition-shadow duration-300 group">
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute top-3 right-3 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full">
                  20% OFF
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-heading text-lg font-bold text-foreground">{room.name}</h3>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-body text-sm text-muted-foreground line-through tabular-nums">
                    RS {room.original}
                  </span>
                  <span className="font-body text-xl font-bold text-accent tabular-nums">
                    RS {room.price}
                  </span>
                  <span className="text-xs text-muted-foreground">/Day</span>
                </div>
                <ul className="mt-3 space-y-1">
                  {room.features.map((f) => (
                    <li key={f} className="font-body text-sm text-foreground/75 flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="https://www.booking.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block mt-5 text-center bg-accent text-accent-foreground py-2.5 rounded-md font-body font-bold text-sm gold-glow hover:brightness-110 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                >
                  Book Now
                </a>
              </div>
            </div>
          </SectionReveal>
        ))}
      </div>

      <p className="text-center mt-8 font-body text-sm text-muted-foreground">
        All prices in LKR. 20% Discounted Rates – Book Direct!
      </p>
    </div>
  </section>
);

export default Rooms;
