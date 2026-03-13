export default function TrustBar() {
  const awards = [
    { name: "J.D. Power", title: "Highest Ranked Brand", year: "2024" },
    { name: "IIHS", title: "Top Safety Pick+", year: "2024" },
    { name: "Consumer Reports", title: "Top Brand", year: "2023" },
    { name: "Edmunds", title: "Top Rated EV", year: "2024" },
    { name: "MotorTrend", title: "SUV of the Year", year: "2024" },
    { name: "Kelley Blue Book", title: "Best Buy Award", year: "2024" },
  ];

  return (
    <section className="bg-gray-50 py-12 border-y border-gray-200 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 mb-8 text-center">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Recognized for Excellence</h3>
      </div>
      
      <div className="relative flex overflow-x-hidden group">
        <div className="animate-marquee flex whitespace-nowrap gap-16 px-8">
          {awards.map((award, i) => (
            <div key={i} className="flex flex-col items-center justify-center min-w-[200px] opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
              <div className="h-12 w-32 bg-gray-200 rounded-md mb-3 flex items-center justify-center text-gray-400 font-bold text-xl">
                {award.name}
              </div>
              <p className="text-sm font-bold text-[#002C5F]">{award.title}</p>
              <p className="text-xs text-gray-500">{award.year}</p>
            </div>
          ))}
        </div>
        <div className="animate-marquee flex whitespace-nowrap gap-16 px-8 absolute top-0">
          {awards.map((award, i) => (
            <div key={`clone-${i}`} className="flex flex-col items-center justify-center min-w-[200px] opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
              <div className="h-12 w-32 bg-gray-200 rounded-md mb-3 flex items-center justify-center text-gray-400 font-bold text-xl">
                {award.name}
              </div>
              <p className="text-sm font-bold text-[#002C5F]">{award.title}</p>
              <p className="text-xs text-gray-500">{award.year}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
