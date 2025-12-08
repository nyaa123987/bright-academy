import H2 from "./h2";
import P1 from "./p1";

export default function Testimonials() {
  const reviews = [
  { 
    name: "Tendai Maradza", 
    title: "Alumni", 
    comment: "The teachers are amazing and very supportive. They encouraged me to push my limits and explore new opportunities, especially in science and technology. This school truly prepared me for the world beyond the classroom.", 
    image: "/images/teacher4.png" 
  },
  { 
    name: "Mr. Bararamhanya", 
    title: "Parent", 
    comment: "A wonderful school with excellent discipline and a strong academic focus. My child has grown in confidence and shows great enthusiasm for learning every day. The teachers communicate well and value every student.", 
    image: "/images/teacher6.png" 
  },
  { 
    name: "Rutendo K", 
    title: "Student", 
    comment: "I love the sports and science clubs! There is always something exciting happening, from experiments to tournaments. I have made great friends and discovered new talents thanks to the opportunities here.", 
    image: "/images/rutendo.png" 
  },
  { 
    name: "Mrs. Foroma", 
    title: "Parent", 
    comment: "The school provides a safe and welcoming environment. I've seen strong improvement in my child's character and academic performance. The extracurricular programs help them discover different interests and skills.", 
    image: "/images/teacher1.png" 
  },
  { 
    name: "J. Rukweza", 
    title: "Parent", 
    comment: "I am impressed by the dedication of the teachers and staff. They pay close attention to each child’s needs and help them grow both academically and socially. I truly recommend this school to any parent.", 
    image: "/images/teacher5.png" 
  },
  { 
    name: "Kudzanai Rangana", 
    title: "Parent", 
    comment: "The school promotes discipline, respect, and teamwork. My child always comes home excited to share what they learned. The facilities and teaching methods continue to improve every year.", 
    image: "/images/teacher2.png" 
  },
  { 
    name: "Brian", 
    title: "Student", 
    comment: "There is so much to enjoy here! From sports to the science fair and cultural activities, I feel motivated to learn and participate. The teachers always encourage us to be the best version of ourselves.", 
    image: "/images/brian.png" 
  },
  { 
    name: "Melissa R. Dube", 
    title: "Alumni", 
    comment: "This school shaped who I am today. I learned leadership, responsibility, and the value of hard work. The support from teachers and the sense of community stays with you long after you graduate.", 
    image: "/images/alumni2.png" 
  },
  { 
    name: "Kunashe Kuwero", 
    title: "Student", 
    comment: "Every day is a new opportunity to learn something exciting. The teachers help us understand even the most difficult subjects, and school events make learning fun. I always feel inspired to do better.", 
    image: "/images/student3.png" 
  },
];


  return (
    <section className="py-10 bg-[#000324] text-[#E8F0F3]">

      <H2>Public Cheers for Us!</H2>

      <div className="carousel">
        <div className="group">
          {reviews.map((r, i) => (
            <div key={i} className="card bg-[#11183f] shadow-xl pt-10">
              <div className="flex gap-2 pt-1">
                <img 
                  src={r.image} 
                  alt={r.name} 
                  className="w-16 h-16 rounded-full object-fill"
                />

                <div>
                  <p className="text-base md:text-xl font-medium">{r.name}</p>
                  <P1>{r.title}</P1>
                </div>
              </div>

              <h3 className="mt-5 italic text-base md:text-2xl">"{r.comment}"</h3>
            </div>
          ))}
        </div>

        <div aria-hidden className="group">
          {reviews.map((r, i) => (
            <div key={i} className="card bg-[#11183f] shadow-2xl">
              <div className="flex gap-2 pt-1">
                <img 
                  src={r.image} 
                  alt={r.name} 
                  className="w-16 h-16 rounded-full object-cover"
                />

                <div>
                  <p className="text-base md:text-xl font-medium">{r.name}</p>
                  <P1>{r.title}</P1>
                </div>
              </div>

              <h3 className="mt-4 italic text-base md:text-2xl">"{r.comment}"</h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
