import { getCurriculum } from "@/lib/api/ServerFetch";
import Link from "next/link";
import CurriculumList from "./CurriculumList";
export const dynamic = 'force-dynamic';

export const metadata = {
  title: "Curriculum | GSIT",
  description: "Comprehensive 10-module curriculum for Solar PV, EV Charging, BESS, and RE Engineering.",
};

export default async function CurriculumPage() {
  let curriculumData = [];
  let hasError = false;

  
  try {
    curriculumData = await getCurriculum();
  } catch (error) {
    console.error("Failed to fetch curriculum data:", error);
    hasError = true;
  }

  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#f8fbf9]">
      <div className="w-[90%] max-w-7xl mx-auto">

        <div className="max-w-3xl mb-16">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-gradient-to-r from-emerald-50 to-cyan-50 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-emerald-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500" />
            GSIT Curriculum
          </span>
          <h1 className="text-4xl md:text-5xl font-semibold text-gray-900 leading-[1.15] tracking-tight mb-6">
            Comprehensive Engineering <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
              Curriculum.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Designed by industry experts to bridge the gap between academic engineering and hands-on commissioning across 10 specialized modules.
          </p>
        </div>

      
        {hasError || !curriculumData?.length ? (
          <div className="bg-white border border-gray-100 rounded-3xl p-12 text-center shadow-sm max-w-3xl mx-auto">
             <h3 className="text-xl font-semibold text-gray-900 mb-3">Syllabus Currently Unavailable</h3>
             <p className="text-gray-500 mb-8 max-w-md mx-auto">We are having trouble loading the curriculum details right now. Please try refreshing the page or check back shortly.</p>
             <Link href="/" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 font-medium hover:bg-emerald-100 transition-colors">
                Return to Homepage
             </Link>
          </div>
        ) : (
          <CurriculumList curriculumData={curriculumData} />
        )}

      </div>
    </div>
  );
}