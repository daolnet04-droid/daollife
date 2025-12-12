const checklistItems = [
  { text: '혜택 하나 못 받고', highlight: '3년 넘게', suffix: ' 인터넷 쓰고 있어요', align: 'left' },
  { text: '휴대폰 결합해서', highlight: '요금할인', suffix: ' 서비스를 받고 싶어요', align: 'right' },
  { text: '셋톱박스든 모뎀이든..', highlight: '전부 구형 제품', suffix: ' 쓰고 있어요', align: 'left' },
  { text: '인터넷이 느리고 끊겨서', highlight: '진짜 빠른 속도', suffix: '를 원해요', align: 'right' },
  { text: '와이파이가 시원찮아요', highlight: '제발 잘 터졌으면', suffix: ' 좋겠어요', align: 'left' },
  { text: '이사 또는 분가를 준비중이에요', highlight: '', suffix: '', align: 'right' },
  { text: '사업장을 신규 개업할 예정입니다', highlight: '', suffix: '', align: 'left' },
  { text: '남들처럼 제휴카드로', highlight: '요금할인 빵빵하게', suffix: ' 받을래요', align: 'right' },
];

export default function ChecklistSection() {
  return (
    <section className="bg-gray-900 py-16 px-4 overflow-hidden">
      <div className="max-w-md mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-white mb-12 leading-relaxed animate-fadeSlideIn">
          <span className="text-blue-400">딱 하나</span>라도 해당되면<br />
          인터넷을 <span className="underline decoration-4 decoration-blue-500 underline-offset-4">갈아타야</span> 합니다
        </h2>

        <div className="flex flex-col gap-3 mb-12">
          {checklistItems.map((item, index) => (
            <div
              key={index}
              className={`
                flex 
                ${item.align === 'right' ? 'justify-end pr-0 pl-8' : 'justify-start pl-0 pr-8'}
                animate-fadeSlideIn
              `}
              style={{
                opacity: 0,
                animationDelay: `${index * 150 + 200}ms`,
                animationFillMode: 'forwards'
              }}
            >
              <div 
                className={`
                  relative py-3.5 px-5 max-w-[90%] rounded-2xl shadow-lg text-sm md:text-base leading-relaxed
                  transform transition-transform duration-300 hover:scale-[1.02]
                  ${item.align === 'right' 
                    ? 'bg-blue-50 text-gray-800 rounded-br-md' 
                    : 'bg-white text-gray-800 rounded-bl-md'
                  }
                `}
              >
                {/* Tail indicator */}
                <div 
                  className={`
                    absolute bottom-0 w-3 h-3 
                    ${item.align === 'right' 
                      ? 'right-0 translate-x-1/2 bg-blue-50' 
                      : 'left-0 -translate-x-1/2 bg-white'
                    }
                  `}
                  style={{
                    clipPath: item.align === 'right' 
                      ? 'polygon(0 0, 100% 0, 0 100%)' 
                      : 'polygon(100% 0, 0 0, 100% 100%)'
                  }}
                />
                <p className="relative z-10">
                  {item.text}
                  {item.highlight && (
                    <>
                      <br />
                      <span className="text-blue-600 font-bold">{item.highlight}</span>
                    </>
                  )}
                  {item.suffix}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div 
          className="text-center bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700 shadow-2xl animate-fadeSlideIn"
          style={{ 
            opacity: 0,
            animationDelay: `${checklistItems.length * 150 + 400}ms`, 
            animationFillMode: 'forwards' 
          }}
        >
          <h3 className="text-lg md:text-xl font-bold text-gray-200 mb-2">
            인터넷 · IPTV 갈아타시면
          </h3>
          <p className="text-primary font-extrabold text-2xl md:text-3xl">
            현금 사은품 + 요금할인
          </p>
        </div>
      </div>
    </section>
  );
}
