import { RiDoubleQuotesL } from "react-icons/ri";

export default function Foreword() {
  return (
    <section className="py-24 bg-[#f8fbf9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          
          <div className="lg:col-span-5 flex flex-col pt-4">
            
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight tracking-tight mb-10">
              A message from the <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-green-500 to-cyan-500 bg-clip-text text-transparent">
                Founder
              </span>.
            </h2>

            
            <div className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-100 max-w-sm">
              <div className="flex-shrink-0">
                <img
                  src="https://i.ibb.co.com/Z6zT1cLd/sanjid.jpg"
                  alt="Sanjid Shahnoor"
                  className="w-16 h-16 rounded-full object-cover border border-gray-100 p-0.5"
                />
              </div>
              <div className="flex flex-col">
                <h4 className="text-sm font-bold text-gray-900">Sanjid Shahnoor</h4>
                <p className="text-xs text-gray-500 mt-0.5">Founder & Managing Director</p>
                <p className="text-xs text-gray-500">Greenery Energy Solution Ltd</p>
              </div>
            </div>
          </div>

     
          <div className="lg:col-span-7 relative mt-8 lg:mt-0">
            
        
            <div className="absolute -top-6 -left-2 lg:-left-6 text-green-600 bg-[#f8fbf9] px-2 z-10 hidden sm:block">
              <RiDoubleQuotesL className="w-12 h-12" />
            </div>

            <div className="relative bg-white rounded-[2rem] p-8 sm:p-10 lg:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100/80">
              
           
              <RiDoubleQuotesL className="w-10 h-10 text-green-600 mb-6 sm:hidden" />

              <div className="space-y-6 text-[15px] sm:text-base text-gray-600 leading-relaxed font-normal">
                <p>
                  Bangladesh stands at a historic crossroads. As the world pivots toward renewable energy and electric mobility, our nation has the opportunity — and the responsibility — to develop the skilled workforce that will lead this transformation.
                </p>
                <p>
                  The energy transition is not merely a technological challenge; it is a human capital challenge. Bangladesh, with its ambitious <span className="font-bold text-gray-900">40% renewable energy target by 2041</span> and rapidly expanding EV market, needs trained solar PV engineers, EV charging technicians, battery specialists and clean-energy project managers — far more than the market currently supplies.
                </p>
                <p>
                  We invite students, working professionals, and industry partners to join us in building Bangladesh&apos;s green economy — one skilled professional at a time.
                </p>
              </div>

              <div className="mt-8">
                <p className="text-sm font-bold text-gray-900">
                  — Sanjid Shahnoor · Dhaka · May 2026
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}