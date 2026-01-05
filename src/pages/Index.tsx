import Header from "@/components/restaurant/Header";
import Hero from "@/components/restaurant/Hero";
import About from "@/components/restaurant/About";
import Menu from "@/components/restaurant/Menu";
import Gallery from "@/components/restaurant/Gallery";
import Reviews from "@/components/restaurant/Reviews";
import Reservation from "@/components/restaurant/Reservation";
import Footer from "@/components/restaurant/Footer";
import WhatsAppButton from "@/components/restaurant/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <Reviews />
        <Reservation />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
