import { getGSITProgress } from "@/lib/api/ServerFetch";
import { FiCalendar, FiAlertCircle } from "react-icons/fi";
export const dynamic = 'force-dynamic';

export const metadata = {
  title: "Our Progress | GSIT",
  description: "Track the milestones and achievements of Greenery Institute.",
};

export default async function ProgressPage() {
  let progressData = [];
  let hasError = false;

  try {
    progressData = await getGSITProgress();
    
    
    if (progressData?.length) {
      progressData.sort((a, b) => {
        return new Date(b.updated_at) - new Date(a.updated_at);
      });
    }
  } catch (error) {
    console.error("Failed to fetch progress data:", error);
    hasError = true;
  }

  return (
    <div className="min-h-screen pt-28 sm:pt-32 pb-20 sm:pb-24 bg-[#f8fbf9]">
      <div className="w-[90%] max-w-5xl mx-auto">
        
     
        <div className="mb-12 sm:mb-16">
          <span className="mb-4 inline-flex items-center gap-2 rounded-md border border-emerald-200/70 bg-emerald-50 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-emerald-700 shadow-sm">
            Events & Milestones
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-[1.15] tracking-tight mb-4">
            Building the foundation for a{" "}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
              greener future.
            </span>
          </h1>
          <p className="text-base text-gray-600 max-w-2xl leading-relaxed">
            Follow our journey from inception to establishing Bangladesh&apos;s premier clean-energy technical institute.
          </p>
        </div>

       
        {hasError || !progressData?.length ? (
          <div className="bg-white border border-gray-200 rounded-xl p-8 sm:p-14 text-center shadow-sm max-w-2xl mx-auto">
            <div className="w-16 h-16 mx-auto bg-emerald-50 rounded-full border border-emerald-100 flex items-center justify-center mb-6">
              <FiAlertCircle className="w-6 h-6 text-emerald-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Timeline Unavailable</h3>
            <p className="text-sm text-gray-500">
              We are currently unable to load our progress timeline. Please try again later.
            </p>
          </div>
        ) : (
          
          
          <div className="space-y-8 sm:space-y-10">
            {progressData.map((item) => (
              <div 
                key={item.id} 
                className="flex flex-col md:flex-row bg-white border border-gray-200 rounded-xl overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(16,185,129,0.08)] hover:border-emerald-200 transition-all duration-300"
              >
             
                <div className="w-full md:w-2/5 lg:w-[45%] flex-shrink-0 h-64 md:h-auto relative bg-gray-100 border-b md:border-b-0 md:border-r border-gray-100">
                  <img 
                    src={item.image || "/greenery-logo.jpeg"} 
                    alt={item.title} 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>

                
                <div className="w-full md:w-3/5 lg:w-[55%] p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-emerald-600 mb-3 sm:mb-4">
                    <FiCalendar className="w-4 h-4 flex-shrink-0" />
                    <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest mt-0.5">
                      {item.date_label}
                    </span>
                  </div>
                  
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 leading-snug">
                    {item.title}
                  </h2>
                  
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}