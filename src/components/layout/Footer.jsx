import Link from "next/link";
import { 
  FiFacebook, 
  FiInstagram, 
  FiLinkedin, 
  FiYoutube, 
  FiMail, 
  FiPhone, 
  FiMapPin 
} from "react-icons/fi";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1A14] text-gray-300 border-t border-white/5 pt-16 sm:pt-20 pb-8 selection:bg-emerald-500 selection:text-black">
      <div className="w-[90%] max-w-7xl mx-auto">
        
     
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-16">
          
          
          <div className="flex flex-col">
            <Link href="/" className="flex items-center gap-3 mb-6 inline-block">
              <img 
                src="/greenery-logo.jpeg" 
                alt="GSIT Logo" 
                className="w-20 h-20 rounded-full object-cover border border-white/10 shadow-sm"
              />
              <div className="mt-2 pt-2">
                <span className="text-3xl font-bold bg-linear-to-r  from-emerald-400 to-cyan-500 bg-clip-text text-transparent ">
                GSIT
              </span>
              </div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-8 max-w-xs">
              Bangladesh&apos;s premier institute for green energy education, empowering the next generation of engineers, entrepreneurs, and technicians.
            </p>
            
            
            <div className="flex items-center gap-4">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="w-10 h-10 rounded-full bg-[#12241C] border border-white/5 flex items-center justify-center text-gray-400 hover:text-emerald-400 hover:border-emerald-500/30 hover:bg-[#162D23] transition-all duration-300">
                <FiFacebook className="w-4 h-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-full bg-[#12241C] border border-white/5 flex items-center justify-center text-gray-400 hover:text-emerald-400 hover:border-emerald-500/30 hover:bg-[#162D23] transition-all duration-300">
                <FiInstagram className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-full bg-[#12241C] border border-white/5 flex items-center justify-center text-gray-400 hover:text-emerald-400 hover:border-emerald-500/30 hover:bg-[#162D23] transition-all duration-300">
                <FiLinkedin className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="w-10 h-10 rounded-full bg-[#12241C] border border-white/5 flex items-center justify-center text-gray-400 hover:text-emerald-400 hover:border-emerald-500/30 hover:bg-[#162D23] transition-all duration-300">
                <FiYoutube className="w-4 h-4" />
              </a>
            </div>
          </div>

         
          <div>
            <h3 className="text-white font-bold mb-6 tracking-wide">Academics</h3>
            <ul className="space-y-3.5">
              <li><Link href="/flagship-program" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">14-Day Flagship Program</Link></li>
              <li><Link href="/curriculum" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">Core Curriculum</Link></li>
              <li><Link href="/future-courses/short-certifications" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">Short Certifications</Link></li>
              <li><Link href="/future-courses/professional-diplomas" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">Professional Diplomas</Link></li>
              <li><Link href="/career" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">Career Pathways</Link></li>
            </ul>
          </div>

          
          <div>
            <h3 className="text-white font-bold mb-6 tracking-wide">The Institute</h3>
            <ul className="space-y-3.5">
              <li><Link href="/about/administration" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">About GSIT</Link></li>
              <li><Link href="/our-strength#infrastructure" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">Campus Infrastructure</Link></li>
              <li><Link href="/partners" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">Industry Collaboration</Link></li>
              <li><Link href="/testimonials" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">Student Testimonials</Link></li>
              <li><Link href="/faq" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">Frequently Asked Questions</Link></li>
            </ul>
          </div>

          
          <div>
            <h3 className="text-white font-bold mb-6 tracking-wide">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FiMapPin className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-400 leading-relaxed">
                  Daffodil International University,<br />
                  Daffodil Smart City, Ashulia,<br />
                  Savar, Dhaka
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <a href="tel:+8801847334786" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">
                  +880 1847-334786
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <a href="mailto:greenery.institute@gmail.com" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">
                  greenery.institute@gmail.com
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <Link 
                href="/enroll" 
                className="inline-block px-6 py-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-sm font-semibold hover:bg-emerald-500 hover:text-white transition-all duration-300"
              >
                Enroll Now
              </Link>
            </div>
          </div>

        </div>

       
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            &copy; {currentYear} Greenery Institute of Science & Technology. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="text-xs text-gray-500 hover:text-emerald-400 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-xs text-gray-500 hover:text-emerald-400 transition-colors">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}