export default function Stats() {
  const stats = [
    { number: "20+", label: "Years of Excellence" },
    { number: "98%", label: "Pass Rate" },
    { number: "500+", label: "Happy Students" },
    { number: "40+", label: "Qualified Teachers" },
  ];

  return (
    <section className="py-15 bg-[#000324] text-[#E8F0F3]">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-semibold mb-10">Why Choose Us</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {stats.map((s, i) => (
            <div key={i}>
              <h3 className="text-5xl font-semibold text-[#00C853]">{s.number}</h3>
              <p className="mt-2 text-lg">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
