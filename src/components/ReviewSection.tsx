// Using high-quality Unsplash images that match the user's descriptions as placeholders
const reviews = [
  {
    id: 1,
    title: "역시나 최고네요! 👍",
    content: "지인 소개로 가입했는데, 여기가 지원금 최고네요 👍👍 주변에 입소문 더 내볼게요! ㅎㅎ",
    type: "인터넷+TV 가입",
    name: "김*민 고객님",
    // TV in living room
    imageUrl: "/review1_final.png", 
    tags: ["#최대지원금", "#친절상담"]
  },
  {
    id: 2,
    title: "지원금도 설치도 빨라서 감동 💗",
    content: "얼마전에 이사를 해서 겸사겸사 인터넷 교체했는데, 하루만에 설치하고 지원금도 받았어요 ㅎㅎㅎ",
    type: "인터넷+TV+유심",
    name: "이*진 고객님",
    // Laptop and Router
    imageUrl: "/review2_final.png",
    tags: ["#당일설치", "#빠른입금"]
  },
  {
    id: 3,
    title: "진작에 바꿀걸 그랬어요 🤟",
    content: "이곳저곳 비교하느라 미루다가, 이번에 여기서 교체했는데 너무너무 만족중입니다! 지원금도 짱짱해요!!",
    type: "인터넷 단독",
    name: "박*수 고객님",
    // Close up of router
    imageUrl: "/review3_final.png",
    tags: ["#사은품대박", "#강추"]
  }
];

export default function ReviewSection() {
  return (
    <div className="w-full bg-slate-900 py-12 sm:py-16 md:py-24 px-3 sm:px-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[400px] sm:w-[800px] h-[400px] sm:h-[800px] bg-blue-600/10 rounded-full blur-[80px] sm:blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[400px] sm:w-[800px] h-[400px] sm:h-[800px] bg-purple-600/10 rounded-full blur-[80px] sm:blur-[120px] animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-6xl mx-auto space-y-8 sm:space-y-12 md:space-y-16 relative z-10">
        <div className="text-center space-y-3 sm:space-y-4 md:space-y-6">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-blue-200 text-xs sm:text-sm font-bold tracking-wide">REAL TIME REVIEWS</span>
          </div>
          
          <h2 className="text-2xl sm:text-4xl md:text-6xl font-black text-white leading-tight tracking-tight">
            고객님들의 <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">찐! 리얼후기</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-lg md:text-xl font-light max-w-2xl mx-auto px-2">
            실제 가입하신 고객님들이 남겨주신 소중한 포토 후기입니다.<br className="hidden md:block"/>
            조작 없는 100% 리얼 후기를 확인해보세요.
          </p>
        </div>
        
        <div className="grid gap-4 sm:gap-6 md:gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {reviews.map((review) => (
            <div key={review.id} className="group relative bg-white rounded-2xl sm:rounded-[2.5rem] overflow-hidden shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_20px_50px_-12px_rgba(255,255,255,0.15)] flex flex-col h-full border border-white/10">
              
              {/* Image Container */}
              <div className="relative h-40 sm:h-52 md:h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                <img 
                  src={review.imageUrl} 
                  alt="Review" 
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Type Badge */}
                <div className="absolute top-2 sm:top-4 left-2 sm:left-4 z-20">
                  <span className="px-2 sm:px-3 py-1 sm:py-1.5 bg-black/50 backdrop-blur-md border border-white/20 text-white text-[10px] sm:text-xs font-bold rounded-full">
                    {review.type}
                  </span>
                </div>

                {/* Star Rating */}
                <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 z-20 flex items-center gap-1">
                  <div className="flex text-[#FFD700] drop-shadow-md">
                    {'★★★★★'.split('').map((star, i) => (
                      <span key={i} className="text-sm sm:text-xl">{star}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-6 md:p-8 flex flex-col flex-grow bg-white relative">
                {/* Quote Icon */}
                <div className="absolute -top-4 sm:-top-6 right-4 sm:right-8 w-8 sm:w-12 h-8 sm:h-12 bg-blue-600 rounded-full flex items-center justify-center text-white text-lg sm:text-2xl shadow-lg transform group-hover:rotate-12 transition-transform duration-300">
                  ❝
                </div>

                <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-2 sm:mb-3 line-clamp-1 pr-4">
                  {review.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed text-xs sm:text-sm mb-3 sm:mb-6 flex-grow font-medium line-clamp-3 sm:line-clamp-none">
                   {review.content}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 sm:gap-2 mb-3 sm:mb-6">
                  {review.tags.map((tag, i) => (
                    <span key={i} className="text-[10px] sm:text-xs font-bold text-blue-600 bg-blue-50 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div className="pt-3 sm:pt-5 border-t border-gray-100 flex justify-between items-center">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-6 sm:w-8 h-6 sm:h-8 rounded-full bg-gray-200 flex items-center justify-center text-[10px] sm:text-xs font-bold text-gray-500">
                      {review.name.charAt(0)}
                    </div>
                    <span className="font-bold text-gray-900 text-xs sm:text-sm">{review.name}</span>
                  </div>
                  {/* VERIFIED badge removed */}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="flex justify-center mt-6 sm:mt-8 px-2">
           <div className="relative group w-full max-w-4xl">
              {/* Premium Glow Effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-xl sm:rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-1000"></div>
              
              <div className="relative grid grid-cols-3 gap-2 sm:gap-4 md:gap-8 bg-[#0F172A]/90 px-3 sm:px-8 md:px-12 py-4 sm:py-6 md:py-8 rounded-xl sm:rounded-2xl backdrop-blur-2xl border border-white/10 shadow-2xl">
                  
                  {/* Stat 1 */}
                  <div className="flex flex-col items-center gap-2 sm:gap-3 group/stat">
                    <div className="w-10 sm:w-14 md:w-16 h-10 sm:h-14 md:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-xl sm:text-2xl md:text-3xl shadow-lg transform group-hover/stat:scale-110 transition-transform duration-300">
                      ⭐️
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="text-lg sm:text-2xl md:text-4xl font-black text-white leading-none">
                        4.9<span className="text-xs sm:text-base md:text-lg text-gray-400 font-medium">/5.0</span>
                      </div>
                      <div className="text-[10px] sm:text-xs md:text-sm font-bold text-gray-400 mt-0.5 sm:mt-1 tracking-wider">평균 평점</div>
                    </div>
                  </div>

                  {/* Stat 2 */}
                  <div className="flex flex-col items-center gap-2 sm:gap-3 group/stat border-x border-white/10">
                    <div className="w-10 sm:w-14 md:w-16 h-10 sm:h-14 md:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center text-xl sm:text-2xl md:text-3xl shadow-lg transform group-hover/stat:scale-110 transition-transform duration-300">
                      📝
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="text-lg sm:text-2xl md:text-4xl font-black text-white leading-none">
                        15K<span className="text-xs sm:text-base md:text-lg text-blue-400">+</span>
                      </div>
                      <div className="text-[10px] sm:text-xs md:text-sm font-bold text-gray-400 mt-0.5 sm:mt-1 tracking-wider">누적 후기</div>
                    </div>
                  </div>

                  {/* Stat 3 */}
                  <div className="flex flex-col items-center gap-2 sm:gap-3 group/stat">
                    <div className="w-10 sm:w-14 md:w-16 h-10 sm:h-14 md:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center text-xl sm:text-2xl md:text-3xl shadow-lg transform group-hover/stat:scale-110 transition-transform duration-300">
                      🏆
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="text-lg sm:text-2xl md:text-4xl font-black text-white leading-none">
                        99<span className="text-xs sm:text-base md:text-lg text-rose-400">%</span>
                      </div>
                      <div className="text-[10px] sm:text-xs md:text-sm font-bold text-gray-400 mt-0.5 sm:mt-1 tracking-wider">고객 만족도</div>
                    </div>
                  </div>

              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
