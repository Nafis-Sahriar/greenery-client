import Link from "next/link";

export default function OriginStoryShort() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          
          <div className="flex flex-col items-start text-left">
           

        
            <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 leading-[1.15] tracking-tight mb-6">
              How a vision became <br />
              <span className="bg-gradient-to-r from-green-500 to-cyan-500 bg-clip-text text-transparent">
                an institution.
              </span>
            </h2>

         
            <p className="text-base text-gray-600 leading-relaxed font-normal max-w-lg">
              Every institution that changes a nation begins with a single,
              restless question. For Sanjid Shahnoor, that question arrived
              during his university years: why is the world changing so fast in
              solar, EVs and green technology — and why is Bangladesh being left
              behind?
            </p>

            <Link
              href="/about/origin-story"
              className="group inline-flex items-center gap-2 rounded-full bg-linear-to-r from-emerald-500 via-green-500 to-cyan-500 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-lg shadow-emerald-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-cyan-500/30 mt-10"
            >
              <span>Read Full Origin Story</span>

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

          
          <div className="grid grid-cols-2 gap-4 sm:gap-6 w-full">
          
            <div className="bg-white border border-gray-100 p-6 sm:p-8 rounded-3xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_4px_25px_rgb(0,0,0,0.06)] transition-shadow duration-300">
              <h3 className="text-3xl sm:text-4xl font-bold text-green-600 mb-3">
                3
              </h3>
              <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest leading-relaxed">
                Global Tech Giants as Partners
              </p>
            </div>

          
            <div className="bg-white border border-gray-100 p-6 sm:p-8 rounded-3xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_4px_25px_rgb(0,0,0,0.06)] transition-shadow duration-300">
              <h3 className="text-3xl sm:text-4xl font-bold text-green-600 mb-3">
                2
              </h3>
              <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest leading-relaxed">
                Companies Founded in Canada
              </p>
            </div>

            
            <div className="bg-white border border-gray-100 p-6 sm:p-8 rounded-3xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_4px_25px_rgb(0,0,0,0.06)] transition-shadow duration-300">
              <h3 className="text-3xl sm:text-4xl font-bold text-green-600 mb-3">
                30,000+
              </h3>
              <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest leading-relaxed">
                Technicians Needed by 2030
              </p>
            </div>

           
            <div className="bg-white border border-gray-100 p-6 sm:p-8 rounded-3xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_4px_25px_rgb(0,0,0,0.06)] transition-shadow duration-300">
              <h3 className="text-3xl sm:text-4xl font-bold text-green-600 mb-3">
                2026
              </h3>
              <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest leading-relaxed">
                Year of Greenery&apos;s Launch
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
