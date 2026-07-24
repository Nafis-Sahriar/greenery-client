import { FiBriefcase, FiAward } from "react-icons/fi";

export const metadata = {
  title: "Career Pathways | GSIT",
  description: "Where our graduates go. Explore career tracks and compensation landscapes for green energy professionals.",
};

const careerTracks = [
  "Solar PV System Design Assistant",
  "Battery Storage Systems Technician",
  "Renewable Energy Project Coordinator",
  "Green Building Energy Auditor",
  "EV Service & Maintenance Technician",
  "BESS Integration Specialist",
  "EV Charging Station Fleet Manager",
  "Solar Site Survey Engineer",
  "Clean-Tech Entrepreneur",
  "Solar O&M Field Technician",
  "Renewable Energy Trainer / Instructor",
  "Smart Grid & IoT Energy Analyst",
];

const salaryLandscape = [
  { role: "Solar PV Design Engineer", range: "BDT 30,000 – 80,000 / month" },
  { role: "EV Charging Specialist", range: "20–40% premium over peers" },
  { role: "BESS Technician", range: "BDT 35,000 – 90,000 / month" },
  { role: "Solar Project Coordinator", range: "BDT 40,000 – 1,00,000 / month" },
  { role: "Green Building Auditor", range: "BDT 35,000 – 75,000 / month" },
  { role: "Clean-Tech Entrepreneur", range: "BDT 5,00,000+ / month potential" },
];

export default function CareerPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#0B1A14] text-white selection:bg-emerald-500 selection:text-black">
      <div className="w-[90%] max-w-7xl mx-auto">
        
      
        <div className="max-w-3xl mb-16 sm:mb-20">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-6 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"></span>
             Career Pathways
          </span>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.15] tracking-tight mb-6 text-white">
            Where our graduates{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              go.
            </span>
          </h1>
          
          <p className="text-base sm:text-lg text-gray-400 leading-relaxed font-normal max-w-2xl">
            Every module is mapped to real employment requirements drawn directly from our industry partner network — ensuring graduates enter the job market with exactly the skills employers need today.
          </p>
        </div>

    
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          
          <div>
            <h2 className="text-2xl font-bold text-white mb-6 lg:mb-8 border-b border-white/10 pb-4">
              Career Tracks
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {careerTracks.map((track, idx) => (
                <div 
                  key={idx}
                  className="bg-[#12241C] border border-white/5 rounded-2xl p-4 sm:p-5 flex items-center gap-4 hover:border-emerald-500/40 hover:bg-[#162D23] transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <FiBriefcase className="w-4 h-4" />
                  </div>
                  <p className="text-sm font-medium text-gray-200 leading-snug">
                    {track}
                  </p>
                </div>
              ))}
            </div>
          </div>

      
          <div className="flex flex-col h-full">
            <h2 className="text-2xl font-bold text-white mb-6 lg:mb-8 border-b border-white/10 pb-4">
              Salary & Compensation Landscape
            </h2>
            
            <div className="flex flex-col gap-3 sm:gap-4 mb-8">
              {salaryLandscape.map((item, idx) => (
                <div 
                  key={idx}
                  className="bg-[#12241C] border border-white/5 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 hover:border-emerald-500/40 transition-all duration-300"
                >
                  <p className="text-base font-semibold text-gray-200">
                    {item.role}
                  </p>
                  <p className="text-sm font-bold text-emerald-400 sm:text-right">
                    {item.range}
                  </p>
                </div>
              ))}
            </div>

           
            <div className="mt-auto bg-gradient-to-br from-[#1A3326] to-[#0D1F17] border border-emerald-500/20 rounded-[2rem] p-8 sm:p-10 relative overflow-hidden shadow-2xl">
         
              <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-5">
                  <FiAward className="w-5 h-5 text-emerald-400" />
                  <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
                    Vendor-Certified Advantage
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal">
                  Every graduate of the 14-day program receives vendor-certified completion certificates from <span className="text-white font-medium">GESL, LESSO Solar, ZERO Technology, ITEL Energy, FOX inverter, HVAC Solution, BYD and Skill.jobs</span> (A concern of Daffodil Group). Credentials are internationally verifiable across Bangladesh and ASEAN, with ILO-aligned recognition targeted by 2029.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}