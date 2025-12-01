import H2 from "./h2";
import H3 from "./h3";
import P1 from "./p1";

export default function News() {
  const posts = [
    { 
      title: "Sports Day 2025", 
      date: "Sept 12, 2025", 
      desc: "Our annual Sports Day was filled with energy, teamwork, and friendly competition. Students from all grades participated in track events, ball games, and fun activities that encouraged both skill and school spirit." 
    },
    { 
      title: "New ICT Lab", 
      date: "Oct 2, 2025", 
      desc: "The school proudly launched its state-of-the-art ICT laboratory, fully equipped with modern computers and fast internet access. The new space will support digital learning, coding classes, research projects and interactive lessons." 
    },
    { 
      title: "Culture Week", 
      date: "Oct 18, 2025", 
      desc: "Culture Week was a vibrant celebration of diversity, creativity, and traditional heritage. Students showcased music, dance, food, fashion, and storytelling from different cultures." 
    },
  ];

  const events = [
    { 
      date: "Nov 25, 2025", 
      title: "Annual Prize-Giving Day", 
      desc: "A special ceremony to honor academic excellence, leadership, creativity, and sports achievements. Parents and guardians are invited to attend as we celebrate the outstanding accomplishments of our students." 
    },
    { 
      date: "Dec 5, 2025", 
      title: "End-of-Year Fun Day", 
      desc: "Students will enjoy a full day packed with exciting activities, including games, music, food stalls, and team challenges. It's a chance to relax and celebrate the end of another successful school year." 
    },
    { 
      date: "Jan 10, 2026", 
      title: "Back-to-School Orientation", 
      desc: "An orientation program for new and returning students to learn about school rules, meet teachers, tour facilities, and prepare for the new academic year. Parents are welcome to join the opening session." 
    },
  ];


  return (
    <section className="py-20 bg-[#E8F0F3] text-[#000324]">
      <H2>Latest News & Events</H2>

      <div className="max-w-7xl mx-auto px-6 flex justify-center gap-15">

        <div>
          <H3>Upcoming Events</H3>
          <div className="flex flex-col">
            {events.map((e, i) => (
              <div key={i}>
                <div className="flex items-end">
                  <P1 className="bg-[#000324] text-[#E8F0F3] inline-block p-1">{e.date}</P1>
                  <div className="grow h-0.5 bg-[#000324]"></div>
                </div>
                <P1 className="font-bold uppercase mt-1">{e.title}</P1>
                <P1 className="mb-4">{e.desc}</P1>
              </div>
            ))}
          </div>
        </div>

        <div>
          <H3>Recent News</H3>
          <div className="flex flex-col">
            {posts.map((p, i) => (
              <div key={i}>
                <P1 className="font-bold uppercase">{p.title}</P1>
                <p className="text-[12px]">{p.date}</p>
                <P1 className="mt-1 mb-5">{p.desc}</P1>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
