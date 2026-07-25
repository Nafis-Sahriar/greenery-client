import Link from "next/link";
import { FiAlertCircle } from "react-icons/fi";
import { getGlobalPartners } from "@/lib/api/ServerFetch";
export const dynamic = 'force-dynamic';

export const metadata = {
  title: "Industry Partners | GSIT",
  description: "A constellation of world-class organizations powering Bangladesh's green energy education sector.",
};

export default async function IndustryPartnersPage() {
  let partners = [];
  let hasError = false;

 
  try {
    partners = await getGlobalPartners();
  } catch (error) {
    console.error("Failed to fetch industry partners:", error);
    hasError = true;
  }

  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#f8fbf9]">
      <div className="w-[90%] max-w-7xl mx-auto">
        
       
        <div className="max-w-3xl mb-16">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-gradient-to-r from-emerald-50 to-cyan-50 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-emerald-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500" />
            GSIT Industry Partner Ecosystem
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-900 leading-[1.15] tracking-tight mb-6">
            Global companies <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
              powering the institute.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-normal">
            A constellation of world-class organizations whose combined reach spans clean energy, electric mobility, advanced HVAC, workforce development and higher education — the most powerful institutional partnership network in Bangladesh&apos;s green energy education sector.
          </p>
        </div>

       
        {hasError || !partners?.length ? (
          <div className="bg-white border border-gray-100 rounded-[2.5rem] p-10 sm:p-16 text-center shadow-sm max-w-2xl mx-auto mt-8">
            <div className="w-16 h-16 mx-auto bg-emerald-50 rounded-full border border-emerald-100 flex items-center justify-center mb-6">
              <FiAlertCircle className="w-6 h-6 text-emerald-500" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Partner Network Unavailable</h3>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">We are having trouble loading our partner ecosystem right now. Please try again later.</p>
            <Link href="/" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 font-medium hover:bg-emerald-100 transition-colors">
              Return to Homepage
            </Link>
          </div>
        ) : (
          
       
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {partners.map((partner) => (
              <div 
                key={partner.id} 
                className="bg-white border border-gray-100 rounded-[2.5rem] p-8 sm:p-10 shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(16,185,129,0.06)] transition-all duration-300 flex flex-col h-full"
              >
               
                <div className="h-16 sm:h-20 w-auto mb-8 flex items-center justify-start">
                  {partner.logo ? (
                    <img 
                      src={partner.logo} 
                      alt={`${partner.name} logo`} 
                      className="max-h-full max-w-[200px] object-contain object-left"
                    />
                  ) : (
                   
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-emerald-50 to-cyan-50 border border-emerald-100 flex items-center justify-center font-bold text-emerald-700 text-xl">
                      {partner.badge_code || partner.name.charAt(0)}
                    </div>
                  )}
                </div>

                
                <div className="mt-auto">
                  <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-3 leading-relaxed">
                    {partner.partner_type}
                  </p>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    {partner.name}
                  </h2>
                  <p className="text-sm text-gray-600 leading-relaxed font-normal">
                    {partner.description}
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