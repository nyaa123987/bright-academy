import H2 from "./h2";
import H3 from "./h3";
import P1 from "./p1";

export default function Programs() {
  const programs = [
    { title: "Early Childhood Development", desc: "Building strong foundations." },
    { title: "Primary School", desc: "Encouraging creativity & confidence." },
    { title: "High School", desc: "Preparing students for the future." },
  ];

  return (
    <section className="pb-30 bg-[#E8F0F3] text-[#000324]">
      <div className="max-w-7xl mx-auto px-6">
        <H2>Our Programs</H2>

        <div className="grid md:grid-cols-3 gap-10">
          {programs.map((p, index) => (
            <div key={index} className="bg-[#E8F0F3] p-8 rounded-2xl shadow-2xl">
              <H3>{p.title}</H3>
              <P1>{p.desc}</P1>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
