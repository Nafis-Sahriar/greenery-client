export default function Loading() {
  return (
    <div className="min-h-screen bg-[#f8fbf9] flex flex-col items-center justify-center fixed inset-0 z-[100]">
      
     
      <div className="relative w-20 h-20 sm:w-24 sm:h-24">
        
        <div className="absolute inset-0 rounded-full border-4 border-emerald-100 border-t-emerald-500 animate-spin"></div>
        
  
        <div className="absolute inset-2 bg-white rounded-full shadow-sm overflow-hidden flex items-center justify-center p-1">
          <img 
            src="/greenery-logo.jpeg" 
            alt="Loading GSIT..." 
            className="w-full h-full object-cover rounded-full"
          />
        </div>
      </div>

  
      <p className="mt-8 text-xs font-bold text-emerald-700 uppercase tracking-[0.2em] animate-pulse">
        Loading...
      </p>

    </div>
  );
}