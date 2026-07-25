import Link from "next/link";
import { getFutureCourses } from "@/lib/api/ServerFetch";
export const dynamic = 'force-dynamic';

export const metadata = {
  title: "Future Courses 2026-2030 | GSIT",
  description: "A comprehensive roadmap of short certifications, professional diplomas, and advanced technical programs.",
};

export default async function FutureCoursesPage() {
  let allCourses = [];
  let hasError = false;

 
  try {
    allCourses = await getFutureCourses();
  } catch (error) {
    console.error("Failed to fetch future courses:", error);
    hasError = true;
  }

  
  const groupedCourses = allCourses.reduce((acc, course) => {
    if (!acc[course.tier]) {
      acc[course.tier] = {
        tierSlug: course.tier,
        tierName: course.tier_name,
        courses: [],
      };
    }
    acc[course.tier].courses.push(course);
    return acc;
  }, {});

  const tiers = Object.values(groupedCourses);

  return (
    <div className="min-h-screen pt-28 sm:pt-32 pb-16 sm:pb-24 bg-[#f8fbf9]">
      <div className="w-[90%] max-w-7xl mx-auto">
        
     
        <div className="max-w-3xl mb-10 sm:mb-16">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-gradient-to-r from-emerald-50 to-cyan-50 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-emerald-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500" />
              Courses
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-900 leading-[1.15] tracking-tight mb-4 sm:mb-6">
            The expanding academic <br className="hidden sm:block" />
            portfolio <span className="text-emerald-600 font-bold">2026 – 2030.</span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
            A comprehensive roadmap of short certifications, advanced technical programs, professional diplomas and specialized industry tracks — each designed in consultation with industry partners, regulators and international certification bodies.
          </p>
        </div>

        
        {hasError || tiers.length === 0 ? (
          <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-12 text-center shadow-sm max-w-3xl mx-auto">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Roadmap Currently Unavailable</h3>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">We are having trouble loading the future course portfolio right now. Please check back shortly.</p>
            <Link href="/" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 font-medium hover:bg-emerald-100 transition-colors">
              Return to Homepage
            </Link>
          </div>
        ) : (
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8 lg:gap-10">
            {tiers.map((tierGroup) => (
              <div 
                key={tierGroup.tierSlug} 
                className="bg-white border border-gray-100 rounded-[1.75rem] sm:rounded-[2.5rem] p-6 sm:p-8 lg:p-10 shadow-[0_4px_20px_rgb(0,0,0,0.02)] flex flex-col h-full hover:shadow-[0_8px_30px_rgba(16,185,129,0.06)] transition-shadow duration-300"
              >
          
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6 border-b border-gray-100 pb-4 sm:pb-5">
                  {tierGroup.tierName}
                </h2>

          
                <ul className="space-y-3 sm:space-y-4 mb-8 sm:mb-10 flex-grow">
                  {tierGroup.courses.map((course) => (
                    <li key={course.id} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2"></span>
                      <span className="text-sm sm:text-base font-medium text-gray-700 leading-relaxed">
                        {course.title}
                      </span>
                    </li>
                  ))}
                </ul>

                
                <Link 
                  href={`/future-courses/${tierGroup.tierSlug}`}
                  className="mt-auto group inline-flex items-center justify-center gap-2 w-full px-5 py-3 sm:px-6 sm:py-3.5 rounded-xl bg-gradient-to-r from-emerald-50 to-cyan-50 border border-emerald-100 text-emerald-700 text-sm sm:text-base font-semibold hover:border-emerald-300 hover:shadow-sm transition-all duration-300"
                >
                  View Track Details
                  <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}