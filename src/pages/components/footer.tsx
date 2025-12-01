import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#000324] text-[#E8F0F3] py-12">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">

        <div>
          <h3 className="text-2xl font-bold">Bright Academy</h3>
          <p className="mt-4">
            Creating a better tomorrow through quality education.
          </p>
        </div>

        <div>
          <h4 className="text-xl font-semibold mb-4">Links</h4>
          <ul className="space-y-2">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/">About</Link></li>
            <li><Link href="/">Admissions</Link></li>
            <li><Link href="/">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xl font-semibold mb-4">Contact</h4>
          <p>137 BA Road</p>
          <p>Harare, Zimbabwe</p>
          <p>Email: bright@academy.com</p>
          <p>Phone: +263 44 805 1297</p>
        </div>

      </div>

      <p className="text-center mt-10">
        © 2025 Bright Academy. All rights reserved.
      </p>
    </footer>
  );
}
