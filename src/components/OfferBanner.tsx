import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export default function OfferBanner() {
  const [isVisible, setIsVisible] = useState(true);
  const [timeLeft, setTimeLeft] = useState({ days: 3, hours: 14, minutes: 22, seconds: 59 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 23; days--; }
        if (days < 0) { clearInterval(timer); return { days: 0, hours: 0, minutes: 0, seconds: 0 }; }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="bg-[#002C5F] text-white px-4 py-3 relative z-50">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4 text-sm font-medium">
        <div className="flex items-center gap-2">
          <span className="bg-[#FF6B35] text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">Limited Time</span>
          <span>0% APR for 60 months on select models.</span>
        </div>
        <div className="flex items-center gap-3 bg-white/10 px-3 py-1.5 rounded-full">
          <span>Offer ends in:</span>
          <div className="flex items-center gap-1 font-mono text-[#00AAD2] font-bold">
            <span>{timeLeft.days}d</span>:
            <span>{timeLeft.hours.toString().padStart(2, '0')}h</span>:
            <span>{timeLeft.minutes.toString().padStart(2, '0')}m</span>:
            <span>{timeLeft.seconds.toString().padStart(2, '0')}s</span>
          </div>
        </div>
        <button className="underline hover:text-[#00AAD2] transition-colors">Explore Finance Offers</button>
      </div>
      <button 
        onClick={() => setIsVisible(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"
      >
        <X size={18} />
      </button>
    </div>
  );
}
