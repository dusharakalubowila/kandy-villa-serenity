import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Rooms from "@/components/Rooms";
import Gallery from "@/components/Gallery";
import Dining from "@/components/Dining";
import Experiences from "@/components/Experiences";
import Location from "@/components/Location";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppBubble from "@/components/WhatsAppBubble";
import ExitIntentPopup from "@/components/ExitIntentPopup";

const Index = () => (
  <>
    <Navbar />
    <Hero />
    <About />
    <Rooms />
    <Gallery />
    <Dining />
    <Experiences />
    <Location />
    <Testimonials />
    <Contact />
    <Footer />
    <WhatsAppBubble />
    <ExitIntentPopup />
  </>
);

export default Index;
