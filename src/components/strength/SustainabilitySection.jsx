import { FaLeaf } from "react-icons/fa";
import { FiCheck, FiLeaf, FiUsers } from "react-icons/fi";

const environmentalCommitments = [
  "DIU Ashulia campus partially powered by on-site solar generation",
  "Zero-waste training practices — digital documentation over physical materials",
  "Industrial site visits coordinated to minimize transportation emissions",
  "Equipment selection prioritizes energy-efficient, long-lifecycle vendors",
  "Expo Industrial Park R&D lab will operate on 100% renewable energy by design",
];

const socialResponsibilities = [
  "Active gender inclusion — encouraging women in all technical programs",
  "Scholarship and fee-waiver programs for meritorious low-income students",
  "NGO partnerships extending green skills training to underserved communities",
  "Graduate mentorship prioritizes socially impactful ventures in rural electrification",
];

const sdgGoals = [
  { code: "SDG 4", title: "Quality Education" },
  { code: "SDG 7", title: "Affordable & Clean Energy" },
  { code: "SDG 8", title: "Decent Work & Economic Growth" },
  { code: "SDG 9", title: "Industry, Innovation & Infrastructure" },
  { code: "SDG 13", title: "Climate Action" },
  { code: "SDG 17", title: "Partnerships for the Goals" },
];

export default function SustainabilitySection() {
  return (
    <section 
      id="sustainability" 
      className="min-h-screen py-10  bg-[#f8fbf9] text-gray-900 scroll-mt-14 border-t border-gray-100 flex items-center"
    >
      <div className="w-[90%] max-w-7xl mx-auto flex flex-col justify-center ">
        
        {/* Header Section */}
        <div className="max-w-3xl mb-6 md:mb-8">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-emerald-200/70 bg-gradient-to-r from-emerald-50 to-cyan-50 text-[10px] font-bold uppercase tracking-[0.25em] text-emerald-700 shadow-sm mb-3">
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500" />
            Sustainability
          </span>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] tracking-tight mb-3 text-gray-900">
            Education aligned with{" "}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
              the planet&apos;s future.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
            Sustainability is not a subject we teach — it is a principle we embody in every aspect of our institutional operations and educational philosophy.
          </p>
        </div>

        {/* 1. Main Commitments Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6 mb-6 md:mb-8">
          
          {/* Left Card: Environmental Commitment */}
          <div className="bg-white border border-gray-100 rounded-3xl p-5 sm:p-6 lg:p-7 shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(16,185,129,0.06)] transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
                  <FaLeaf className="w-4 h-4" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900">
                  Environmental Commitment
                </h3>
              </div>

              <ul className="space-y-2.5">
                {environmentalCommitments.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <FiCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" strokeWidth={3} />
                    <span className="text-xs sm:text-sm text-gray-700 leading-relaxed font-normal">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Card: Social Responsibility */}
          <div className="bg-white border border-gray-100 rounded-3xl p-5 sm:p-6 lg:p-7 shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(16,185,129,0.06)] transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl bg-cyan-50 border border-cyan-100 text-cyan-600 flex items-center justify-center flex-shrink-0">
                  <FiUsers className="w-4 h-4" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900">
                  Social Responsibility
                </h3>
              </div>

              <ul className="space-y-2.5">
                {socialResponsibilities.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <FiCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" strokeWidth={3} />
                    <span className="text-xs sm:text-sm text-gray-700 leading-relaxed font-normal">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* 2. Bottom Section: UN SDG Alignment */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-3">
            <h3 className="text-lg font-bold text-gray-900">
              UN SDG Alignment
            </h3>
            <p className="text-xs text-gray-500 font-normal">
              Directly contributing to 6 United Nations Sustainable Development Goals.
            </p>
          </div>

          {/* SDG Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {sdgGoals.map((sdg, idx) => (
              <div
                key={idx}
                className="rounded-2xl p-4 bg-gradient-to-br from-emerald-600 via-teal-500 to-cyan-500 text-white shadow-sm hover:shadow-md hover:brightness-105 transition-all duration-300 flex flex-col justify-between min-h-[90px]"
              >
                <span className="text-[10px] font-extrabold uppercase tracking-widest opacity-90 mb-1.5">
                  {sdg.code}
                </span>
                <p className="text-xs font-bold leading-snug">
                  {sdg.title}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}