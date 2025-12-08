"use client";
import { motion } from "framer-motion";
import Footer from "./components/footer";
import Button from "./components/buttons";
import Link from "next/link";

export default function AdmissionsPage() {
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
                <li className="hover:underline">
                    <Link href="/academics">Academics</Link>
                </li>
                <li className="active hover:underline">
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
                Admissions
            </motion.h1>
        </section>

        <section className="py-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            >
            <h2 className="text-4xl font-bold mb-6">How to Apply</h2>
            <p className="leading-relaxed text-lg">
                We welcome students who are eager to learn and grow. To apply for admission
                at Bright Academy, follow the steps below. Our admissions team is here
                to guide you through the process and ensure a smooth experience.
            </p>

            <ul className="mt-6 space-y-4 list-disc list-inside">
                <li>Fill out the online application form below.</li>
                <li>Submit your child's birth certificate and previous school records.</li>
                <li>Schedule an interview or school tour with our admissions team.</li>
                <li>Receive admission confirmation and pay the school fees.</li>
            </ul>
            </motion.div>

            <div className="w-full h-[70vh] overflow-hidden">
                <motion.img
                src="/images/desk.png"
                alt="Admissions"
                className="rounded-2xl shadow-xl w-full h-full object-cover object-center"
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                />
            </div>
            
        </section>

        <section id="form" className="py-20 px-6 max-w-3xl mx-auto rounded-2xl shadow-lg">
            <h2 className="text-3xl font-bold mb-6 text-center">Application Form</h2>
            <form className="grid gap-6">
            <div className="flex flex-col">
                <label className="mb-2 font-semibold">Student Full Name</label>
                <input type="text" placeholder="Enter full name" className="p-3 rounded-lg border border-[gray] focus:outline-none focus:ring-1 focus:ring-[#000324]" />
            </div>

            <div className="flex flex-col">
                <label className="mb-2 font-semibold">Date of Birth</label>
                <input type="date" className="p-3 rounded-lg border border-[gray] focus:outline-none focus:ring-1 focus:ring-[#000324]" />
            </div>

            <div className="flex flex-col">
                <label className="mb-2 font-semibold">Grade Applying For</label>
                <select className="p-3 rounded-lg border border-[gray] focus:outline-none focus:ring-1 focus:ring-[#000324]">
                <option>Early Childhood Development (ECD)</option>
                <option>Grade 1</option>
                <option>Grade 2</option>
                <option>Grade 3</option>
                <option>Grade 4</option>
                <option>Grade 5</option>
                <option>Grade 6</option>
                <option>High School</option>
                </select>
            </div>

            <div className="flex flex-col">
                <label className="mb-2 font-semibold">Parent / Guardian Name</label>
                <input type="text" placeholder="Enter full name" className="p-3 rounded-lg border border-[gray] focus:outline-none focus:ring-1 focus:ring-[#000324]" />
            </div>

            <div className="flex flex-col">
                <label className="mb-2 font-semibold">Email Address</label>
                <input type="email" placeholder="Enter email" className="p-3 rounded-lg border border-[gray] focus:outline-none focus:ring-1 focus:ring-[#000324]" />
            </div>

            <div className="flex flex-col">
                <label className="mb-2 font-semibold">Phone Number</label>
                <input type="tel" placeholder="Enter phone number" className="p-3 rounded-lg border border-[gray] focus:outline-none focus:ring-1 focus:ring-[#000324]" />
            </div>

            <button type="submit" className="px-6 py-3 bg-[#000324] text-[#E8F0F3] rounded-xl font-semibold">
                Submit Application
            </button>
            </form>
        </section>

        <section className="py-20 px-6 max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            <div className="grid md:grid-cols-2 gap-8">
            {[
                { q: "What are the admission deadlines?", a: "Applications are accepted year-round, but priority is given to early submissions." },
                { q: "Is there a school tour?", a: "Yes! Schedule a visit through our admissions team." },
                { q: "Are there any scholarships?", a: "We offer merit-based and need-based scholarships." },
                { q: "What documents are required?", a: "Birth certificate, previous school records, and parent/guardian ID." },
            ].map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 + i*0.1 }} className="bg-[#E8F0F3] p-6 rounded-xl shadow-lg">
                <h3 className="font-semibold text-lg mb-2">{item.q}</h3>
                <p>{item.a}</p>
                </motion.div>
            ))}
            </div>
        </section>

        <section className="py-24 text-center">
            <h2 className="text-4xl font-bold">Start Your Application Today</h2>
            <p className="mt-4 text-lg max-w-2xl mx-auto">
            Join Bright Academy and give your child a bright future.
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
