import { useEffect, useState } from 'react';

// Mock Data Generator
const generateMockData = () => {
  const carriers = ['SKT', 'KT', 'LG'];
  const names = ['김', '이', '박', '최', '정', '강', '조', '윤', '장', '임', '한', '오', '서', '신', '권', '황', '안', '송', '전', '홍'];
  const products = ['인터넷+TV', '인터넷 단독', '인터넷+TV+유심'];
  
  // Base date
  const now = new Date();
  
  return Array.from({ length: 20 }, (_, i) => {
    // Randomize time slightly within the last 24-48 hours for realism
    const timeOffset = Math.floor(Math.random() * 48 * 60 * 60 * 1000); 
    const date = new Date(now.getTime() - timeOffset);
    
    // Format: MM-DD HH:mm
    const timeStr = `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
    
    const carrier = carriers[Math.floor(Math.random() * carriers.length)];
    const name = names[Math.floor(Math.random() * names.length)] + '**';
    const product = products[Math.floor(Math.random() * products.length)];
    // Most are completed, some pending
    const isCompleted = Math.random() > 0.2; 
    
    return {
      id: i,
      time: timeStr,
      carrier,
      name,
      product,
      status: isCompleted ? '입금 완료' : '입금 대기'
    };
  }).sort((a, b) => (a.time < b.time ? 1 : -1)); // Sort desc by time (mock logic)
};

export default function StatusSection() {
  const [payouts, setPayouts] = useState<any[]>([]);

  useEffect(() => {
    setPayouts(generateMockData());
  }, []);

  return (
    <div className="w-full bg-slate-50 py-12 sm:py-16 md:py-24 px-3 sm:px-4 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#475569 1px, transparent 1px)', backgroundSize: '32px 32px' }}>
      </div>

      <div className="max-w-5xl mx-auto space-y-8 sm:space-y-12 md:space-y-16 relative z-10">
        
        {/* Status Table */}
        <div className="space-y-6 sm:space-y-8 md:space-y-10">
          <div className="text-center space-y-2 sm:space-y-3 md:space-y-4">
             <span className="text-blue-600 font-bold tracking-wider text-xs sm:text-sm bg-blue-100 px-2 sm:px-3 py-1 rounded-full">REAL-TIME STATUS</span>
             <h2 className="text-xl sm:text-3xl md:text-5xl font-black text-slate-900 px-2">
               인터넷 지원금 <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">실시간 지급 현황</span>
             </h2>
             <p className="text-slate-500 text-sm sm:text-base md:text-lg px-4">
               지금 이 순간에도 많은 고객님들이 혜택을 받고 계십니다.
             </p>
          </div>
          
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-slate-100 overflow-hidden relative">
             {/* Header */}
             <div className="hidden md:grid grid-cols-12 bg-slate-900 text-white p-4 sm:p-5 font-bold text-center text-xs sm:text-sm tracking-wide z-20 relative">
                <div className="col-span-2">일시</div>
                <div className="col-span-2">통신사</div>
                <div className="col-span-2">신청자</div>
                <div className="col-span-4">신청 상품</div>
                <div className="col-span-2">지급 상태</div>
             </div>

             {/* Auto Scrolling Rows Container */}
             <div className="h-[300px] sm:h-[350px] md:h-[400px] overflow-hidden relative">
                <div className="animate-marquee hover:[animation-play-state:paused]">
                   {/* Duplicate data for infinite scroll effect */}
                   {[...payouts, ...payouts].map((item, idx) => (
                     <div key={`${item.id}-${idx}`} className="flex md:grid md:grid-cols-12 p-2 sm:p-3 md:p-5 items-center hover:bg-blue-50/50 transition-colors gap-1 sm:gap-2 md:gap-0 border-b border-slate-50">
                        
                        {/* Mobile View: Single Row */}
                        <div className="flex w-full items-center justify-between md:hidden gap-1 sm:gap-2 text-[9px] sm:text-xs">
                           <span className="text-slate-400 font-mono shrink-0 w-[50px] sm:w-[60px]">{item.time}</span>
                           <span className={`font-black px-1 sm:px-1.5 py-0.5 rounded shrink-0 ${
                                item.carrier === 'SKT' ? 'bg-red-50 text-red-600' :
                                item.carrier === 'KT' ? 'bg-slate-100 text-slate-700' : 
                                'bg-pink-50 text-pink-600'
                              }`}>{item.carrier}</span>
                           <span className="text-slate-900 font-bold shrink-0 min-w-[40px] sm:min-w-[50px] truncate">{item.name}</span>
                           <span className="text-slate-700 font-medium truncate flex-1 min-w-0">{item.product}</span>
                           <div className={`flex items-center gap-0.5 sm:gap-1 px-1.5 sm:px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold shadow-sm shrink-0 ${
                            item.status === '입금 완료' 
                              ? 'bg-yellow-100 text-yellow-800 border border-yellow-200' 
                              : 'bg-slate-100 text-slate-500 border border-slate-200'
                          }`}>
                            {item.status === '입금 완료' && <span className="animate-pulse text-[8px]">●</span>}
                            <span className="whitespace-nowrap">{item.status}</span>
                          </div>
                        </div>
                        
                        {/* Desktop Columns */}
                        <div className="hidden md:block col-span-2 text-slate-500 font-mono text-sm text-center">{item.time}</div>
                        <div className="hidden md:flex col-span-2 justify-center">
                            <span className={`font-black text-sm px-3 py-1 rounded-lg ${
                                item.carrier === 'SKT' ? 'bg-red-50 text-red-600' :
                                item.carrier === 'KT' ? 'bg-slate-100 text-slate-700' : 
                                'bg-pink-50 text-pink-600'
                              }`}>
                              {item.carrier}
                            </span>
                        </div>
                        <div className="hidden md:block col-span-2 text-slate-900 font-bold text-center">{item.name}</div>
                        <div className="hidden md:block col-span-4 text-slate-700 font-medium text-center">{item.product}</div>
                        <div className="hidden md:flex col-span-2 justify-center">
                          <div className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold shadow-sm ${
                            item.status === '입금 완료' 
                              ? 'bg-yellow-100 text-yellow-800 border border-yellow-200' 
                              : 'bg-slate-100 text-slate-500 border border-slate-200'
                          }`}>
                            {item.status === '입금 완료' && <span className="animate-pulse">●</span>}
                            {item.status}
                          </div>
                        </div>
                     </div>
                   ))}
                </div>
                
                {/* Gradient Masks for smooth fade out */}
                <div className="absolute top-0 left-0 w-full h-6 sm:h-8 bg-gradient-to-b from-white to-transparent pointer-events-none z-10 md:hidden"></div>
                <div className="absolute bottom-0 left-0 w-full h-6 sm:h-8 bg-gradient-to-t from-white to-transparent pointer-events-none z-10"></div>
             </div>
             
             {/* Footer Note */}
             <div className="bg-slate-50 p-2 sm:p-3 text-center text-[10px] sm:text-xs text-slate-400 border-t border-slate-100 relative z-20">
               * 실시간 지급 현황입니다. (개인정보 보호를 위해 일부 마스킹 처리)
             </div>
          </div>
        </div>

        {/* Event Banner */}
        <div className="relative bg-[#1E293B] rounded-2xl sm:rounded-[2.5rem] p-6 sm:p-8 md:p-16 shadow-2xl overflow-hidden group">
           {/* Animated Background Gradients */}
           <div className="absolute top-0 right-0 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-blue-600/20 rounded-full blur-[80px] sm:blur-[120px] -translate-y-1/2 translate-x-1/3 group-hover:bg-blue-600/30 transition-colors duration-700"></div>
           <div className="absolute bottom-0 left-0 w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-indigo-600/20 rounded-full blur-[80px] sm:blur-[100px] translate-y-1/3 -translate-x-1/3 group-hover:bg-indigo-600/30 transition-colors duration-700"></div>

           <div className="relative z-10 flex flex-col items-center gap-6 sm:gap-8 md:gap-16 md:flex-row">
              {/* Icon / Image Area */}
              <div className="relative shrink-0">
                 <div className="w-28 h-28 sm:w-40 sm:h-40 md:w-48 md:h-48 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-[0_20px_50px_rgba(59,130,246,0.5)] animate-float-slow">
                    <span className="text-5xl sm:text-7xl md:text-8xl filter drop-shadow-lg">🎁</span>
                 </div>
                 <div className="absolute -bottom-2 sm:-bottom-4 -right-2 sm:-right-4 bg-white text-slate-900 px-3 sm:px-6 py-1 sm:py-2 rounded-full font-black text-xs sm:text-base shadow-lg border-2 border-slate-100 animate-bounce">
                    선착순!
                 </div>
              </div>

              {/* Text Content */}
              <div className="flex-1 text-center md:text-left space-y-3 sm:space-y-4 md:space-y-6">
                 <h3 className="text-xl sm:text-3xl md:text-5xl font-black text-white leading-tight">
                   <span className="text-blue-400 block mb-1 sm:mb-2 text-sm sm:text-xl md:text-2xl font-bold tracking-widest uppercase">Special Event</span>
                   비밀 지원금 <span className="text-yellow-400">추가 지급!</span>
                 </h3>
                 <p className="text-slate-300 text-sm sm:text-lg md:text-xl font-medium leading-relaxed max-w-xl">
                   상담원과 간단한 통화만 해도<br className="sm:hidden" />
                   <span className="text-white font-bold underline decoration-blue-500 underline-offset-4">현금 48만원</span>은 기본, 
                   <span className="text-white font-bold underline decoration-yellow-500 underline-offset-4 ml-1">시크릿 혜택</span>까지<br className="hidden md:block"/>
                   지금 바로 챙겨가세요!
                 </p>
                 <button 
                   onClick={() => {
                     const formElement = document.getElementById('consultation-form');
                     if (formElement) {
                       formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                     }
                   }}
                   className="bg-white text-slate-900 hover:bg-blue-50 px-5 sm:px-8 py-3 sm:py-4 rounded-lg sm:rounded-xl font-black text-sm sm:text-lg shadow-lg transform transition-all hover:scale-105 active:scale-95 inline-flex items-center gap-2 group/btn"
                 >
                    지금 바로 상담신청
                    <svg className="w-4 sm:w-5 h-4 sm:h-5 group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                 </button>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
}
