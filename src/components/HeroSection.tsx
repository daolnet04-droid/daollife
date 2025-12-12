import { useEffect, useState } from 'react';

export default function HeroSection() {
  const [timeLeft, setTimeLeft] = useState('06 : 46 : 39');
  const [currentDate, setCurrentDate] = useState('12월 11일');

  // 한국 시간 가져오기 함수
  const getKoreanDate = () => {
    const now = new Date();
    // 한국 시간대 (UTC+9) 계산
    const koreaTime = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Seoul' }));
    const month = koreaTime.getMonth() + 1;
    const day = koreaTime.getDate();
    return `${month}월 ${day}일`;
  };

  // 한국 시간 기준으로 오늘 자정까지 남은 시간 계산
  const getTimeUntilMidnightKST = () => {
    const now = new Date();
    // 한국 시간으로 변환
    const koreaNow = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Seoul' }));
    const koreaEnd = new Date(koreaNow);
    koreaEnd.setHours(23, 59, 59, 999);
    
    const diff = koreaEnd.getTime() - koreaNow.getTime();
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return `${String(hours).padStart(2, '0')} : ${String(minutes).padStart(2, '0')} : ${String(seconds).padStart(2, '0')}`;
  };

  useEffect(() => {
    // 초기 날짜 설정
    setCurrentDate(getKoreanDate());

    // 날짜 업데이트 (자정에 날짜가 바뀔 수 있으므로 매 분마다 체크)
    const dateTimer = setInterval(() => {
      setCurrentDate(getKoreanDate());
    }, 60000); // 1분마다 체크

    // 한국 시간 기준 카운트다운
    const timer = setInterval(() => {
      setTimeLeft(getTimeUntilMidnightKST());
    }, 1000);
    
    return () => {
      clearInterval(timer);
      clearInterval(dateTimer);
    };
  }, []);

  return (
    <div className="w-full bg-gradient-to-b from-[#1E3A8A] via-[#172554] to-[#1E3A8A] text-white py-10 sm:py-16 px-3 sm:px-4 flex flex-col items-center text-center overflow-hidden relative">
      {/* Dynamic Background Effect */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
      <div className="absolute top-0 left-1/4 w-48 sm:w-96 h-48 sm:h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-[80px] sm:blur-[100px] opacity-30 animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-48 sm:w-96 h-48 sm:h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-[80px] sm:blur-[100px] opacity-30 animate-pulse delay-700"></div>

      {/* Timer Badge */}
      <div className="relative z-10 flex flex-col items-center gap-2 sm:gap-3 bg-white/10 backdrop-blur-md rounded-2xl sm:rounded-full px-4 sm:px-6 py-3 mb-6 sm:mb-10 border border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.2)] animate-fadeSlideIn w-full max-w-sm sm:max-w-none sm:w-auto">
        <span className="font-bold text-sm sm:text-base md:text-lg text-yellow-300 drop-shadow-md">
          ⏰ {currentDate} 선착순 비밀지원금
        </span>
        <div className="bg-black/30 rounded-lg px-4 py-2">
          <span className="font-mono font-black text-2xl sm:text-xl md:text-2xl text-white tracking-widest tabular-nums text-shadow-glow">
            {timeLeft}
          </span>
        </div>
        <span className="font-bold text-sm sm:text-sm md:text-lg text-gray-200">
          남았습니다
        </span>
      </div>

      {/* Main Content */}
      <div className="relative z-10 space-y-4 sm:space-y-6 max-w-4xl mx-auto w-full">
        <p className="text-lg sm:text-xl md:text-3xl font-bold text-blue-200 tracking-tight">
          인터넷 가입 · 교체만 해도
        </p>
        
        <h1 className="flex flex-col items-center justify-center leading-none gap-1 sm:gap-2">
          <div className="flex flex-col items-center gap-1 sm:gap-2 md:gap-4">
             <span className="text-4xl sm:text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-200 to-yellow-500 drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] filter">
               현금 48만원
             </span>
             <span className="text-3xl sm:text-4xl md:text-6xl font-black text-white drop-shadow-lg">
               +
             </span>
             <span className="text-4xl sm:text-5xl md:text-7xl font-black text-[#00FF85] drop-shadow-[0_0_10px_rgba(0,255,133,0.5)]">
               비밀지원금
             </span>
          </div>
          <span className="text-3xl sm:text-4xl md:text-6xl font-black text-white mt-2 sm:mt-4 drop-shadow-xl border-text">
            당일지급!!
          </span>
        </h1>
      </div>

      {/* Additional Benefit Box */}
      <div className="relative z-10 mt-8 sm:mt-12 transform hover:scale-105 transition-transform duration-300 w-full max-w-md sm:max-w-lg md:max-w-xl mx-auto px-2">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl sm:rounded-3xl blur opacity-75"></div>
        <div className="relative bg-[#0f172a] rounded-2xl sm:rounded-3xl p-0.5">
           <div className="bg-[#0f172a] rounded-[18px] sm:rounded-[22px] px-4 sm:px-8 py-6 sm:py-8 md:px-12 md:py-10 flex flex-col items-center border border-white/10">
              <div className="absolute -top-4 sm:-top-5 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-red-500 to-pink-600 text-white font-bold px-4 sm:px-6 py-1.5 sm:py-2 rounded-full shadow-lg text-xs sm:text-sm md:text-base whitespace-nowrap border-2 border-[#0f172a]">
                🎁 추가 혜택 이벤트
              </div>
              
             <div className="w-full flex flex-col items-center text-center gap-3 sm:gap-4 mt-2 sm:mt-0">
                <h3 className="text-base sm:text-xl md:text-3xl font-bold text-gray-200 tracking-wide">
                  인터넷 · TV · 유심 · 렌탈 교체 시
                </h3>
                
                <div className="w-full bg-black/40 rounded-xl py-3 sm:py-4 px-2 sm:px-4 md:px-8 border border-white/10 backdrop-blur-sm">
                   <div className="flex flex-col items-center justify-center gap-1 sm:gap-2">
                      <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-[#FFD700] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] filter whitespace-nowrap">
                        최대 128만원
                      </span>
                      <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-[#FF4040] drop-shadow-[0_0_15px_rgba(255,64,64,0.6)] animate-pulse whitespace-nowrap">
                        현금지급!!
                      </span>
                   </div>
                </div>
             </div>
           </div>
        </div>
      </div>
      
      {/* Decorative Money Emojis */}
      <div className="absolute top-[15%] left-[2%] sm:left-[5%] text-5xl sm:text-7xl md:text-9xl opacity-20 animate-float-slow select-none blur-[2px]">💸</div>
      <div className="absolute bottom-[15%] right-[2%] sm:right-[5%] text-5xl sm:text-7xl md:text-9xl opacity-20 animate-float-delayed select-none blur-[2px]">💰</div>
    </div>
  );
}
