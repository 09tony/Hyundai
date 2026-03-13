import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    location: "Austin, TX",
    model: "2024 IONIQ 5",
    text: "Switching to electric was daunting, but the IONIQ 5 made it seamless. The fast charging is a game-changer for road trips, and the interior space is incredible.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: 2,
    name: "Michael Chen",
    location: "Seattle, WA",
    model: "2024 PALISADE",
    text: "With three kids, we needed space without sacrificing style. The Palisade delivers on every front. The safety features give me peace of mind every time we drive.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    location: "Miami, FL",
    model: "2024 TUCSON Hybrid",
    text: "I love the bold design and the fuel efficiency is unmatched in its class. The tech inside feels like it's from the future. Best car I've ever owned.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
  }
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-[#002C5F] text-4xl font-bold tracking-tight mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>OWNER STORIES</h2>
          <p className="text-gray-500 font-medium max-w-2xl mx-auto">Don't just take our word for it. Hear from real Hyundai owners across the country.</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Carousel Container */}
          <div className="overflow-hidden rounded-3xl bg-gray-50 border border-gray-100 shadow-sm relative">
            <Quote className="absolute top-8 left-8 text-[#00AAD2]/20" size={80} />
            
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {testimonials.map((t) => (
                <div key={t.id} className="w-full flex-shrink-0 p-12 md:p-16 flex flex-col items-center text-center">
                  <div className="flex gap-1 mb-6">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="text-[#FF6B35] fill-[#FF6B35]" size={20} />
                    ))}
                  </div>
                  <p className="text-xl md:text-2xl text-[#002C5F] font-medium leading-relaxed mb-8 relative z-10">"{t.text}"</p>
                  <div className="flex flex-col items-center">
                    <img src={t.image} alt={t.name} className="w-16 h-16 rounded-full object-cover mb-4 border-2 border-white shadow-md" />
                    <h4 className="font-bold text-[#002C5F]">{t.name}</h4>
                    <p className="text-sm text-gray-500">{t.location} • {t.model}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <button 
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 bg-white text-[#002C5F] p-3 rounded-full shadow-lg hover:bg-[#00AAD2] hover:text-white transition-colors z-20"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 bg-white text-[#002C5F] p-3 rounded-full shadow-lg hover:bg-[#00AAD2] hover:text-white transition-colors z-20"
          >
            <ChevronRight size={24} />
          </button>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button 
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${i === current ? 'bg-[#00AAD2]' : 'bg-gray-300'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
