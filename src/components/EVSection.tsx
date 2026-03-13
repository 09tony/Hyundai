import { Battery, Zap, Timer } from 'lucide-react';

export default function EVSection() {
  return (
    <section className="bg-[#002C5F] text-white py-24 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#00AAD2]/20 to-transparent pointer-events-none" />
      
      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00AAD2]/20 border border-[#00AAD2]/40 text-[#00AAD2] text-xs font-bold tracking-widest uppercase mb-6">
              <span>Hyundai Electric</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              THE FUTURE IS <br />
              <span className="text-[#00AAD2]">ELECTRIC</span>
            </h2>
            <p className="text-lg text-white/80 font-light mb-10 max-w-lg leading-relaxed">
              Experience zero emissions without compromise. Our award-winning EV lineup delivers thrilling performance, ultra-fast charging, and visionary design.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm hover:bg-white/10 transition-colors">
                <Battery className="text-[#00AAD2] mb-4" size={32} />
                <p className="text-3xl font-bold mb-1">361<span className="text-lg text-white/60">mi</span></p>
                <p className="text-xs text-white/60 uppercase tracking-wider font-bold">Max Range</p>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm hover:bg-white/10 transition-colors">
                <Timer className="text-[#00AAD2] mb-4" size={32} />
                <p className="text-3xl font-bold mb-1">18<span className="text-lg text-white/60">min</span></p>
                <p className="text-xs text-white/60 uppercase tracking-wider font-bold">10% to 80% Charge</p>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm hover:bg-white/10 transition-colors">
                <Zap className="text-[#00AAD2] mb-4" size={32} />
                <p className="text-3xl font-bold mb-1">320<span className="text-lg text-white/60">hp</span></p>
                <p className="text-xs text-white/60 uppercase tracking-wider font-bold">Max Power</p>
              </div>
            </div>

            <button className="bg-[#00AAD2] text-white hover:bg-white hover:text-[#002C5F] px-8 py-4 rounded-full font-bold text-sm tracking-wide transition-all transform hover:-translate-y-1 shadow-lg shadow-[#00AAD2]/20">
              Explore EV Lineup
            </button>
          </div>

          {/* Right Content - Image Grid */}
          <div className="relative h-[600px] rounded-3xl overflow-hidden group">
            <img 
              src="https://images.unsplash.com/photo-1698696898230-1c508f7aa65b?auto=format&fit=crop&q=80&w=1200" 
              alt="IONIQ Lineup" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#002C5F]/90 via-transparent to-transparent flex items-end p-8">
              <div>
                <h3 className="text-3xl font-bold mb-2">IONIQ 5</h3>
                <p className="text-white/80">Starting at $41,800</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
