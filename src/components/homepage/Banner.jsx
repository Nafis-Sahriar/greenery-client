import Link from "next/link";

export default function Banner() {
  return (
    <div className="relative min-h-[90vh] flex flex-col justify-center items-center text-center pt-24 pb-12 overflow-hidden">
   
      <div className="absolute inset-0 z-0">
        <img
          src="/bannerbg.jpg"
          alt="GSIT Students doing practical solar training"
          className="w-full h-full object-cover"
        />
       
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/85 via-gray-900/75 to-emerald-950/85 mix-blend-multiply"></div>
       
        <div className="absolute bottom-0 left-0 w-full h-[55%] bg-gradient-to-t from-white via-emerald-80/60 via-30% to-transparent"></div>
      </div>

      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center">
        

      
        <h1 className="max-w-5xl font-black leading-[1.05] tracking-tight text-center text-white drop-shadow-[0_4px_18px_rgba(0,0,0,.45)]">
          <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
            Greenery Institute
          </span>

          <span className="block mt-2 text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
            of{" "}
            <span className="bg-linear-to-r from-green-300 via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Science & Technology
            </span>
          </span>
        </h1>

       
        <p className="mt-4 text-sm md:text-lg text-gray-200 leading-relaxed max-w-2xl mx-auto font-normal">
          Greenery Institute of Science and Technology is Bangladesh&apos;s first Science & Technology Institute dedicated to
          Solar PV and EV Charging Technology, powered by Greenery Energy
          Solution.
        </p>

       
        <p className="mt-5 text-xs font-medium text-white tracking-[0.15em] uppercase">
          Be Skilled - Get Hired - Build the Future
        </p>

      
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/flagship-program"
            className="bg-gradient-to-r from-green-600 to-cyan-900 text-white text-sm font-medium px-5 py-2.5 rounded-full hover:scale-102 transition-all duration-300 shadow flex items-center gap-2"
          >
            Enroll in 14-Day Program
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              ></path>
            </svg>
          </Link>

          <Link
            href="/curriculum"
            className="bg-gray-800/50 backdrop-blur-sm text-gray-200 border hover:scale-102 border-gray-600/50 hover:bg-gray-700/80 text-sm font-medium px-5 py-2.5 rounded-full transition-colors duration-300"
          >
            See Curriculum
          </Link>
        </div>

        
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4 w-full max-w-3xl">
        
          <div className="bg-gray-800/40 backdrop-blur-md border border-gray-700/50 py-2.5 px-4 rounded-lg shadow-sm text-center sm:text-left">
            <h3 className="text-xl font-medium text-white">14</h3>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider mt-0.5">
              Day Flagship
            </p>
          </div>

          
          <div className="bg-gray-800/40 backdrop-blur-md border border-gray-700/50 py-2.5 px-4 rounded-lg shadow-sm text-center sm:text-left">
            <h3 className="text-xl font-medium text-white">3</h3>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider mt-0.5">
              Vendor Partners
            </p>
          </div>

        
          <div className="bg-gray-800/40 backdrop-blur-md border border-gray-700/50 py-2.5 px-4 rounded-lg shadow-sm text-center sm:text-left">
            <h3 className="text-xl font-medium text-white">10K+</h3>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider mt-0.5">
              Employer Network
            </p>
          </div>

         
          <div className="bg-gray-800/40 backdrop-blur-md border border-gray-700/50 py-2.5 px-4 rounded-lg shadow-sm text-center sm:text-left">
            <h3 className="text-xl font-medium text-white">5,000+</h3>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider mt-0.5">
              Target Grads
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
