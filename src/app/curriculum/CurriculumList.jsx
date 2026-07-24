import { FiCheck } from "react-icons/fi";

export default function CurriculumList({ curriculumData }) {
  return (
    <div className="space-y-12 md:space-y-16">
      {curriculumData.map((item, index) => {
        const isEven = index % 2 === 0;

        return (
          <div
            key={item.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_12px_40px_rgba(16,185,129,0.06)] transition-all duration-300"
          >
         
            <div
              className={`lg:col-span-5 ${
                isEven ? "lg:order-1" : "lg:order-2"
              }`}
            >
              <div className="relative w-full h-64 sm:h-72 lg:h-80 rounded-2xl overflow-hidden bg-gray-100 group">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 via-transparent to-transparent pointer-events-none" />
                
              </div>
            </div>

       
            <div
              className={`lg:col-span-7 flex flex-col justify-center ${
                isEven ? "lg:order-2" : "lg:order-1"
              }`}
            >
              <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 leading-tight mb-3">
                {item.title}
              </h2>

              <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6 font-normal">
                {item.short_description}
              </p>

              <div className="w-full h-px bg-gradient-to-r from-gray-200 via-gray-100 to-transparent mb-6" />

            
              <ul className="space-y-3">
                {item.bullet_points.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100/80 flex items-center justify-center mt-0.5">
                      <FiCheck className="w-3 h-3" strokeWidth={3} />
                    </span>
                    <span className="text-sm text-gray-700 leading-relaxed font-medium">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}