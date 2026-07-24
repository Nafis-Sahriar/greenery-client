export const metadata = {
  title: "Administration & Leadership | GSIT",
  description: "Meet the founding team, advisory board, and distinguished faculty behind Greenery Institute of Science & Technology.",
};

const leadershipTeam = [
  {
    name: "Sanjid Shahnoor",
    role: "Founder & Managing Director",
    org: "GREENERY ENERGY SOLUTION LTD",
    quote: '"The man who turned a skills gap into a polytechnic"',
    bio: "Built partnerships with three global energy giants — LESSO Solar, ZERO Technology, FOX ESS, ITEL Energy, BYD — while charting the course for Bangladesh's green future. Founded two green energy companies in Canada before returning to build GESL into a complete clean-energy ecosystem. Today leads an institution targeting 5,000+ certified green energy professionals by 2030.",
    avatar: "https://i.ibb.co.com/Z6zT1cLd/sanjid.jpg",
    tags: [
      "Solar Energy Systems",
      "Energy Storage",
      "EV Infrastructure",
      "Global Partnerships",
      "Clean-Tech Commercialization",
      "Sustainable Energy Transition",
    ],
  },
  {
    name: "Shahanur Alam Zibon",
    role: "Vice Principal | Head of Operations",
    org: "SKILL.JOBS (A CONCERN OF DAFFODIL GROUP)",
    quote: '"The bridge-builder between talent and opportunity"',
    bio: "Connects Greenery graduates to 10,000+ employers across Bangladesh and ASEAN. Holds BSc ECE, MBA in MIS (3.81 CGPA, DIU) and MA in International Relations (3.79 CGPA, JU) — a uniquely multidisciplinary lens on technical and human dimensions of workforce development.",
    avatar: "https://i.ibb.co.com/cSswcpS5/zibon.jpg",
    tags: [
      "Talent Acquisition",
      "Business Development",
      "Workforce Development",
      "Career Counseling",
      "Corporate Partnerships",
      "Operations Management",
    ],
  },
  {
    name: "Asrafuzzaman Russel",
    role: "Advisory Board | Chief Operating Officer",
    org: "NOOR AUTOS LIMITED — BYD BANGLADESH | RUNNER GROUP",
    quote: '"Driving Bangladesh\'s electric mobility revolution"',
    bio: "Leads operational expansion of BYD in Bangladesh — sales strategy, dealer network development, customer experience and EV charging infrastructure build-out. Ensures Greenery's EV curriculum and commissioning protocols match the technologies graduates work with from day one.",
    avatar: "https://i.ibb.co.com/p628pkCL/ashraf.jpg",
    tags: [
      "EV Operations",
      "Market Expansion",
      "Sustainable Transportation",
      "Dealer Network Development",
    ],
  },
];

const facultyMembers = [
  {
    name: "Dr. Mustafa Hasan",
    title: "BUSINESS DEVELOPMENT CONSULTANT, CHINA ELECTRONICS TECHNOLOGY GROUP",
    detail: "IoT-enabled renewable energy systems.",
    avatar: "https://i.ibb.co.com/0pkyqxXF/mustafa.png",
  },
  {
    name: "Dr. M Mizanur Rahman",
    title: "PROFESSOR, RAJSHAHI UNIVERSITY | EXECUTIVE DIRECTOR",
    detail: "Sustainable energy and resource engineering.",
    avatar: "https://i.ibb.co.com/TxqTy2pQ/mizanur.png",
  },
  {
    name: "Dr. Md. Akhtaruzzaman",
    title: "ASSOCIATE PROFESSOR & HEAD, DIU",
    detail: "Robotics and mechatronics engineering.",
    avatar: "https://i.ibb.co.com/XfSrWk0C/akhter.jpg",
  },
  {
    name: "Asrafuzzaman Russel",
    title: "COO, GREENERY ENERGY SOLUTION LTD.",
    detail: "Guest instructor · industry leadership.",
    avatar: "https://i.ibb.co.com/p628pkCL/ashraf.jpg",
  },
  {
    name: "Lutfar Rahman",
    title: "SOLAR PV DESIGN ENGINEER / PROJECT ENGINEER, GESL",
    detail: "Solar PV design and project engineering.",
    avatar: "https://i.ibb.co.com/ynQ30xjJ/lutfar.png",
  },
  {
    name: "Tanvir Imteaz",
    title: "MANAGER, TECHNICAL & SALES, GESL",
    detail: "Technical sales and solar industry exposure.",
    avatar: "https://i.ibb.co.com/0yW8z4D1/tanvir.png",
  },
  {
    name: "Md. Nahidul Islam Rabbi Sheikh",
    title: "TECHNICAL TRAINER & ELECTRICAL ENGINEERING SPECIALIST",
    detail: "PLC automation, electrical systems and engineering design.",
    avatar: "https://i.ibb.co.com/yF2G7pX5/nahid.jpg",
  },
];

export default function AdministrationPage() {
  return (
    <div className="bg-[#0B1A14] text-white selection:bg-emerald-500 selection:text-black">
      
      
      <section className="min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col justify-center">
      
        <div className="mb-6">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            Administration · Leadership
          </span>
        </div>

      
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.15] mb-4">
          The people behind{" "}
          <span className="bg-linear-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
            the institution.
          </span>
        </h1>

        <p className="text-gray-400 text-sm sm:text-base max-w-3xl mb-12 font-normal leading-relaxed">
          A founding team and advisory board drawn from Bangladesh&apos;s most accomplished industrial, academic and workforce-development organizations.
        </p>

       
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {leadershipTeam.map((member, index) => (
            <div
              key={index}
              className="bg-[#12241C] border border-white/10 rounded-2xl p-6 flex flex-col justify-between hover:border-emerald-500/40 transition-all duration-300 shadow-xl"
            >
              <div>
              
                <div className="flex items-center gap-4 mb-5">
               
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-14 h-14 rounded-full object-cover border border-emerald-500/30 shadow-md"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-white leading-tight">
                      {member.name}
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5 font-medium">
                      {member.role}
                    </p>
                  </div>
                </div>

               
                <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider mb-3">
                  {member.org}
                </p>

              
                <p className="text-xs italic text-gray-300 font-medium mb-4 leading-relaxed">
                  {member.quote}
                </p>

             
                <p className="text-xs text-gray-400 leading-relaxed font-normal mb-6">
                  {member.bio}
                </p>
              </div>

             
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                {member.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[10px] text-gray-300 font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

    
      <section className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col justify-center border-t border-white/10">
        
      
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-4">
              Faculty · Instructors & Mentors
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.15]">
              The engineers, professors and industry leaders in the classroom.
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-normal">
              An interdisciplinary faculty spanning IoT-enabled renewables, sustainable energy engineering, robotics, solar PV design, PLC automation and industry leadership.
            </p>
          </div>
        </div>

      
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {facultyMembers.map((faculty, fIdx) => (
            <div
              key={fIdx}
              className="bg-[#12241C] border border-white/10 rounded-2xl p-5 flex flex-col justify-between hover:border-emerald-500/40 transition-all duration-300 shadow-lg"
            >
              <div>
              
                <div className="flex items-center gap-3.5 mb-4">
                 
                  <img
                    src={faculty.avatar}
                    alt={faculty.name}
                    className="w-12 h-12 rounded-full object-cover border border-emerald-500/30"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white leading-tight">
                      {faculty.name}
                    </h4>
                  </div>
                </div>

                <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider mb-2 leading-snug">
                  {faculty.title}
                </p>

              
                <p className="text-xs text-gray-300 leading-relaxed font-normal">
                  {faculty.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

      </section>

    </div>
  );
}