import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#002C5F] text-white pt-24 pb-12">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Brand */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold tracking-tighter mb-6">HYUNDAI</h2>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm mb-8">
              We are driven by a singular vision: Progress for Humanity. We believe mobility is a fundamental human right, and we're committed to making it accessible, sustainable, and enjoyable for everyone.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#00AAD2] transition-colors"><Facebook size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#00AAD2] transition-colors"><Twitter size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#00AAD2] transition-colors"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#00AAD2] transition-colors"><Youtube size={18} /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold mb-6 text-sm tracking-wider uppercase">Vehicles</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#" className="hover:text-[#00AAD2] transition-colors">SUVs</a></li>
              <li><a href="#" className="hover:text-[#00AAD2] transition-colors">Electric & Hybrid</a></li>
              <li><a href="#" className="hover:text-[#00AAD2] transition-colors">Sedans</a></li>
              <li><a href="#" className="hover:text-[#00AAD2] transition-colors">Performance</a></li>
              <li><a href="#" className="hover:text-[#00AAD2] transition-colors">Future Vehicles</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm tracking-wider uppercase">Shopping Tools</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#" className="hover:text-[#00AAD2] transition-colors">Build & Price</a></li>
              <li><a href="#" className="hover:text-[#00AAD2] transition-colors">Search Inventory</a></li>
              <li><a href="#" className="hover:text-[#00AAD2] transition-colors">Offers & Promos</a></li>
              <li><a href="#" className="hover:text-[#00AAD2] transition-colors">Payment Calculator</a></li>
              <li><a href="#" className="hover:text-[#00AAD2] transition-colors">Find a Dealer</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm tracking-wider uppercase">Owners</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#" className="hover:text-[#00AAD2] transition-colors">MyHyundai</a></li>
              <li><a href="#" className="hover:text-[#00AAD2] transition-colors">Blue Link</a></li>
              <li><a href="#" className="hover:text-[#00AAD2] transition-colors">Warranty</a></li>
              <li><a href="#" className="hover:text-[#00AAD2] transition-colors">Maintenance</a></li>
              <li><a href="#" className="hover:text-[#00AAD2] transition-colors">Recalls</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>&copy; {new Date().getFullYear()} Hyundai Motor America. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-white transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
