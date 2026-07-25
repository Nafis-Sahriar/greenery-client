import { getGalleryImages } from "@/lib/api/ServerFetch";
import { FiAlertCircle, FiImage } from "react-icons/fi";
export const dynamic = 'force-dynamic';

export const metadata = {
  title: "Photo Gallery | GSIT",
  description: "Explore the campus, facilities, and events at Greenery Institute of Science & Technology.",
};

export default async function PhotoGalleryPage() {
  let galleryData = [];
  let hasError = false;

  try {
    galleryData = await getGalleryImages();
    
    if (galleryData?.length) {
      galleryData.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    }
  } catch (error) {
    console.error("Failed to fetch gallery:", error);
    hasError = true;
  }

  return (
    <div className="min-h-screen pt-28 sm:pt-32 pb-20 sm:pb-24 bg-[#f8fbf9]">
      <div className="w-[90%] max-w-7xl mx-auto">
        
      
        <div className="mb-12 sm:mb-16 max-w-3xl">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-linear-to-r from-emerald-50 to-cyan-50 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-emerald-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-linear-to-r from-emerald-500 to-cyan-500" />
            GSIT Photo Gallery
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-900 leading-[1.15] tracking-tight mb-4">
            A glimpse inside{" "}
            <span className="bg-linear-to-r from-emerald-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
              our ecosystem.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-normal">
            Explore our state-of-the-art labs, campus life, and the hands-on training environments shaping the next generation of engineers.
          </p>
        </div>

       
        {hasError || !galleryData?.length ? (
          <div className="bg-white border border-gray-100 rounded-[2.5rem] p-10 text-center shadow-sm max-w-2xl mx-auto">
            <div className="w-16 h-16 mx-auto bg-emerald-50 rounded-full border border-emerald-100 flex items-center justify-center mb-6">
              <FiAlertCircle className="w-6 h-6 text-emerald-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Gallery Unavailable</h3>
            <p className="text-gray-500">We are currently unable to load the image gallery. Please check back later.</p>
          </div>
        ) : (
          
         
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {galleryData.map((item) => (
              <div 
                key={item.id} 
                className="group relative h-72 sm:h-80 md:h-96 rounded-3xl overflow-hidden bg-gray-100 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500"
              >
           
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

               
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                
                <div className="absolute inset-0 p-6 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  
               
                  {item.category && (
                    <span className="w-fit mb-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-500/20 backdrop-blur-md border border-emerald-400/30 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                      <FiImage className="w-3 h-3" />
                      {item.category}
                    </span>
                  )}
         
                  <h3 className="text-xl font-bold text-white leading-tight mb-1">
                    {item.title}
                  </h3>
                  
            
                  {item.description && (
                    <p className="text-sm text-gray-300 line-clamp-2">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}