import { FiBookOpen, FiTool, FiCpu, FiMap, FiAward } from "react-icons/fi";
import { RiDoubleQuotesL } from "react-icons/ri";

export default function Ecosystem() {
  return (
    <section className="py-24 bg-gradient-to-b from-[#0B1A14] to-[#08130F] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
       
        <div className="max-w-3xl mb-16">
         
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-[10px] font-semibold text-green-400 uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
            Engineering Ecosystem
          </span>

        
          <h2 className="text-4xl md:text-5xl font-semibold text-white leading-[1.15] tracking-tight mb-6">
            Where learning becomes <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
              doing.
            </span>
          </h2>

         
          <p className="text-base text-gray-400 leading-relaxed font-normal">
            Greenery Institute of Science & Technology was never designed to be a classroom. It was designed to be an ecosystem — a complete, integrated environment where every student moves from curiosity to confidence through five deliberate stages.
          </p>
        </div>

       
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5 mb-12">
          
         
          <div className="bg-white/[0.03] border border-white/10 hover:border-green-500/40 hover:bg-white/[0.05] p-6 rounded-2xl transition-all duration-300 flex flex-col h-full">
            <div className="flex justify-between items-start mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-cyan-500 flex items-center justify-center text-white shadow-lg">
                <FiBookOpen className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-gray-600">01</span>
            </div>
            <h3 className="text-base font-semibold text-white mb-3">Foundation Learning</h3>
            <p className="text-[13px] text-gray-400 leading-relaxed mt-auto">
              Structured classroom instruction on the global energy framework, Bangladesh&apos;s RE policy, solar PV fundamentals and EV principles. Cohorts of 20-30 with expert industry instructors.
            </p>
          </div>

         
          <div className="bg-white/[0.03] border border-white/10 hover:border-green-500/40 hover:bg-white/[0.05] p-6 rounded-2xl transition-all duration-300 flex flex-col h-full">
            <div className="flex justify-between items-start mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-cyan-500 flex items-center justify-center text-white shadow-lg">
                <FiTool className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-gray-600">02</span>
            </div>
            <h3 className="text-base font-semibold text-white mb-3">Hands-On Laboratory</h3>
            <p className="text-[13px] text-gray-400 leading-relaxed mt-auto">
              Real LESSO Solar modules, MC4 connectors, cable crimping, inverter configuration and complete PV wiring on the DIU Ashulia solar demo rooftop — a live installation students can touch.
            </p>
          </div>

         
          <div className="bg-white/[0.03] border border-white/10 hover:border-green-500/40 hover:bg-white/[0.05] p-6 rounded-2xl transition-all duration-300 flex flex-col h-full">
            <div className="flex justify-between items-start mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-cyan-500 flex items-center justify-center text-white shadow-lg">
                <FiCpu className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-gray-600">03</span>
            </div>
            <h3 className="text-base font-semibold text-white mb-3">Digital Simulation</h3>
            <p className="text-[13px] text-gray-400 leading-relaxed mt-auto">
              Professional-grade PVsyst 7.x simulations: design complete PV plants, model shading, calculate yield and produce economic reports — the exact outputs employers request.
            </p>
          </div>

          
          <div className="bg-white/[0.03] border border-white/10 hover:border-green-500/40 hover:bg-white/[0.05] p-6 rounded-2xl transition-all duration-300 flex flex-col h-full">
            <div className="flex justify-between items-start mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-cyan-500 flex items-center justify-center text-white shadow-lg">
                <FiMap className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-gray-600">04</span>
            </div>
            <h3 className="text-base font-semibold text-white mb-3">Industrial Site Visit</h3>
            <p className="text-[13px] text-gray-400 leading-relaxed mt-auto">
              Day 12 transformation: the cohort visits GESL&apos;s live Gazipur industrial facility. Senior engineers walk students through live audits, blueprint reviews and commissioning.
            </p>
          </div>

         
          <div className="bg-white/[0.03] border border-white/10 hover:border-green-500/40 hover:bg-white/[0.05] p-6 rounded-2xl transition-all duration-300 flex flex-col h-full">
            <div className="flex justify-between items-start mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-cyan-500 flex items-center justify-center text-white shadow-lg">
                <FiAward className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-gray-600">05</span>
            </div>
            <h3 className="text-base font-semibold text-white mb-3">EV Commissioning & Placement</h3>
            <p className="text-[13px] text-gray-400 leading-relaxed mt-auto">
              BYD-certified trainers lead full EV charger commissioning. Capstone business pitch to industry evaluators. Internationally verifiable certifications + Skill.Jobs employer access.
            </p>
          </div>

        </div>

       
        <div className="bg-[#0c261c]/80 backdrop-blur-md border border-green-900/50 rounded-3xl p-8 sm:p-10 relative overflow-hidden">
         
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-green-500/10 blur-[80px] rounded-full pointer-events-none"></div>
          
          <RiDoubleQuotesL className="w-10 h-10 text-green-500 mb-6 relative z-10" />
          
          <p className="text-xl sm:text-2xl font-medium text-white leading-snug mb-8 relative z-10 max-w-4xl">
            &quot;The 12-day program was the most practical and industry-relevant training I have ever attended. I received a job offer before the program even ended.&quot;
          </p>
          
          <p className="text-xs font-semibold text-green-500 tracking-wide uppercase relative z-10">
            — Electrical Engineering Graduate · Inaugural Batch 2026
          </p>
        </div>

      </div>
    </section>
  );
}