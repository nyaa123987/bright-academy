"use client";
import { motion } from "framer-motion";
import Footer from "./components/footer";
import Link from "next/link";
import Button from "./components/buttons";

export default function AcademicsPage() {
  const programs = [
    {
      title: "Early Childhood Development",
      desc: "Fostering foundational skills in young learners through play-based learning.",
      image: "/images/ecd.png"
    },
    {
      title: "Primary School",
      desc: "Comprehensive curriculum encouraging creativity, literacy, and numeracy.",
      image: "/images/gallery1.png"
    },
    {
      title: "High School",
      desc: "Advanced academic programs preparing students for tertiary education and careers.",
      image: "/images/high1.png"
    }
  ];

  const subjects = [
    "Mathematics",
    "English",
    "Science",
    "ICT",
    "Art",
    "Physical Education",
    "History",
    "Geography",
    "French",
    "Accounting",
    "Physics",
    "Chemistry",
    "Biology",
    "Business Studies",
    "Economics",
    "Pure Mathematics",
  ];

  return (
    <>
        <main id="navbar" className="navbar sticky top-0 z-50 w-full py-4 px-10 bg-[#000324] flex justify-between items-center text-[20px] text-[#E8F0F3]">
          <h1>Bright Academy</h1>
          <ul className="hidden md:flex items-center gap-8 pl-80">
              <li className="hover:underline">
                  <Link href="/">Home</Link>
              </li>
              <li className="hover:underline">
                  <Link href="/about">About</Link>
              </li>
              <li className="active hover:underline">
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
                Academic Programs
            </motion.h1>
        </section>

        <section className="py-20 px-6 max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12">Our Learning Levels</h2>
            <div className="grid md:grid-cols-3 gap-10">
            {programs.map((p, i) => (
                <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="rounded-2xl shadow-xl overflow-hidden"
                >
                <img src={p.image} alt={p.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                    <h3 className="text-2xl font-semibold mb-2">{p.title}</h3>
                    <p>{p.desc}</p>
                </div>
                </motion.div>
            ))}
            </div>
        </section>

        <section className="py-20 px-6 max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12">Subjects We Offer</h2>
            <div className="grid md:grid-cols-4 gap-6">
            {subjects.map((s, i) => (
                <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 + i * 0.1 }}
                className=" p-6 rounded-xl text-center shadow-xl"
                >
                {s}
                </motion.div>
            ))}
            </div>
        </section>

        <section className="py-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            >
            <img src="/images/class.png" className="rounded-2xl shadow-xl w-full" alt="Classroom" />
            </motion.div>

            <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            >
            <h2 className="text-4xl font-bold mb-6">Our Teaching Philosophy</h2>
            <p className="leading-relaxed text-lg">
                At Bright Academy, we follow a student-centered approach, emphasizing
                critical thinking, creativity, and holistic development. Our teachers
                ensure that students not only excel academically but also grow socially
                and emotionally.
            </p>
            <p className="leading-relaxed mt-4 text-lg">
                We integrate technology, collaborative projects, and experiential learning
                into every classroom to prepare students for the modern world.
            </p>
            </motion.div>
        </section>

        <section className="py-24 text-center">
            <h2 className="text-4xl font-bold">Join Our Academic Community</h2>
            <p className="mt-4 text-lg max-w-2xl mx-auto">
            Give your child access to a world-class education at Bright Academy.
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
