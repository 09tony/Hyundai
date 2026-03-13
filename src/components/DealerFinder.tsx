import { MapPin, Search, ArrowRight } from 'lucide-react';

export default function DealerFinder() {
  return (
    <section className="py-24 bg-gray-50 border-t border-gray-200">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">
          
          {/* Left Content */}
          <div className="p-12 md:w-1/2 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00AAD2]/10 text-[#00AAD2] text-xs font-bold tracking-widest uppercase mb-6 w-max">
              <MapPin size={14} />
              <span>Local Dealers</span>
            </div>
            <h2 className="text-[#002C5F] text-4xl font-bold tracking-tight mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>FIND A DEALER NEAR YOU</h2>
            <p className="text-gray-500 font-medium mb-8 max-w-md">
              Ready for a test drive? Enter your zip code to find the closest Hyundai dealership and view their current inventory.
            </p>
            
            <form className="flex gap-2 max-w-md relative" onSubmit={(e) => e.preventDefault()}>
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Enter Zip Code or City" 
                  className="w-full bg-gray-50 border border-gray-200 rounded-full py-4 pl-12 pr-4 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#00AAD2]/50 focus:border-[#00AAD2] transition-all"
                />
              </div>
              <button type="submit" className="bg-[#002C5F] text-white px-8 py-4 rounded-full font-bold hover:bg-[#00AAD2] transition-colors shadow-md flex items-center justify-center">
                Search
              </button>
            </form>

            <div className="mt-8 flex items-center gap-4 text-sm font-bold text-[#00AAD2] cursor-pointer hover:text-[#002C5F] transition-colors w-max group">
              <span>Use my current location</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Right Map Image */}
          <div className="md:w-1/2 bg-gray-200 relative min-h-[400px]">
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000" 
              alt="Map" 
              className="w-full h-full object-cover opacity-80"
            />
            {/* Fake Map Pins */}
            <div className="absolute top-1/3 left-1/3 w-12 h-12 bg-[#002C5F] text-white rounded-full flex items-center justify-center shadow-xl border-4 border-white transform -translate-x-1/2 -translate-y-1/2 animate-bounce">
              <MapPin size={20} />
            </div>
            <div className="absolute top-1/2 right-1/4 w-10 h-10 bg-[#00AAD2] text-white rounded-full flex items-center justify-center shadow-xl border-4 border-white transform -translate-x-1/2 -translate-y-1/2">
              <MapPin size={16} />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
