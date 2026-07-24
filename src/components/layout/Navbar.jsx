"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BsArrowRight } from "react-icons/bs";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState(null);
  const pathname = usePathname();

  
  const closeMenu = () => {
    setIsMobileMenuOpen(false);
    setActiveAccordion(null);
  };

  const toggleAccordion = (name) => {
    setActiveAccordion(activeAccordion === name ? null : name);
  };

  const isActive = (path) => pathname === path 
    ? "text-green-600 font-medium" 
    : "text-gray-600 font-medium hover:text-green-600 transition-colors duration-200";

  return (
    <nav className="fixed top-3 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50 bg-white/90 backdrop-blur-md border border-gray-200/50 shadow-md shadow-black/5 rounded-full transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-5 lg:px-6">
        <div className="flex justify-between items-center h-14">
          
          
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center gap-2" onClick={closeMenu}>
              <img 
                src="/greenery-logo.jpeg" 
                alt="GSIT Logo" 
                className="w-8 h-8 rounded-full object-cover border border-gray-100 shadow-sm"
              />
              <span className="text-xl font-bold bg-gradient-to-r from-green-600 to-cyan-900 bg-clip-text text-transparent tracking-tight">
                GSIT
              </span>
            </Link>
          </div>

         
          <div className="hidden md:flex space-x-8 items-center text-sm">
            <Link href="/" className={isActive("/")}>Home</Link>
            <Link href="/flagship-program" className={isActive("/flagship-program")}>
              Flagship Program
            </Link>

            
            <div className="group relative">
              <Link href="/about/administration" className={`py-5 ${isActive("/about/administration")}`}>
                About
              </Link>
              <div className="absolute hidden group-hover:block top-full left-0 mt-2 bg-white/90 backdrop-blur-md shadow-md shadow-black/5 border border-gray-200/50 w-56 rounded-2xl p-2 transition-all">
               <Link href="/about/administration" className="block px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-green-600 transition-colors">Administration</Link>
                <Link href="/about/origin-story" className="block px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-green-600 transition-colors">Origin Story</Link>
                {/* <Link href="/about/mission-vision" className="block px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-green-600 transition-colors">Mission & Vision</Link> */}
                {/* <Link href="/about/progress" className="block px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-green-600 transition-colors">Progress</Link> */}
                {/* <Link href="/about/photo-gallery" className="block px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-green-600 transition-colors">Photo Gallery</Link> */}
              </div>
            </div>

            
            <div className="group relative">
              <Link href="/future-courses" className={`py-5 ${isActive("/future-courses")}`}>
                 Courses
              </Link>
              <div className="absolute hidden group-hover:block top-full left-0 mt-2 bg-white/90 backdrop-blur-md shadow-md shadow-black/5 border border-gray-200/50 w-56 rounded-2xl p-2 transition-all">
                <Link href="/future-courses/short-certifications" className="block px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-green-600 transition-colors">Short Certifications</Link>
                <Link href="/future-courses/professional-diplomas" className="block px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-green-600 transition-colors">Professional Diplomas</Link>
                <Link href="/future-courses/advanced-programs" className="block px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-green-600 transition-colors">Advanced Programs</Link>
                <Link href="/future-courses/blended-learning" className="block px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-green-600 transition-colors">Blended Learning</Link>
              </div>
            </div>

       
            <div className="group relative">
              <Link href="/our-strength" className={`py-5 ${isActive("/our-strength")}`}>
                Our Strength
              </Link>
              <div className="absolute hidden group-hover:block top-full left-0 mt-2 bg-white/90 backdrop-blur-md shadow-md shadow-black/5 border border-gray-200/50 w-56 rounded-2xl p-2 transition-all">
                <Link href="/our-strength#infrastructure" className="block px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-green-600 transition-colors">Infrastructure</Link>
                <Link href="/testimonials" className="block px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-green-600 transition-colors">Testimonials</Link>
                <Link href="/partners" className="block px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-green-600 transition-colors">Industry Collaboration</Link>
                <Link href="/our-strength#market-landscape" className="block px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-green-600 transition-colors">Market Landscape</Link>
                <Link href="/our-strength#governance" className="block px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-green-600 transition-colors">Governance</Link>
                <Link href="/our-strength#sustainability" className="block px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-green-600 transition-colors">Sustainability</Link>
                <Link href="/our-strength#development-roadmap" className="block px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-green-600 transition-colors">Development Roadmap</Link>
                <Link href="/our-strength#technical-glossary" className="block px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-green-600 transition-colors">Technical Glossary</Link>
              </div>
            </div>

            <Link href="/curriculum" className={isActive("/curriculum")}>Curriculum</Link>
            <Link href="/career" className={isActive("/career")}>Career</Link>
            <Link href="/faq" className={isActive("/faq")}>FAQ</Link>
          </div>

          
          <div className="hidden md:flex">
            <Link 
              href="/enroll" 
              className="bg-linear-to-r hover:scale-102 from-green-600 flex items-center gap-2 to-cyan-900 text-white text-sm font-medium px-6 py-2 rounded-full hover:from-green-600 hover:to-cyan-900 transition-all duration-300 shadow-sm hover:shadow"
            >
              Enroll Now <BsArrowRight></BsArrowRight>
            </Link>
          </div>

        
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-600 focus:outline-none">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border border-gray-200/50 shadow-lg shadow-black/5 rounded-3xl mt-2 pb-4 absolute w-full overflow-hidden">
          <div className="px-4 pt-3 pb-2 space-y-1">
            <Link href="/" onClick={closeMenu} className="block px-3 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-green-600 transition-colors">Home</Link>

           
            <div>
              <button 
                onClick={() => toggleAccordion('about')}
                className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-green-600 transition-colors flex justify-between items-center"
              >
                About 
                <span className="text-gray-400 text-lg leading-none">{activeAccordion === 'about' ? '-' : '+'}</span>
              </button>
              {activeAccordion === 'about' && (
                <div className="pl-6 space-y-1 bg-gray-50/50 py-1.5 rounded-xl mt-1">
                    <Link href="/about/administration" onClick={closeMenu} className="block px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-white hover:text-green-600 transition-colors">Administration</Link>
                  <Link href="/about/origin-story" onClick={closeMenu} className="block px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-white hover:text-green-600 transition-colors">Origin Story</Link>
                  {/* <Link href="/about/mission-vision" onClick={closeMenu} className="block px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-white hover:text-green-600 transition-colors">Mission & Vision</Link> */}
                  {/* <Link href="/about/progress" onClick={closeMenu} className="block px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-white hover:text-green-600 transition-colors">Progress</Link> */}
                  {/* <Link href="/about/photo-gallery" onClick={closeMenu} className="block px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-white hover:text-green-600 transition-colors">Photo Gallery</Link> */}
                </div>
              )}
            </div>
            
         
            <div>
              <button 
                onClick={() => toggleAccordion('courses')}
                className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-green-600 transition-colors flex justify-between items-center"
              >
                Courses 
                <span className="text-gray-400 text-lg leading-none">{activeAccordion === 'courses' ? '-' : '+'}</span>
              </button>
              {activeAccordion === 'courses' && (
                <div className="pl-6 space-y-1 bg-gray-50/50 py-1.5 rounded-xl mt-1">
                  <Link href="/future-courses" onClick={closeMenu} className="block px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-white hover:text-green-600 transition-colors">Overview</Link>
                  <Link href="/future-courses/short-certifications" onClick={closeMenu} className="block px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-white hover:text-green-600 transition-colors">Short Certifications</Link>
                  <Link href="/future-courses/professional-diplomas" onClick={closeMenu} className="block px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-white hover:text-green-600 transition-colors">Professional Diplomas</Link>
                  <Link href="/future-courses/advanced-programs" onClick={closeMenu} className="block px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-white hover:text-green-600 transition-colors">Advanced Programs</Link>
                  <Link href="/future-courses/blended-learning" onClick={closeMenu} className="block px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-white hover:text-green-600 transition-colors">Blended Learning</Link>
                </div>
              )}
            </div>

            {/* Mobile Accordion: Our Strength */}
            <div>
              <button 
                onClick={() => toggleAccordion('strength')}
                className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-green-600 transition-colors flex justify-between items-center"
              >
                Our Strength 
                <span className="text-gray-400 text-lg leading-none">{activeAccordion === 'strength' ? '-' : '+'}</span>
              </button>
              {activeAccordion === 'strength' && (
                <div className="pl-6 space-y-1 bg-gray-50/50 py-1.5 rounded-xl mt-1">
                  <Link href="/our-strength" onClick={closeMenu} className="block px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-white hover:text-green-600 transition-colors">Overview</Link>
                  <Link href="/our-strength#infrastructure" onClick={closeMenu} className="block px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-white hover:text-green-600 transition-colors">Infrastructure</Link>
                  <Link href="/testimonials" onClick={closeMenu} className="block px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-white hover:text-green-600 transition-colors">Testimonials</Link>
                  <Link href="/partners" onClick={closeMenu} className="block px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-white hover:text-green-600 transition-colors">Industry Collaboration</Link>
                  <Link href="/our-strength#market-landscape" onClick={closeMenu} className="block px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-white hover:text-green-600 transition-colors">Market Landscape</Link>
                  <Link href="/our-strength#governance" onClick={closeMenu} className="block px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-white hover:text-green-600 transition-colors">Governance</Link>
                  <Link href="/our-strength#sustainability" onClick={closeMenu} className="block px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-white hover:text-green-600 transition-colors">Sustainability</Link>
                  <Link href="/our-strength#development-roadmap" onClick={closeMenu} className="block px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-white hover:text-green-600 transition-colors">Development Roadmap</Link>
                  <Link href="/our-strength#technical-glossary" onClick={closeMenu} className="block px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-white hover:text-green-600 transition-colors">Technical Glossary</Link>
                </div>
              )}
            </div>

            <Link href="/curriculum" onClick={closeMenu} className="block px-3 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-green-600 transition-colors">Curriculum</Link>
            <Link href="/faq" onClick={closeMenu} className="block px-3 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-green-600 transition-colors">FAQ</Link>
            
            {/* Mobile CTA Button */}
            <div className="mt-4 px-3 pt-2">
               <Link 
                  href="/flagship-program" 
                  onClick={closeMenu}
                  className="block w-full text-center bg-gradient-to-r from-green-600 to-cyan-900 text-white px-6 py-2.5 rounded-xl hover:from-green-600 hover:to-cyan-600 transition-all duration-300 shadow-sm text-sm font-medium"
                >
                  Enroll Now
                </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}