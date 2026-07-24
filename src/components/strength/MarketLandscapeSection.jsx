import { FiSun, FiZap, FiTarget, FiCheck } from "react-icons/fi";

const topStats = [
  {
    value: "40%",
    label: "RE TARGET BY 2041",
  },
  {
    value: "6M+",
    label: "SOLAR HOME SYSTEMS DEPLOYED",
  },
  {
    value: "100K+",
    label: "EVS PROJECTED IN DHAKA BY 2028",
  },
  {
    value: "<2,000",
    label: "CURRENTLY CERTIFIED SOLAR PROS",
  },
];

const solarHighlights = [
  "6+ million Solar Home Systems deployed — largest off-grid program in the world",
  "Grid-connected solar capacity growing 30–40% annually with major utility-scale projects",
  "Net metering policy lets residential & commercial owners export surplus power to BPDB",
  "100+ private solar installation companies in Bangladesh, combined capacity 500+ MW",
  "World Bank, ADB & IFC committed USD 2 billion+ in renewable energy financing through 2030",
  "SREDA mandates renewable integration for new industrial facilities above defined threshold",
];

const evHighlights = [
  "EV Policy 2023: import duties waived, EV lanes mandated, public fleets electric by 2030",
  "500,000+ three-wheeler EVs already on Bangladesh's roads",
  "BYD, Tata and Hyundai establishing official dealer and service networks",
  "BPDB pilot for 200 public EV charging stations across Dhaka, Chittagong, Sylhet",
  "Runner Group & Noor Autos training the next generation of EV charging technicians",
];

const skillsGapStats = [
  {
    label: "SOLAR TECHNICIANS NEEDED BY 2030",
    value: "30,000+ (SREDA estimate)",
  },
  {
    label: "EV CHARGING SPECIALISTS NEEDED",
    value: "5,000+ for Dhaka alone",
  },
  {
    label: "CURRENT CERTIFIED SOLAR PROS",
    value: "Fewer than 2,000 in Bangladesh",
  },
  {
    label: "ANNUAL TRAINING CAPACITY (PRE-2026)",
    value: "Under 500 across all institutions",
  },
  {
    label: "GREENERY TARGET (2030)",
    value: "5,000+ certified professionals trained",
  },
];

export default function MarketLandscapeSection() {
  return (
    <section 
      id="market-landscape" 
      className="py-24 bg-[#0B1A14] text-white selection:bg-emerald-500 selection:text-black scroll-mt-20 border-t border-white/5"
    >
      <div className="w-[90%] max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="max-w-3xl mb-12 lg:mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-6 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            Market Landscape
          </span>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.15] tracking-tight mb-6 text-white">
            The market, the opportunity,{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              the urgency.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-gray-400 leading-relaxed font-normal">
            Bangladesh is at an inflection point. The decisions made in the next five years will determine whether this nation leads or follows the global green energy revolution.
          </p>
        </div>

        {/* 1. Top Stat Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-10">
          {topStats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-[#12241C] border border-white/10 rounded-2xl p-5 sm:p-6 hover:border-emerald-500/40 transition-all duration-300 shadow-lg"
            >
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 mb-2 leading-tight">
                {stat.value}
              </h3>
              <p className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-wider leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* 2. Middle Two Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-8 sm:mb-10">
          
          {/* Left Card: Solar PV Market Highlights */}
          <div className="bg-[#12241C] border border-white/10 rounded-[2rem] p-6 sm:p-8 lg:p-10 hover:border-emerald-500/30 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <FiSun className="w-5 h-5" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  Solar PV Market Highlights
                </h3>
              </div>

              <ul className="space-y-4">
                {solarHighlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <FiCheck className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-1" strokeWidth={3} />
                    <span className="text-xs sm:text-sm text-gray-300 leading-relaxed font-normal">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Card: The EV Revolution */}
          <div className="bg-[#12241C] border border-white/10 rounded-[2rem] p-6 sm:p-8 lg:p-10 hover:border-emerald-500/30 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center">
                  <FiZap className="w-5 h-5" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  The EV Revolution
                </h3>
              </div>

              <ul className="space-y-4">
                {evHighlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <FiCheck className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-1" strokeWidth={3} />
                    <span className="text-xs sm:text-sm text-gray-300 leading-relaxed font-normal">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* 3. Bottom Container: The Critical Skills Gap */}
        <div className="bg-[#12241C] border border-emerald-500/20 rounded-[2.5rem] p-6 sm:p-8 lg:p-10 relative overflow-hidden shadow-2xl">
          
          {/* Subtle Background Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none translate-x-1/3 -translate-y-1/3" />

          <div className="relative z-10">
            {/* Header inside container */}
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <FiTarget className="w-5 h-5" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                The Critical Skills Gap
              </h3>
            </div>

            {/* 5 Stats Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
              {skillsGapStats.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#0B1A14]/80 border border-white/5 rounded-2xl p-5 flex flex-col justify-between hover:border-emerald-500/30 transition-all duration-300"
                >
                  <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider mb-3 leading-snug">
                    {item.label}
                  </p>
                  <p className="text-base sm:text-lg font-bold text-white leading-tight">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom Callout Note */}
            <div className="pt-6 border-t border-white/10">
              <p className="text-xs sm:text-sm italic text-gray-300 font-normal leading-relaxed text-center sm:text-left">
                This skills gap is not merely a market opportunity. It is a national emergency — one that every Greenery Institute of Science & Technology graduate helps solve.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}