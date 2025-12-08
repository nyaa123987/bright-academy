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

import Link from "next/link";

export default function Home() {
  return (
    <>
      <main id="navbar" className="navbar sticky top-0 z-50 w-full py-4 px-10 bg-[#000324] flex justify-between items-center text-[20px] text-[#E8F0F3]">
        <h1>Bright Academy</h1>
        <ul className="hidden md:flex items-center gap-8 pl-80">
            <li className="active hover:underline">
                <Link href="/">Home</Link>
            </li>
            <li className="hover:underline">
                <Link href="/about">About</Link>
            </li>
            <li className="hover:underline">
                <Link href="/academics">Academics</Link>
            </li>
            <li className="hover:underline">
                <Link href="/admissions">Admissions</Link>
            </li>
            <li className="hover:underline">
                <Link href="/contact">Contact</Link>
            </li>
        </ul>
        <button className="hidden md:flex bg-[#E8F0F3] text-[#000324] px-[18px] py-[7px] rounded-md">
            <Link href="/login">Log In</Link>
        </button>
      </main>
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
