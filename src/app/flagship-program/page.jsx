import Link from "next/link";
import { FiArrowRight, FiAlertCircle } from "react-icons/fi";
import { getFlagshipProgram } from "@/lib/api/ServerFetch";

export const metadata = {
  title: "14-Day Flagship Program | GSIT",
  description: "Bangladesh's most comprehensive short-course certification in renewable energy.",
};

export default async function FlagshipProgramPage() {
  let programData = null;
  let hasError = false;


  try {
    programData = await getFlagshipProgram();
  } catch (error) {
    console.error("Failed to fetch flagship program:", error);
    hasError = true;
  }

  
  if (hasError || !programData || !programData.syllabus) {
    return (
      <div className="min-h-screen pt-32 pb-24 bg-[#f8fbf9] flex items-center justify-center">
        <div className="w-[90%] max-w-2xl mx-auto text-center bg-white border border-gray-100 rounded-[2.5rem] p-10 sm:p-16 shadow-[0_8px_30px_rgba(16,185,129,0.04)]">
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-emerald-50 to-cyan-50 rounded-2xl border border-emerald-100/50 flex items-center justify-center mb-8 shadow-sm">
            <FiAlertCircle className="w-8 h-8 text-emerald-500" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            Program Details Coming Soon
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-10 max-w-lg mx-auto">
            We are currently updating the syllabus and enrollment details for the 14-Day Flagship Program. Please check back shortly.
          </p>
          <Link 
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-8 py-3.5 font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all duration-300 hover:brightness-105"
          >
            Return to Homepage
          </Link>
        </div>
      </div>
    );
  }

  const { syllabus, specifications } = programData;

  return (
    <div className="min-h-screen w-full">
      
    
      <section className="pt-36 pb-24 bg-gradient-to-b from-[#0B1A14] to-[#08130F] border-b border-white/5">
        <div className="w-[90%] max-w-7xl mx-auto">
          <div className="max-w-3xl">
     
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-8 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"></span>
              The Flagship Program
            </span>
            
        
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.15] tracking-tight mb-6">
              The 14-Day Solar PV & EV Charger <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                professional training.
              </span>
            </h1>
            
           
            <p className="text-base sm:text-lg text-gray-400 leading-relaxed font-normal mb-10 max-w-2xl">
              Bangladesh&apos;s most comprehensive short-course certification in renewable energy: thirteen classroom, laboratory and software design days covering solar PV and EV charger installation, culminating in a live industrial site visit, EV charger commissioning and a final project presentation.
            </p>

       
            <Link 
              href="/enroll"
              className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-900 px-8 py-4 font-bold text-white shadow-[0_0_30px_rgba(16,185,129,0.3)] transition-all duration-300 hover:shadow-[0_0_40px_rgba(16,185,129,0.5)] hover:brightness-110"
            >
              <span>Enroll Now</span>
              <FiArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      
      <section className="py-24 bg-[#f8fbf9]">
        <div className="w-[90%] max-w-7xl mx-auto">
          
      
          <div className="mb-24">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 px-2">Daily Curriculum</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {syllabus.map((item, index) => (
                <div key={index} className="bg-white border border-gray-100/80 rounded-3xl p-6 sm:p-8 flex gap-5 sm:gap-6 shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(16,185,129,0.06)] transition-all duration-300">
                  
          
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-50 to-cyan-50 border border-emerald-100 flex flex-col items-center justify-center text-emerald-700 shadow-sm">
                      <span className="text-[9px] font-bold uppercase tracking-wider opacity-80">Day</span>
                      <span className="text-xl font-extrabold leading-none mt-0.5">{item.day}</span>
                    </div>
                  </div>
                  
                  
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2 leading-snug">{item.title}</h3>
                    <p className="text-[13px] sm:text-sm text-gray-600 leading-relaxed font-normal">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        
          <div className="bg-white rounded-[2.5rem] p-8 sm:p-12 border border-gray-100 shadow-[0_8px_40px_rgb(0,0,0,0.04)] relative overflow-hidden">
          
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-emerald-50 to-cyan-50 rounded-full blur-3xl opacity-50 pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
            
            <h2 className="text-2xl font-bold text-gray-900 mb-8 relative z-10">Program Specifications</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 relative z-10">
              {specifications.map((spec, index) => (
                <div key={index} className="bg-[#f8fbf9] border border-gray-100 rounded-2xl p-5 hover:bg-white hover:border-emerald-100 hover:shadow-sm transition-all duration-300">
                  <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-2">{spec.label}</p>
                  <p className="text-sm text-gray-800 font-medium leading-relaxed">{spec.value}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}