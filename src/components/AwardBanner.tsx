export default function AwardBanner() {
  return (
    <section className="relative w-full">
      {/* Background Image */}
      <div 
        className="relative w-full h-64 md:h-80 lg:h-96 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/award-banner.png)' }}
      >
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40"></div>
        
        {/* Center text overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <div className="mb-3">
            <span className="text-yellow-400 text-5xl md:text-6xl drop-shadow-lg">🏆</span>
          </div>
          <h3 className="text-3xl md:text-5xl font-black text-white drop-shadow-2xl tracking-tight mb-2">
            2025년 최고 회사
          </h3>
          <p className="text-white/90 text-base md:text-lg font-medium drop-shadow-lg">
            고객 만족도 1위 · 신뢰도 1위
          </p>
        </div>
      </div>
    </section>
  );
}

