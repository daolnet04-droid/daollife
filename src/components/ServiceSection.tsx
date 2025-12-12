export default function ServiceSection() {
  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900 leading-snug">
          잘 모르셔도 됩니다<br />
          <span className="text-blue-600">전문가</span>가 전부<br />
          <span className="text-primary">알아서</span> 해 드립니다
        </h2>

        {/* Consultant illustration */}
        <div className="my-10 flex justify-center">
          <div className="relative group cursor-pointer">
            {/* Speech bubble */}
            <div className="absolute -top-6 -left-6 bg-white border border-gray-100 rounded-2xl px-4 py-2 shadow-floating animate-bounce">
              <div className="flex gap-1.5">
                <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
                <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
                <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
              </div>
            </div>
            {/* Consultant avatar */}
            <div className="w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br from-orange-50 to-white border-4 border-orange-100 rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
              <div className="text-6xl md:text-7xl transform group-hover:scale-110 transition-transform duration-300">👩🏻‍💼</div>
            </div>
            {/* Headset indicator */}
            <div className="absolute top-2 right-0 w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center border-2 border-white shadow-md">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <button className="w-full sm:flex-1 bg-primary text-white py-3.5 px-6 rounded-xl font-bold text-lg hover:bg-primaryDark transition-colors shadow-lg shadow-orange-100 active:scale-[0.98]">
            역대급 사은품 안내받기
          </button>
          <a
            href="tel:1661-9429"
            className="w-full sm:flex-1 bg-white border border-gray-200 text-gray-800 py-3.5 px-6 rounded-xl font-bold text-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 shadow-sm hover:shadow-md active:scale-[0.98]"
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
