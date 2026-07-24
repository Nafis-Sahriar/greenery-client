import Link from "next/link";
import { FiCheckCircle } from "react-icons/fi";

export default function FlagshipTeaser() {
  const highlights = [
    "Hands-on industrial laboratory exposure at the Gazipur facility.",
    "Professional-grade PVsyst 7.x software simulation mastery.",
    "Live EV charger commissioning with BYD-certified trainers.",
    "Vendor-certified credentials from LESSO Solar and BYD.",
  ];

  return (
    <section className="py-24 bg-white">
    
      <div className="w-[90%] max-w-7xl mx-auto">
        
       
        <div className="relative overflow-hidden rounded-[2.5rem] border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-cyan-50 p-6 sm:p-10 lg:p-16 shadow-[0_12px_40px_rgba(16,185,129,0.08)]">
         
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gradient-to-br from-emerald-200/30 to-cyan-200/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-gradient-to-tr from-cyan-200/20 to-emerald-200/20 blur-3xl" />

          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
         
            <div>
            
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-gradient-to-r from-emerald-50 to-cyan-50 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-emerald-700 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500" />
                The Flagship Program
              </span>

             
              <h2 className="mb-6 text-3xl font-semibold leading-[1.15] tracking-tight text-gray-900 md:text-4xl lg:text-5xl">
                The 14-Day Solar PV & EV Charger <br className="hidden lg:block" />
                <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
                  professional training.
                </span>
              </h2>

            
              <p className="mb-8 max-w-xl text-base leading-relaxed text-gray-600">
                Bangladesh&apos;s most comprehensive short-course certification
                in renewable energy. Thirteen classroom, laboratory, and
                software design days culminating in a live industrial site visit
                and EV charger commissioning.
              </p>

           
              <Link
                href="/flagship-program"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-6 py-3 font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all duration-300 hover:brightness-105"
              >
                <span>Full Program Details</span>

                <svg
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </Link>
            </div>

            
            <div className="relative rounded-3xl border border-white/70 bg-white/80 p-5 sm:p-8 backdrop-blur-sm shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
              <h3 className="mb-6 text-xl font-semibold text-gray-900">
                Program Highlights
              </h3>

              <ul className="space-y-5">
                {highlights.map((item, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-sm">
                      <FiCheckCircle className="h-4 w-4" />
                    </div>

                    <span className="text-sm leading-relaxed text-gray-600">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

             
              <div className="mt-8 rounded-2xl border border-emerald-100 bg-gradient-to-r from-emerald-50 via-white to-cyan-50 px-5 py-4">
                <p className="text-sm font-medium text-gray-700">
                  Learn from{" "}
                  <span className="bg-gradient-to-r from-emerald-600 to-cyan-500 bg-clip-text font-semibold text-transparent">
                    industry experts
                  </span>{" "}
                  using real commercial equipment, vendor-backed curriculum, and
                  live industrial case studies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}