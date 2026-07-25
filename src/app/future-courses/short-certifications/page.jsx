import Link from "next/link";
import { getFutureCourses } from "@/lib/api/ServerFetch";

export const dynamic = 'force-dynamic';

export const metadata = {
  title: "Short Certifications | Future Courses | GSIT",
  description: "Tier 1: Intensive, practical certifications in specialized green energy domains.",
};

export default async function ShortCertificationsPage() {
  let tierCourses = [];
  let hasError = false;


  try {
    tierCourses = await getFutureCourses("short-certifications");
  } catch (error) {
    console.error("Failed to fetch short certifications:", error);
    hasError = true;
  }

  const tierName = tierCourses.length > 0 ? tierCourses[0].tier_name : "Short Certification Courses";
  
  const [tierMain, tierSub] = tierName.split(" — ");

  return (
    <div className="min-h-screen pt-28 sm:pt-32 pb-16 sm:pb-24 bg-[#f8fbf9]">
      <div className="w-[90%] max-w-7xl mx-auto">
        
      
        <Link 
          href="/future-courses"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-emerald-600 transition-colors mb-6 sm:mb-8"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Back to Academic Portfolio
        </Link>

      
        {hasError || tierCourses.length === 0 ? (
          <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-12 text-center shadow-sm max-w-3xl mx-auto mt-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Track Currently Unavailable</h3>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">We are having trouble loading the courses for this specific track. Please try again later.</p>
            <Link href="/future-courses" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 font-medium hover:bg-emerald-100 transition-colors">
              Return to Portfolio
            </Link>
          </div>
        ) : (
          
         
          <div className="bg-white border border-gray-100 rounded-[2rem] sm:rounded-[2.5rem] p-5 sm:p-8 lg:p-12 shadow-[0_4px_20px_rgb(0,0,0,0.02)]">
            
            
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6 sm:mb-10 border-b border-gray-100 pb-4 sm:pb-6">
              <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
                {tierMain || "Track Overview"}
              </span>
              {tierSub && <span className="text-gray-800"> — {tierSub}</span>}
            </h1>

         
            <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:gap-8">
              {tierCourses.map((course) => (
                <div 
                  key={course.id} 
                  className="bg-[#f8fbf9] border border-gray-100/80 rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:p-8 hover:shadow-[0_8px_30px_rgba(16,185,129,0.06)] transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6 lg:gap-8"
                >
                
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                      <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 leading-snug">
                        {course.title}
                      </h3>
                      <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase tracking-widest whitespace-nowrap border border-emerald-200/50 w-fit">
                        {course.duration} · {course.level_or_status}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-normal max-w-4xl">
                      {course.description}
                    </p>
                  </div>

                 
                  <div className="flex-shrink-0 mt-1 md:mt-0">
                   
                    <Link 
                      href={`/future-courses/short-certifications/${course.slug}`}
                      className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-5 py-3 sm:px-6 sm:py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all duration-300 hover:brightness-105 whitespace-nowrap w-full md:w-auto"
                    >
                      <span>View Course Details</span>
                      <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                      </svg>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}