import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#000324] text-[#E8F0F3] py-8">
      <div className="max-w-7xl mx-auto px-15 flex justify-between">

        <div>
          <h3 className="text-3xl font-bold">Bright Academy</h3>
          <p className="mt-4">
            Creating a better tomorrow through quality education.
          </p>
        </div>

        <div>
          <h4 className="text-2xl font-semibold mb-4 underline">Links</h4>
          <ul className="space-y-2 text-lg">
            <li><Link className="hover:underline active:opacity-50" href="/">Home</Link></li>
            <li><Link className="hover:underline active:opacity-50" href="/about">About</Link></li>
            <li><Link className="hover:underline active:opacity-50" href="/academics">Academics</Link></li>
            <li><Link className="hover:underline active:opacity-50" href="/admissions">Admissions</Link></li>
            <li><Link className="hover:underline active:opacity-50" href="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-2xl font-semibold mb-4 underline">Contact</h4>
          <p>137 BA Road</p>
          <p>Harare, Zimbabwe</p>
          <p>Email: bright@academy.com</p>
          <p>Phone: +263 44 805 1297</p>
        </div>

      </div>

      <div>
        <p className="text-center mt-10">
          2025 Bright Academy. All rights reserved. Website designed by Nyasha Zimbudzana.
        </p>
      </div>
    </footer>
  );
}
