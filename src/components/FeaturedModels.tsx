import { ArrowRight } from 'lucide-react';

const models = [
  {
    id: 1,
    name: 'TUCSON',
    price: '$27,500',
    type: 'SUV',
    image: 'https://images.unsplash.com/photo-1698696898230-1c508f7aa65b?auto=format&fit=crop&q=80&w=800',
    tag: 'Best Seller'
  },
  {
    id: 2,
    name: 'IONIQ 5',
    price: '$41,800',
    type: 'Electric SUV',
    image: 'https://images.unsplash.com/photo-1698696898230-1c508f7aa65b?auto=format&fit=crop&q=80&w=800',
    tag: 'Award Winner'
  },
  {
    id: 3,
    name: 'PALISADE',
    price: '$36,650',
    type: '3-Row SUV',
    image: 'https://images.unsplash.com/photo-1698696898230-1c508f7aa65b?auto=format&fit=crop&q=80&w=800',
    tag: 'Premium'
  },
  {
    id: 4,
    name: 'ELANTRA',
    price: '$21,625',
    type: 'Sedan',
    image: 'https://images.unsplash.com/photo-1698696898230-1c508f7aa65b?auto=format&fit=crop&q=80&w=800',
    tag: 'Efficient'
  },
  {
    id: 5,
    name: 'SANTA FE',
    price: '$33,950',
    type: 'SUV',
    image: 'https://images.unsplash.com/photo-1698696898230-1c508f7aa65b?auto=format&fit=crop&q=80&w=800',
    tag: 'All-New'
  },
  {
    id: 6,
    name: 'KONA Electric',
    price: '$32,675',
    type: 'Electric SUV',
    image: 'https://images.unsplash.com/photo-1698696898230-1c508f7aa65b?auto=format&fit=crop&q=80&w=800',
    tag: 'Compact EV'
  }
];

export default function FeaturedModels() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 mb-12 flex justify-between items-end">
        <div>
          <h2 className="text-[#002C5F] text-4xl font-bold tracking-tight mb-2" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>FEATURED MODELS</h2>
          <p className="text-gray-500 font-medium">Discover the perfect Hyundai for your lifestyle.</p>
        </div>
        <button className="hidden md:flex items-center gap-2 text-[#00AAD2] font-bold hover:text-[#002C5F] transition-colors group">
          View All Vehicles
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="flex overflow-x-auto gap-6 px-6 pb-12 snap-x snap-mandatory hide-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {models.map((model) => (
          <div key={model.id} className="min-w-[320px] md:min-w-[400px] snap-center group cursor-pointer">
            <div className="relative rounded-2xl overflow-hidden bg-gray-100 aspect-[4/3] mb-6">
              <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-[#002C5F] shadow-sm">
                {model.tag}
              </div>
              <img 
                src={model.image} 
                alt={model.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <button className="w-full bg-white text-[#002C5F] py-3 rounded-full font-bold text-sm hover:bg-[#00AAD2] hover:text-white transition-colors">
                  Explore {model.name}
                </button>
              </div>
            </div>
            <div className="flex justify-between items-start px-2">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">{model.type}</p>
                <h3 className="text-2xl font-bold text-[#002C5F]">{model.name}</h3>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500 mb-1">Starting at</p>
                <p className="font-bold text-lg text-[#002C5F]">{model.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
