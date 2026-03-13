import { Menu, Search, User, MapPin } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <a href="/" className="text-2xl font-bold tracking-tighter text-[#002C5F]">HYUNDAI</a>
          <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-700">
            <a href="#" className="hover:text-[#00AAD2] transition-colors">Vehicles</a>
            <a href="#" className="hover:text-[#00AAD2] transition-colors">Build & Price</a>
            <a href="#" className="hover:text-[#00AAD2] transition-colors">Offers & Finance</a>
            <a href="#" className="hover:text-[#00AAD2] transition-colors">Owners</a>
          </div>
        </div>
        <div className="flex items-center gap-6 text-gray-700">
          <div className="hidden md:flex items-center gap-2 text-sm font-medium hover:text-[#00AAD2] cursor-pointer transition-colors">
            <MapPin size={18} />
            <span>Find a Dealer</span>
          </div>
          <button className="hover:text-[#00AAD2] transition-colors"><Search size={20} /></button>
          <button className="hover:text-[#00AAD2] transition-colors"><User size={20} /></button>
          <button className="lg:hidden hover:text-[#00AAD2] transition-colors"><Menu size={24} /></button>
        </div>
      </div>
    </nav>
  );
}
