import { FiCheck, FiShield } from "react-icons/fi";

const boardFunctions = [
  "Strategic direction setting for curriculum, partnerships and institutional growth",
  "Industry advisory on skills gaps, emerging technologies and employment trends",
  "Quality assurance oversight of training delivery and graduate outcomes",
  "Facilitation of industry internships, site visits and practical experience placements",
  "Review and recommendation of new program areas aligned with market evolution",
  "Liaison with government bodies, regulatory authorities and international organizations",
  "Financial oversight and institutional sustainability planning",
  "Alumni network development and graduate career tracking",
];

const industryCommitments = [
  {
    org: "Daffodil International University",
    detail: "MoU — campus-based training at Ashulia; academic credentialing; facility access",
  },
  {
    org: "LESSO Solar",
    detail: "Vendor certification program; certified solar modules; technical instructors for all PV modules",
  },
  {
    org: "BYD & Noor Autos",
    detail: "EV charger hardware for Days 13–14; BYD-certified trainers; vendor certificates",
  },
  {
    org: "Skill.jobs(A concern of Daffodil Group)",
    detail: "Program organization; learner enrollment; placement via 10,000+ employer network",
  },
  {
    org: "Livenza Group",
    detail: "HR expertise; compliance advisory; industrial mentorship; Gazipur facility access",
  },
];

export default function GovernanceSection() {
  return (
    <section 
      id="governance" 
      className="min-h-screen py-10 md:py-14 bg-[#f8fbf9] text-gray-900 scroll-mt-14 border-t border-gray-100 flex items-center"
    >
      <div className="w-[90%] max-w-7xl mx-auto flex flex-col justify-center h-full">
        
        {/* Header Section */}
        <div className="max-w-3xl mb-6 md:mb-8">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-emerald-200/70 bg-gradient-to-r from-emerald-50 to-cyan-50 text-[10px] font-bold uppercase tracking-[0.25em] text-emerald-700 shadow-sm mb-3">
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500" />
            Governance
          </span>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] tracking-tight mb-3 text-gray-900">
            Steering committee &{" "}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
              institutional oversight.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
            Greenery Institute of Science & Technology operates under a robust governance architecture anchored by a high-level Steering Committee and Advisory Board.
          </p>
        </div>

        {/* 1. Main Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6 mb-5 md:mb-6">
          
          {/* Left Card: Board Functions */}
          <div className="bg-white border border-gray-100 rounded-3xl p-5 sm:p-6 lg:p-7 shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(16,185,129,0.06)] transition-all duration-300 flex flex-col justify-between">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">
                Board Functions
              </h3>

              <ul className="space-y-2.5">
                {boardFunctions.map((fn, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <FiCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" strokeWidth={3} />
                    <span className="text-xs sm:text-sm text-gray-700 leading-relaxed font-normal">
                      {fn}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Card: Industry Collaboration Commitments */}
          <div className="bg-white border border-gray-100 rounded-3xl p-5 sm:p-6 lg:p-7 shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(16,185,129,0.06)] transition-all duration-300">
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">
              Industry Collaboration Commitments
            </h3>

            <div className="space-y-2.5">
              {industryCommitments.map((item, idx) => (
                <div 
                  key={idx}
                  className="bg-[#f8fbf9] border border-gray-100/80 rounded-2xl p-3.5 sm:p-4 hover:border-emerald-200/80 transition-colors duration-300"
                >
                  <h4 className="text-xs sm:text-sm font-bold text-emerald-700 mb-0.5">
                    {item.org}
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed font-normal">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* 2. Bottom Callout Card: Regulatory Alignment */}
        <div className="bg-gradient-to-br from-emerald-50/60 via-white to-cyan-50/60 border border-emerald-100/80 rounded-3xl p-5 sm:p-6 shadow-[0_4px_20px_rgb(0,0,0,0.02)] flex flex-col sm:flex-row items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center flex-shrink-0 shadow-md">
            <FiShield className="w-5 h-5" />
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1">
              Regulatory Alignment
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
              All proposed full-diploma programs are subject to approval by <strong className="text-gray-900 font-semibold">BTEB</strong> and relevant regulatory authorities. The institute actively aligns with <strong className="text-gray-900 font-semibold">NSDA</strong> guidelines, TVET sector development priorities, and Bangladesh&apos;s <strong className="text-gray-900 font-semibold">8th Five Year Plan</strong> targets for human capital development in green sectors.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}