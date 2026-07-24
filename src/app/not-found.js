import Link from "next/link";
import { FiHome } from "react-icons/fi";

export const metadata = {
  title: "404 - Page Not Found | GSIT",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-[#f8fbf9] flex items-center justify-center">
      <div className="w-[90%] max-w-2xl mx-auto">
        
        <div className="bg-white border border-gray-100 rounded-[2.5rem] p-10 sm:p-16 text-center shadow-[0_8px_40px_rgba(16,185,129,0.04)] relative overflow-hidden">
          
          
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br from-emerald-100 to-cyan-100 rounded-full blur-3xl opacity-40 pointer-events-none"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-gradient-to-tr from-cyan-100 to-emerald-100 rounded-full blur-3xl opacity-40 pointer-events-none"></div>

          <div className="relative z-10">
          
            <h1 className="text-8xl sm:text-9xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 mb-2 tracking-tighter">
              404
            </h1>
            
            
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Page Not Found
            </h2>
            
            
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-10 max-w-sm mx-auto">
              The page you are looking for doesn&apos;t exist, has been moved, or is temporarily unavailable.
            </p>

            
            <Link 
              href="/"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-8 py-3.5 font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all duration-300 hover:brightness-105"
            >
              <FiHome className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
              <span>Return to Homepage</span>
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}