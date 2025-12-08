export default function Gallery() {
  const images = [
    "/images/gallery1.png",
    "/images/gallery2.png",
    "/images/gallery3.png",
    "/images/gallery4.png",
    "/images/gallery5.png",
    "/images/gallery6.png",
  ];

  return (
    <section className="py-20 bg-[#E8F0F3] text-[#000324] relative h-screen">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-bold mb-12">Gallery</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
          {images.map((src, i) => (
            <img 
              key={i}
              src={src}
              className="rounded-xl shadow-2xl hover:scale-105 transition object-cover h-48 w-full"
            />
          ))}
        </div>

      </div>

    </section>
  );
}
