import { FiAlertCircle } from "react-icons/fi";
import { getFAQs } from "@/lib/api/ServerFetch";
import FaqDropdowns from "@/components/faq/FaqDropdowns";
import FaqContactForm from "@/components/faq/FaqContactForm";

export const dynamic = 'force-dynamic';

export const metadata = {
  title: "FAQ | GSIT",
  description: "Everything you need to know before enrolling in Greenery Institute.",
};

export default async function FaqPage() {
  let faqs = [];
  let hasError = false;

  try {
    faqs = await getFAQs();
  } catch (error) {
    console.error("Failed to fetch FAQs:", error);
    hasError = true;
  }

  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#f8fbf9]">
      <div className="w-[90%] max-w-7xl mx-auto">
        
     
        <div className="max-w-3xl mb-12 lg:mb-16">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-gradient-to-r from-emerald-50 to-cyan-50 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-emerald-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500" />
           Frequently Asked Questions
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-900 leading-[1.15] tracking-tight">
            Everything you need to <br className="hidden sm:block" />
            know <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">before enrolling.</span>
          </h1>
        </div>

     
        {hasError || !faqs?.length ? (
          <div className="bg-white border border-gray-100 rounded-[2.5rem] p-10 text-center shadow-sm max-w-2xl mx-auto mb-20">
            <div className="w-16 h-16 mx-auto bg-emerald-50 rounded-full border border-emerald-100 flex items-center justify-center mb-6">
              <FiAlertCircle className="w-6 h-6 text-emerald-500" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">FAQs Currently Unavailable</h3>
            <p className="text-gray-500 mb-2">We are having trouble loading our frequently asked questions.</p>
            <p className="text-sm text-emerald-600 font-medium">Please use the contact form below to reach out directly.</p>
          </div>
        ) : (
          <FaqDropdowns faqs={faqs} />
        )}

       
        <FaqContactForm />

      </div>
    </div>
  );
}