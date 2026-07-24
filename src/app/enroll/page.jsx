import { 
  FiPhone, 
  FiMail, 
  FiGlobe, 
  FiUsers, 
  FiArrowRight,
  FiBookOpen,
  FiBriefcase,
  FiLayers,
  FiShield,
  FiBook
} from "react-icons/fi";

export const metadata = {
  title: "Enrollment & Contact | GSIT",
  description: "Join Bangladesh's green energy revolution. Reserve your seat for the next intake.",
};

const inquiries = [
  { label: "HOTLINE", value: "+880 1847-334786", icon: FiPhone, isLink: true, href: "tel:+8801847334786" },
  { label: "EMAIL", value: "greenery.institute@gmail.com", icon: FiMail, isLink: true, href: "mailto:greenery.institute@gmail.com" },
  { label: "WEBSITE", value: "www.greenery.institute", icon: FiGlobe, isLink: true, href: "https://www.greenery.institute" },
  { label: "ORGANIZED BY", value: "Greenery Institute", icon: FiUsers, isLink: false },
];

const campuses = [
  { label: "TRAINING CAMPUS", address: "Daffodil International University, Daffodil Smart City, Ashulia, Savar, Dhaka" },
  { label: "URBAN CAMPUS (PLANNED)", address: "Plot 24 & 26, Canyon Tower, Sonargaon Janapath Rd, Dhaka 1230" },
  { label: "INDUSTRIAL FACILITY", address: "GESL, 21 Biprabartha, Gazipur Sadar, Gazipur-1700" },
  { label: "R&D LAB (PLANNED)", address: "Expo Industrial Park, Kanchpur, Bangladesh" },
];

const targetAudiences = [
  { title: "Fresh Engineering Graduates", desc: "BSc/Diploma in EEE, ME, ICT or related fields", icon: FiBookOpen },
  { title: "Entrepreneurs & Business Owners", desc: "Solar installers, energy consultants, contractors", icon: FiBriefcase },
  { title: "Career Changers", desc: "Any technical background seeking a green-sector transition", icon: FiLayers },
  { title: "Working Professionals", desc: "Energy, construction, manufacturing, utilities", icon: FiUsers },
  { title: "Government & Utility Staff", desc: "BPDB, DESCO, DPDC, PGCB, SREDA", icon: FiShield },
  { title: "Industry Trainers & Educators", desc: "Polytechnic instructors, vocational educators", icon: FiBook },
];

export default function EnrollPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#0B1A14] text-white selection:bg-emerald-500 selection:text-black">
      <div className="w-[90%] max-w-7xl mx-auto">
        
        <div className="max-w-3xl mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-[#12241C] text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-6 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"></span>
            Contact & Enrollment
          </span>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.15] tracking-tight mb-6 text-white">
            Join Bangladesh&apos;s <span className="text-emerald-500">green</span> <br className="hidden sm:block" />
            <span className="text-emerald-500">energy</span> <span className="text-cyan-400">revolution.</span>
          </h1>
          
          <p className="text-base sm:text-lg text-gray-400 leading-relaxed font-normal max-w-2xl">
            Every chapter in this profile tells part of the same story — a story about a nation that refused to miss its moment, a founder who saw a gap and chose to fill it, and students who are choosing to be part of something larger than themselves.
          </p>
        </div>

    
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          
          <div className="bg-[#12241C] border border-white/5 rounded-[2rem] p-6 sm:p-8 lg:p-10 shadow-lg">
            
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-8">
              Enrollment & Program Inquiries
            </h2>
            
            <div className="space-y-6 mb-12">
              {inquiries.map((item, idx) => (
                <div key={idx} className="flex items-center gap-5">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest mb-1">
                      {item.label}
                    </p>
                    {item.isLink ? (
                      <a href={item.href} className="text-sm sm:text-base font-bold text-white hover:text-emerald-400 transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm sm:text-base font-bold text-white">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">
              Campus Addresses
            </h2>

            <div className="space-y-4">
              {campuses.map((campus, idx) => (
                <div key={idx} className="bg-[#182F24] border border-white/5 rounded-2xl p-5 hover:border-emerald-500/30 transition-colors">
                  <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest mb-2">
                    {campus.label}
                  </p>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {campus.address}
                  </p>
                </div>
              ))}
            </div>

          </div>

    
          <div className="flex flex-col gap-8 h-full">
            
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">
                Who Should Enroll?
              </h2>
              
              <div className="flex flex-col gap-3">
                {targetAudiences.map((audience, idx) => (
                  <div 
                    key={idx}
                    className="bg-[#12241C] border border-white/5 rounded-2xl p-4 flex items-center gap-4 hover:border-emerald-500/40 hover:bg-[#162D23] transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
                      <audience.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-gray-200 mb-0.5">
                        {audience.title}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-gray-400">
                        {audience.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

         
            <div className="mt-auto bg-gradient-to-br from-[#122A1E] to-[#0B1A14] border border-emerald-500/20 rounded-[2rem] p-8 sm:p-10 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
              
              <div className="relative z-10">
                <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-[0.2em] mb-4">
                  
                  BE SKILLED · GET HIRED · BUILD THE FUTURE
                </p>
                
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4 leading-tight">
                  Ready to power Bangladesh&apos;s clean energy future?
                </h3>
                
                <p className="text-sm text-gray-400 mb-8 max-w-md">
                  Limited batches of 20–30 participants. Reserve your seat in the next intake.
                </p>
                
            
                <a 
                  href="tel:+8801847334786"
                  className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-3.5 font-bold text-white shadow-lg shadow-emerald-500/20 transition-all duration-300 hover:brightness-110 hover:shadow-emerald-500/40"
                >
                  <span>Call to Reserve a Seat</span>
                  <FiArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}