import { useEffect, useState } from 'react';

export default function BenefitCardsSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const cards = [
    { 
      title: "현금\n당일 입금", 
      bg: "bg-white", 
      highlight: false,
      delay: 100,
      icon: "💰"
    },
    { 
      title: "전국 어디든\n당일 설치", 
      bg: "bg-white", 
      highlight: false,
      delay: 300,
      icon: "🚛"
    },
    { 
      title: "전국\n최저가 보장", 
      bg: "bg-[#FFF9C4]", // Lighter yellow for better text contrast
      highlight: true,
      delay: 500,
      icon: "🛡️"
    },
  ];

  return (
    <div className="w-full bg-gradient-to-b from-blue-50 to-white pt-8 sm:pt-10 pb-16 sm:pb-24 -mt-2 relative z-0 overflow-hidden">
      <div className="max-w-4xl mx-auto px-3 sm:px-4 relative">
        
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-5 sm:left-10 w-24 sm:w-32 h-24 sm:h-32 bg-yellow-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-5 sm:right-10 w-32 sm:w-40 h-32 sm:h-40 bg-blue-200/20 rounded-full blur-3xl"></div>

        {/* Header with 3D Coin Decorations */}
        <div className="flex flex-col items-center justify-center mb-8 sm:mb-12 relative px-2">
           
           <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-[#1e293b] relative z-10 flex flex-col items-center gap-1 sm:gap-2 md:gap-4 tracking-tight drop-shadow-sm text-center">
             <span className="text-[#FF4500] drop-shadow-md">선착순</span> 
             <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#1e293b] to-[#334155]">비밀 지원금 추가지급</span>
           </h2>
           
           {/* 3D Coins Stack (Right) */}
           <div className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-20 items-end filter drop-shadow-xl">
              <div className="w-16 h-16 bg-gradient-to-b from-[#FFD700] to-[#FDB931] rounded-full border-[3px] border-[#FFF176] flex items-center justify-center text-white font-black text-2xl z-20 relative">
                <span className="drop-shadow-md">₩</span>
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/40 to-transparent"></div>
              </div>
              <div className="w-16 h-16 bg-gradient-to-b from-[#FFD700] to-[#FDB931] rounded-full border-[3px] border-[#FFF176] -ml-12 mb-3 z-10"></div>
              <div className="w-16 h-16 bg-gradient-to-b from-[#FFD700] to-[#FDB931] rounded-full border-[3px] border-[#FFF176] -ml-12 mb-6 z-0"></div>
           </div>

           {/* 3D Coins Stack (Left) */}
           <div className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-20 flex-col items-end gap-2 opacity-90 filter drop-shadow-lg">
               <div className="w-12 h-4 bg-gradient-to-r from-[#FDB931] to-[#FFD700] rounded-full"></div>
               <div className="w-14 h-4 bg-gradient-to-r from-[#FDB931] to-[#FFD700] rounded-full"></div>
               <div className="w-10 h-4 bg-gradient-to-r from-[#FDB931] to-[#FFD700] rounded-full"></div>
           </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 md:gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className={`relative rounded-xl sm:rounded-2xl p-3 sm:p-6 h-28 sm:h-40 flex flex-col items-center justify-center text-center shadow-[0_10px_30px_rgba(0,0,0,0.08)] transform transition-all duration-700 ease-out border border-white/50 backdrop-blur-sm group hover:-translate-y-1
                ${card.bg}
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
              `}
              style={{ transitionDelay: `${card.delay}ms` }}
            >
              {/* Shimmer Effect */}
              <div 
                className="absolute inset-0 -skew-x-12 overflow-hidden pointer-events-none rounded-xl sm:rounded-2xl"
              >
                 <div 
                   className="absolute inset-0 w-[200%] h-full bg-gradient-to-r from-transparent via-white/60 to-transparent animate-[shimmer_2s_infinite]"
                   style={{ animationDelay: `${index * 0.5}s` }}
                 ></div>
              </div>

              {/* Card Content */}
              <div className="text-2xl sm:text-4xl mb-1 sm:mb-3 transform group-hover:scale-110 transition-transform duration-300">
                {card.icon}
              </div>
              <h3 className={`text-sm sm:text-2xl md:text-3xl font-black whitespace-pre-line leading-tight tracking-tight
                ${card.highlight ? 'text-[#B45309]' : 'text-[#1e293b]'}
              `}>
                {card.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
