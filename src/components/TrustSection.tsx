// Removed unused imports
// Logo Components
const LogoLGUplus = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 30" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M12 5V20H22" stroke="#E6005C" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
    <text x="32" y="22" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="20" fill="#E6005C">LG U+</text>
  </svg>
);

const LogoKT = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 60 30" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <text x="0" y="24" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="28" fill="#000000" letterSpacing="-2">kt</text>
  </svg>
);

const LogoSKB = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <text x="5" y="32" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="36" fill="#183296">B</text>
  </svg>
);


const awards = [
  { 
    id: 1,
    Logo: LogoLGUplus, 
    subtitle: '대표이사', 
    title: '홈 온라인 Gold club', 
    highlightColor: 'text-pink-600'
  },
  { 
    id: 2,
    Logo: LogoSKB, 
    subtitle: '고객본부장', 
    title: '순증 M/S 1위 기여', 
    highlightColor: 'text-blue-800'
  },
  { 
    id: 3,
    Logo: LogoLGUplus, 
    subtitle: '대표이사', 
    title: '홈 상품 우수상', 
    highlightColor: 'text-pink-600'
  },
  { 
    id: 4,
    Logo: LogoKT, 
    subtitle: '대표이사', 
    title: '유선 우수상', 
    highlightColor: 'text-red-600'
  },
  { 
    id: 5,
    Logo: LogoSKB, 
    subtitle: '고객본부장', 
    title: 'SUPEX 대상', 
    highlightColor: 'text-blue-800'
  },
  { 
    id: 6,
    Logo: LogoLGUplus, 
    subtitle: '대표이사', 
    title: '홈/미디어 부문 우수', 
    highlightColor: 'text-pink-600'
  },
];

export default function TrustSection() {
  return (
    <section className="py-16 bg-gray-50 border-t border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-10 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-3 tracking-tight text-gray-900">
          <span className="text-blue-600">100%</span> 책임 보증 직영점
        </h2>
        <p className="text-gray-500 text-lg">
          국내에서 표창을 가장 많이 받았습니다
        </p>
      </div>

      {/* Marquee Container */}
      <div className="relative w-full">
        {/* Gradient Masks for fade effect */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none"></div>

        <div className="flex gap-4 w-max animate-scroll hover:[animation-play-state:paused]">
          {/* First set of cards */}
          {[...awards, ...awards, ...awards, ...awards].map((award, index) => (
            <div
              key={`${award.id}-${index}`}
              className="w-64 bg-white rounded-xl shadow-card border border-gray-100 p-6 flex flex-col justify-center items-start shrink-0 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="h-10 mb-4">
                <award.Logo className="h-full w-auto" />
              </div>
              <div className="text-sm text-gray-400 font-medium mb-1">{award.subtitle}</div>
              <div className="text-base font-bold text-gray-800 leading-tight word-keep-all text-left">
                {award.title}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 px-4">
        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <button className="w-full sm:flex-1 bg-primary text-white py-3.5 px-6 rounded-xl font-bold text-lg hover:bg-primaryDark transition-colors shadow-lg shadow-orange-100 active:scale-[0.98]">
            사은품 혜택 확인하기
          </button>
          <a
            href="tel:1661-9429"
            className="w-full sm:flex-1 bg-gray-800 text-white py-3.5 px-6 rounded-xl font-bold text-lg hover:bg-gray-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-gray-200 active:scale-[0.98]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
            </svg>
            1661-9429
          </a>
        </div>
      </div>
    </section>
  );
}
