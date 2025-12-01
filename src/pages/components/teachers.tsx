import H2 from "./h2";
import H3 from "./h3";
import P1 from "./p1";

export default function Teachers() {
  const teachers = [
    { name: "Mrs. Chikande", role: "Headmistress", image: "/teacher1.jpg" },
    { name: "Mr. Moyo", role: "Science Teacher", image: "/teacher2.jpg" },
    { name: "Miss Dube", role: "Mathematics", image: "/teacher3.jpg" },
  ];

  return (
    <section className="pb-20 pt-30 bg-[#E8F0F3] text-[#000324]">
      <div className="max-w-7xl mx-auto px-6">

        <H2>Meet Our Staff</H2>

        <div className="grid md:grid-cols-3 gap-10">
          {teachers.map((t, i) => (
            <div 
              key={i}
              className="bg-[#E8F0F3] p-6 rounded-2xl shadow-2xl text-center"
            >
              <img 
                src={t.image} 
                alt={t.name} 
                className="w-40 h-40 mx-auto rounded-full object-cover"
              />

              <H3>{t.name}</H3>
              <P1>{t.role}</P1>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
