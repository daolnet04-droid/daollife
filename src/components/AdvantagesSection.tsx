const advantages = [
  {
    icon: '🔒',
    title: '안전거래 보장',
    description: '사은품 분쟁은 그만! 연 910억 매출의 외부감사 법인 유통망이 지급을 보증합니다',
  },
  {
    icon: '💰',
    title: '최고가 보장',
    description: '타 업체 대비 최고가 지급을 보장합니다. 더 저렴한 곳이 있다면 알려주세요',
  },
  {
    icon: '⚡',
    title: '빠른 지급',
    description: '개통 완료 후 최대 3일 이내 현금으로 지급해 드립니다',
  },
];

export default function AdvantagesSection() {
  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10 text-gray-900">
          믿고 맡기는 <span className="text-blue-600">3</span>가지 장점 🤓
        </h2>

        <div className="space-y-4 mb-10">
          {advantages.map((advantage, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-card border border-gray-100 hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex items-start gap-5">
                <div className="text-4xl bg-gray-50 w-16 h-16 rounded-2xl flex items-center justify-center shrink-0">
                  {advantage.icon}
                </div>
                <div className="pt-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {advantage.title}
                  </h3>
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed break-keep">
                    {advantage.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mt-8 max-w-md mx-auto">
          <a
            href="#"
            className="w-full sm:flex-1 bg-white border border-gray-300 text-gray-800 py-3.5 px-6 rounded-xl font-bold text-lg hover:bg-gray-50 transition-colors text-center shadow-sm active:scale-[0.98]"
          >
            홈페이지 가기
          </a>
          <button className="w-full sm:flex-1 bg-primary text-white py-3.5 px-6 rounded-xl font-bold text-lg hover:bg-primaryDark transition-colors shadow-lg shadow-orange-100 active:scale-[0.98]">
            사은품 확인하기
          </button>
        </div>
      </div>
    </section>
  );
}
