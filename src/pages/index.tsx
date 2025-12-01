import Navbar from "./components/navbar";
import Hero from "./components/hero";
import About from "./components/about";
import Programs from "./components/programs";
import Stats from "./components/stats";
import Teachers from "./components/teachers";
import News from "./components/news";
import Testimonials from "./components/testimonials";
import Gallery from "./components/gallery";
import CTA from "./components/cta";
import Footer from "./components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Programs />
      <Stats />
      <Teachers />
      <News />
      <Testimonials />
      <Gallery />
      <CTA />
      <Footer />
    </>
  );
}
