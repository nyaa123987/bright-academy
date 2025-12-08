"use client";
import { motion } from "framer-motion";
import Footer from "./components/footer";
import Link from "next/link";
import Button from "./components/buttons";

export default function ContactPage() {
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
                <li className="hover:underline">
                    <Link href="/admissions">Admissions</Link>
                </li>
                <li className="active hover:underline">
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
                Contact Us
            </motion.h1>
        </section>

        <section id="message" className="py-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            >
            <h2 className="text-4xl font-bold mb-6">Get In Touch</h2>
            <p className="leading-relaxed text-lg">
                We&apos;d love to hear from you! Whether you have questions about admissions, programs, or general inquiries, our team is here to assist you.
            </p>

            <div className="mt-8 space-y-4">
                <p><span className="font-semibold">Address:</span> 137 BA Road, Harare, Zimbabwe</p>
                <p><span className="font-semibold">Email:</span> bright@academy.com</p>
                <p><span className="font-semibold">Phone:</span> +263 44 805 1297</p>
            </div>
            </motion.div>

            <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="p-8 rounded-2xl shadow-lg"
            >
            <h3 className="text-2xl font-bold mb-6 text-center">Send Us a Message</h3>
            <form className="grid gap-6">
                <div className="flex flex-col">
                <label className="mb-2 font-semibold">Full Name</label>
                <input type="text" placeholder="Enter your name" className="p-3 rounded-lg border border-[gray] focus:outline-none focus:ring-1 focus:ring-[#000324]" />
                </div>

                <div className="flex flex-col">
                <label className="mb-2 font-semibold">Email</label>
                <input type="email" placeholder="Enter your email" className="p-3 rounded-lg border border-[gray] focus:outline-none focus:ring-1 focus:ring-[#000324]" />
                </div>

                <div className="flex flex-col">
                <label className="mb-2 font-semibold">Message</label>
                <textarea rows={5} placeholder="Your message" className="p-3 rounded-lg border border-[gray] focus:outline-none focus:ring-1 focus:ring-[#000324]"></textarea>
                </div>

                <button type="submit" className="px-6 py-3 bg-[#000324] text-[#E8F0F3] rounded-xl font-semibold">
                Send Message
                </button>
            </form>
            </motion.div>
        </section>

        <section className="h-96 w-full">
            <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d59506.78808811776!2d31.016!3d-17.829!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1930efb3d8b1f9e1%3A0x54a67d7f4b1a2f1d!2sHarare%2C%20Zimbabwe!5e0!3m2!1sen!2sus!4v1697467100000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            />
        </section>

        <section className="py-24 text-center">
            <h2 className="text-4xl font-bold">Have Questions?</h2>
            <p className="mt-4 text-lg max-w-2xl mx-auto">
            Reach out today and our team will get back to you as soon as possible.
            </p>
            <Button className="mx-auto">
                <Link href="/contact#message">
                    Contact Us
                </Link>
            </Button>
        </section>
        </main>
        <Footer />
    </>
  );
}
