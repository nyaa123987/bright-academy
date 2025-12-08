"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Button from "./components/buttons";
import Footer from "./components/footer";

export default function AboutPage() {
  return (
    <>
        <main id="navbar" className="navbar sticky top-0 z-50 w-full py-4 px-10 bg-[#000324] flex justify-between items-center text-[20px] text-[#E8F0F3]">
            <h1>Bright Academy</h1>
            <ul className="hidden md:flex items-center gap-8 pl-80">
                <li className="hover:underline">
                    <Link href="/">Home</Link>
                </li>
                <li className="active hover:underline">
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
        <main className="w-full bg-[#E8F0F3] text-[#000324]">
      
        <section className="relative h-[90vh] overflow-hidden flex items-center justify-center">
            <motion.div
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0"
            style={{ backgroundImage: "url('/images/hero--.png')", backgroundSize: "cover", backgroundRepeat: "no-repeat", backgroundPosition: "center" }}
            />

            <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative z-10 text-5xl md:text-7xl font-extrabold text-center">
                About Our School
            </motion.h1>
        </section>

        <section className="py-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <motion.img
            src="/images/story.png"
            className="rounded-2xl shadow-xl w-full h-[90vh]"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            />

            <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            >
            <h2 className="text-4xl font-bold mb-6">Our Story</h2>
            <p className="leading-relaxed text-lg">
                For over two decades, Bright Academy has been committed to providing an
                inspiring learning environment that nurtures academic excellence, creativity,
                discipline, and leadership. Our school empowers students to become confident,
                responsible citizens equipped with the skills needed for a rapidly changing world.
            </p>
            <p className="leading-relaxed mt-4 text-lg">
                Our vision is to build a community where students feel safe, valued, and prepared
                for success in every area of life.
            </p>
            </motion.div>
        </section>

        <section className="relative h-[50vh] my-20 overflow-hidden">
            <motion.div
            initial={{ y: -80 }}
            whileInView={{ y: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
            style={{ backgroundImage: "url('/images/ecd.png')", backgroundSize: "cover", backgroundPosition: "center" }}
            />
            <div className="absolute inset-0 bg-[#000324]" />
            <div className="absolute inset-0 flex justify-center items-center">
            <h2 className="text-[#E8F0F3] text-4xl md:text-5xl font-bold drop-shadow-lg text-center">
                A Place to Grow & Thrive
            </h2>
            </div>
        </section>

        <section className="py-20 px-6 max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-16">Our Core Values</h2>
            <div className="grid md:grid-cols-3 gap-10">
            {[
                { title: "Excellence", desc: "We believe in high academic standards and continuous improvement." },
                { title: "Discipline", desc: "We maintain a culture of respect, responsibility, and integrity." },
                { title: "Creativity", desc: "We encourage innovative thinking and problem‑solving." },
            ].map((v, i) => (
                <div className="p-8 rounded-2xl shadow-xl">
                <h3 className="text-2xl font-semibold mb-4">{v.title}</h3>
                <p className="leading-relaxed">{v.desc}</p>
                </div>
            ))}
            </div>
        </section>

        <section className="py-20 px-6 max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-16">Our Leadership</h2>
            <div className="grid md:grid-cols-3 gap-12">
            {["/images/teacher4.png", "/images/teacher5.png", "/images/teacher6.png"].map((src, i) => (
                <div key={i} className="p-8 rounded-2xl text-center shadow-xl">
                <img src={src} className="w-60 h-60 rounded-full mx-auto object-fill" />
                <h3 className="text-2xl font-semibold mt-4">Staff Member {i + 1}</h3>
                <p>School Leader</p>
                </div>
            ))}
            </div>
        </section>

        <section className="py-24 text-center">
            <h2 className="text-4xl font-bold">Join Bright Academy</h2>
            <p className="mt-4 text-lg max-w-2xl mx-auto">
            Be part of a community that values excellence, growth and discipline.
            </p>
            <Button className="mx-auto">
                <Link href="/admissions#form">
                    Apply Now
                </Link>
            </Button>
        </section>
        </main>
        <Footer />
    </>
  );
}
