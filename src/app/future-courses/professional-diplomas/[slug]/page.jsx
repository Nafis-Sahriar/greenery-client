import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";

export default async function CourseDetailsComingSoon({ params }) {
 
  const { slug } = await params;
  
  
  const formattedTitle = slug ? slug.split("-").join(" ") : "Course Details";

  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#f8fbf9] flex items-center justify-center">
      <div className="w-[90%] max-w-2xl mx-auto">
        
        <div className="bg-white border border-gray-100 rounded-[2.5rem] p-10 sm:p-16 text-center shadow-[0_8px_30px_rgba(16,185,129,0.04)]">
          
         
          <div className="w-20 h-20 mx-auto rounded-full border border-gray-100 flex items-center justify-center mb-8 shadow-sm overflow-hidden bg-white">
            <img 
              src="/greenery-logo.jpeg" 
              alt="GSIT Logo" 
              className="w-full h-full object-cover"
            />
          </div>

        
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 capitalize">
            {formattedTitle}
          </h1>
          
         
          <div className="inline-block px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 mb-6">
            <p className="text-xs font-bold text-emerald-700 uppercase tracking-widest">
              Syllabus Coming Soon
            </p>
          </div>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-10 max-w-lg mx-auto">
            We are currently finalizing the detailed module breakdowns, lab schedules, and vendor accreditation guidelines for this course.
          </p>

          
          <Link 
            href="../"
            className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-8 py-3.5 font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all duration-300 hover:brightness-105"
          >
            <FiArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>Return to Track</span>
          </Link>

        </div>
      </div>
    </div>
  );
}