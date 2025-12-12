export default function Footer() {
  return (
    <footer className="bg-gray-900 py-10 px-4 border-t border-gray-800">
      <div className="max-w-3xl mx-auto text-center">
        <div className="flex flex-col items-center justify-center gap-4 text-gray-400 text-xs md:text-sm leading-relaxed mb-8">
          <p>
            <span className="font-bold text-gray-300">통신직구</span> | 대표: 홍길동 | 사업자등록번호: 123-45-67890
          </p>
          <p>
            주소: 서울특별시 강남구 테헤란로 123, 4층
          </p>
          <p className="bg-gray-800 py-2 px-4 rounded-lg inline-block text-gray-300">
            고객센터: <span className="font-bold text-white">1661-9429</span> (평일 09:00 ~ 18:00)
          </p>
        </div>
        
        <div className="border-t border-gray-800 pt-6">
          <p className="text-gray-500 text-xs">
            © 2024 통신직구. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
