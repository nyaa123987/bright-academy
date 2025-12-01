import H2 from "./h2";
import P from "./p";
import Button from "./buttons";

export default function About() {
  return (
    <section className="py-20 bg-[#E8F0F3] text-[#000324] h-screen flex">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        <img 
          src="/school.jpg" 
          className="rounded-2xl shadow-xl"
          alt="School"
        />

        <div>
          <H2 className="text-start">About Our School</H2>
          <P className="leading-relaxed">
            Bright Academy is dedicated to creating a safe, inspiring and 
            modern learning environment. Our mission is to help students discover 
            their potential and prepare them for a successful future.
          </P>

          <Button>
            Learn More
          </Button>
        </div>

      </div>
    </section>
  );
}
