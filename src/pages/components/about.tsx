import H2 from "./h2";
import P from "./p";
import Button from "./buttons";
import Link from "next/link";

export default function About() {
  return (
    <section className="py-20 bg-[#E8F0F3] text-[#000324] h-screen flex">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        <div className="w-full h-[65vh] overflow-hidden">
          <img 
            src="/images/school.png" 
            className="w-full h-full object-cover object-center rounded-2xl"
            alt="School"
          />
        </div>

        <div>
          <H2 className="text-start">About Our School</H2>
          <P className="leading-relaxed">
            Bright Academy is dedicated to creating a safe, inspiring and 
            modern learning environment. Our mission is to help students discover 
            their potential and prepare them for a successful future.
          </P>

          <Button>
            <Link href="/about">Learn More</Link>
          </Button>
        </div>

      </div>
    </section>
  );
}
