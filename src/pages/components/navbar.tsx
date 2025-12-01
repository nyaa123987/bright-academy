"use client";

import Link from "next/link";

export default function Navbar() {
    return (
      <main className="sticky top-0 z-50 w-full py-4 px-10 bg-[#000324] flex justify-between items-center text-[20px] text-[#E8F0F3]">
        <h1>Academy</h1>
        <ul className="hidden md:flex items-center gap-8 pl-80">
            <li>
                <Link href="/">Home</Link>
            </li>
            <li>
                <Link href="/about">About</Link>
            </li>
            <li>
                <Link href="/academics">Academics</Link>
            </li>
            <li>
                <Link href="/admissions">Admissions</Link>
            </li>
            <li>
                <Link href="/contact">Contact</Link>
            </li>
        </ul>
        <button className="hidden md:flex bg-[#E8F0F3] text-[#000324] px-[18px] py-[7px] rounded-md">
            <Link href="/teachers/dashboard">Log In</Link>
        </button>
      </main>
    );
}
