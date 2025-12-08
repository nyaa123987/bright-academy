import Button from "./buttons";
import Link from "next/link";

export default function CTA() {
  return (
    <section className="py-20 bg-[#E8F0F3] text-[#000324]">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-bold">Enroll Your Child Today</h2>
        <p className="mt-4 text-lg">
          Give your child a bright future in a supportive and modern learning environment.
        </p>

        <Button className="mx-auto">
          <Link href="/admissions#form">Apply Now</Link>
        </Button>

      </div>
    </section>
  );
}
