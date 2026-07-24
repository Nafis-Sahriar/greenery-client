import { FiCheck, FiCompass } from "react-icons/fi";

const roadmapYears = [
  {
    year: "2026",
    title: "Launch & Foundation",
    description: "19 May launch ceremony · DIU Ashulia campus operational · LESSO Solar & BYD certifications active · inaugural batch trained · advisory board formed.",
  },
  {
    year: "2027",
    title: "Expansion",
    description: "Uttara urban campus opens · Tier 1 short certifications scale · 1,000+ graduates trained · Skill.Jobs placement network fully integrated.",
  },
  {
    year: "2028",
    title: "Diploma Programs",
    description: "BTEB-approved Renewable Energy & EV Technology diplomas launch · Green Building Technology diploma · 2,500+ cumulative graduates.",
  },
  {
    year: "2029",
    title: "International Recognition",
    description: "ILO-aligned credential recognition · ASEAN partnerships · advanced SCADA & IoT programs · 3,500+ cumulative graduates.",
  },
  {
    year: "2030",
    title: "National Leadership",
    description: "Expo Industrial Park flagship R&D laboratory operational · 5,000+ certified green energy professionals trained · regional hub for ASEAN green education.",
  },
];

const policyAlignments = [
  [
    "Bangladesh National Solar Energy Roadmap and SREDA targets",
    "Bangladesh EV Policy 2023 and BRTA guidelines for EV infrastructure",
    "SDG 4 (Quality Education) and SDG 7 (Affordable & Clean Energy)",
  ],
  [
    "National Skills Development Policy framework and NSDA guidelines",
    "Technical and Vocational Education and Training (TVET) sector priorities",
    "Bangladesh's 8th Five Year Plan targets for green human capital",
  ],
];

export default function DevelopmentRoadmapSection() {
  return (
    <section 
      id="development-roadmap" 
      className="min-h-screen py-10  bg-[#f8fbf9] text-gray-900 scroll-mt-14 border-t border-gray-100 flex items-center"
    >
      <div className="w-[90%] max-w-7xl mx-auto flex flex-col justify-center ">
        
        {/* Header Section */}
        <div className="max-w-3xl mb-6 md:mb-8">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-emerald-200/70 bg-gradient-to-r from-emerald-50 to-cyan-50 text-[10px] font-bold uppercase tracking-[0.25em] text-emerald-700 shadow-sm mb-3">
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500" />
            Development Roadmap
          </span>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] tracking-tight mb-3 text-gray-900">
            From launch to{" "}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
              national leadership · 2026 – 2030.
            </span>
          </h2>
        </div>

        {/* 1. 5-Year Timeline Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5 mb-5 md:mb-6">
          {roadmapYears.map((item, idx) => (
            <div 
              key={idx}
              className="bg-white border border-gray-100 rounded-3xl p-5 sm:p-6 shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(16,185,129,0.06)] transition-all duration-300 flex flex-col justify-start relative pt-8"
            >
              {/* Floating Year Pill */}
              <div className="absolute -top-3 left-6 inline-flex items-center justify-center px-3 py-0.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-[10px] font-extrabold tracking-wider shadow-sm">
                {item.year}
              </div>

              <h3 className="text-base font-bold text-gray-900 mb-2 leading-snug">
                {item.title}
              </h3>

              <p className="text-xs text-gray-600 leading-relaxed font-normal">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* 2. Bottom Callout Card: Government & Policy Alignment */}
        <div className="bg-white border border-gray-100 rounded-3xl p-5 sm:p-6 lg:p-7 shadow-[0_4px_20px_rgb(0,0,0,0.02)]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
              <FiCompass className="w-4 h-4" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-gray-900">
              Government & Policy Alignment
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">
            {policyAlignments.map((col, colIdx) => (
              <ul key={colIdx} className="space-y-2.5">
                {col.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start gap-2.5">
                    <FiCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" strokeWidth={3} />
                    <span className="text-xs sm:text-sm text-gray-700 leading-relaxed font-normal">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}