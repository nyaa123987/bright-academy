import H2 from "./h2";
import P1 from "./p1";

export default function Teachers() {
  const teachers = [
    { name: "Mrs. Chikande", role: "Headmistress", image: "/images/teacher1.png" },
    { name: "Mr. Moyo", role: "Science Teacher", image: "/images/teacher2.png" },
    { name: "Miss Dube", role: "Mathematics", image: "/images/teacher3.png" },
  ];

  return (
    <section className="pb-20 pt-30 bg-[#E8F0F3] text-[#000324]">
      <div className="max-w-7xl mx-auto px-6">

        <H2>Meet Our Staff</H2>

        <div className="grid md:grid-cols-3 gap-10">
          {teachers.map((t, i) => (
            <div 
              key={i}
              className="bg-[#E8F0F3] p-6 rounded-2xl shadow-xl text-center"
            >
              <img 
                src={t.image} 
                alt={t.name} 
                className="w-60 h-60 mx-auto rounded-full object-cover"
              />

              <h3 className="text-xl md:text-2xl font-semibold pt-4 pb-0">{t.name}</h3>
              <P1>{t.role}</P1>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
