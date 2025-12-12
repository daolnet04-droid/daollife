export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm transition-all duration-300">
      <div className="max-w-screen-md mx-auto px-4 h-14 md:h-16 flex justify-between items-center">
        <div className="flex items-center">
          <h1 className="text-xl md:text-2xl font-extrabold tracking-tight cursor-pointer">
            <span className="text-navy">통신</span>
            <span className="text-primary">직구</span>
          </h1>
        </div>
        <a
          href="tel:1661-9429"
          className="group flex items-center gap-1.5 border border-gray-200 bg-white rounded-full px-3 py-1.5 md:px-4 md:py-2 text-sm md:text-base font-bold text-gray-800 hover:border-primary hover:text-primary transition-all duration-300 shadow-sm hover:shadow-md"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 md:h-5 md:w-5 text-primary group-hover:scale-110 transition-transform"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
          </svg>
          <span className="tracking-wide">1661-9429</span>
        </a>
      </div>
    </header>
  );
}
