import Link from "next/link";
import { getCurriculum } from "@/lib/api/ServerFetch";


export default async function FeaturedCurriculum() {
  let featuredModules = [];
  let hasError = false;

  try {
    featuredModules = await getCurriculum(true);
  } catch (error) {
    console.error("Featured Curriculum fetch failed:", error);
    hasError = true;
  }

  if (hasError || !featuredModules?.length) {
    return null;
  }

  return (
    <section className="py-14 sm:py-16 md:py-20 bg-[#f8fbf9]">
      <div className="w-[92%] sm:w-[90%] max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-8 md:mb-10">
          <div className="max-w-2xl">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-gradient-to-r from-emerald-50 to-cyan-50 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.25em] text-emerald-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500" />
              Core Curriculum
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-900 leading-[1.15] tracking-tight">
              What you will{" "}
              <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
                master.
              </span>
            </h2>
          </div>

          <Link
            href="/curriculum"
            className="group inline-flex w-fit items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-5 sm:px-6 py-3 font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all duration-300 hover:brightness-105 text-sm"
          >
            <span>GSIT Curriculum</span>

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

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-5">
          {featuredModules.map((module) => (
            <div
              key={module.id}
              className="bg-white border border-gray-100 rounded-2xl p-5 sm:p-6 shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(16,185,129,0.06)] transition-all duration-300 flex flex-col h-full"
            >
              <div className="flex-1">
                <div className="flex items-start gap-3.5 mb-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-50 to-cyan-50 border border-emerald-100/50 flex items-center justify-center text-emerald-600 font-bold text-base shadow-sm">
                    {module.chapter_number}
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 leading-tight mb-1">
                      {module.title}
                    </h3>

                    <p className="text-xs text-gray-500 leading-relaxed">
                      {module.short_description}
                    </p>
                  </div>
                </div>

                <div className="h-px bg-gradient-to-r from-gray-100 via-gray-100 to-transparent my-4" />

                <ul className="space-y-2.5">
                  {module.bullet_points.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-500" />

                      <span className="text-sm text-gray-700 leading-relaxed">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}