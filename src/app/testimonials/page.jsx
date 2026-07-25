import Link from "next/link";
import { FiAlertCircle, FiQuote } from "react-icons/fi";
import { getTestimonials } from "@/lib/api/ServerFetch";
import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa";
export const dynamic = 'force-dynamic';

export const metadata = {
  title: "Testimonials | GSIT",
  description: "Voices from the inaugural batch of Greenery Institute of Science & Technology.",
};

export default async function TestimonialsPage() {
  let testimonials = [];
  let hasError = false;

 
  try {
    testimonials = await getTestimonials();
  } catch (error) {
    console.error("Failed to fetch testimonials:", error);
    hasError = true;
  }

  return (
    <div className="min-h-screen pt-28 sm:pt-32 pb-20 sm:pb-24 bg-[#f8fbf9]">
      <div className="w-[90%] max-w-7xl mx-auto">
        
        
        <div className="max-w-3xl mb-12 sm:mb-16">
          <span className="mb-4 sm:mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-linear-to-r from-emerald-50 to-cyan-50 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-emerald-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-linear-to-r from-emerald-500 to-cyan-500" />
            Testimonials
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-900 leading-[1.15] tracking-tight mb-4 sm:mb-6">
            Voices from{" "}
            <span className="bg-linear-to-r from-emerald-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
              the inaugural batch.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-normal">
            The most powerful measure of any training program is not its curriculum — it is the transformation it produces in real people.
          </p>
        </div>

      
        {hasError || !testimonials?.length ? (
          <div className="bg-white border border-gray-100 rounded-[2.5rem] p-8 sm:p-14 text-center shadow-sm max-w-2xl mx-auto">
            <div className="w-16 h-16 mx-auto bg-emerald-50 rounded-full border border-emerald-100 flex items-center justify-center mb-6">
              <FiAlertCircle className="w-6 h-6 text-emerald-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Testimonials Unavailable</h3>
            <p className="text-sm text-gray-500 mb-8 max-w-md mx-auto">
              We are currently unable to load feedback from our inaugural batch. Please try again later.
            </p>
            <Link 
              href="/" 
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 text-sm font-semibold hover:bg-emerald-100 transition-colors"
            >
              Return to Homepage
            </Link>
          </div>
        ) : (
          
        
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            {testimonials.map((item) => (
              <div 
                key={item.id} 
                className="bg-white border border-gray-100 rounded-[2.5rem] p-6 sm:p-8 lg:p-10 shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(16,185,129,0.06)] transition-all duration-300 flex flex-col justify-between h-full"
              >
                <div>
                
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="flex items-center gap-4">
                    
                      <img 
                        src={item.avatar || "/greenery-logo.jpeg"} 
                        alt={item.author_name || "Graduate"} 
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border border-emerald-200/60 shadow-sm flex-shrink-0"
                      />
                      
                     
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-tight">
                          {item.author_name}
                        </h3>
                        <p className="text-xs sm:text-sm font-medium text-emerald-600 mt-1 leading-snug">
                          {item.author_role}
                        </p>
                      </div>
                    </div>

                   
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
                      <FaQuoteRight className="w-5 h-5" />
                    </div>
                  </div>

                 
                  <div className="w-full h-px bg-linear-to-r from-gray-100 via-gray-100 to-transparent mb-6" />

               
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-normal italic">
                    &ldquo;{item.quote}&rdquo;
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