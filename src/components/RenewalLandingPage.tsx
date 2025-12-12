import { useEffect, useState } from 'react';
import HeroSection from './HeroSection';
import ConsultationForm from './ConsultationForm';
import ReviewSection from './ReviewSection';
import StatusSection from './StatusSection';
import BenefitCardsSection from './BenefitCardsSection';

export default function RenewalLandingPage() {
  const [showFooter, setShowFooter] = useState(false);
  const [lastScrollTop, setLastScrollTop] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      
      // 스크롤 방향 감지
      const scrollingDown = scrollTop > lastScrollTop;
      setLastScrollTop(scrollTop);
      
      // 스크롤을 내릴 때만 표시 (최소 100px 이상 스크롤했을 때)
      // 스크롤을 올리거나 페이지 상단에 있으면 숨김
      if (scrollTop === 0) {
        // 페이지 최상단일 때는 항상 숨김
        setShowFooter(false);
      } else if (scrollingDown && scrollTop > 100) {
        // 스크롤을 내릴 때만 표시
        setShowFooter(true);
      } else if (!scrollingDown) {
        // 스크롤을 올릴 때는 숨김
        setShowFooter(false);
      }
    };

    // 초기 체크
    handleScroll();

    // 스크롤 이벤트 리스너 추가
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // 리사이즈 이벤트도 감지 (페이지 높이 변경 시)
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [lastScrollTop]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <HeroSection />
      
      <BenefitCardsSection />

      <div className="flex flex-col items-center -mt-8 sm:-mt-12 md:-mt-16 relative z-10 px-2 sm:px-4 mb-12 sm:mb-16 md:mb-20">
        <ConsultationForm />
      </div>

      <ReviewSection />
      
      <StatusSection />

      <div id="consultation-form" className="flex flex-col items-center py-12 sm:py-16 md:py-20 px-2 sm:px-4 bg-gray-50">
        <ConsultationForm />
      </div>

      {/* 사업자 정보 - 스크롤 시에만 표시 */}
      <footer 
        className={`w-full bg-gray-100 border-t border-gray-200 py-6 sm:py-8 px-4 transition-all duration-300 ${
          showFooter 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center text-xs sm:text-sm text-gray-600 leading-relaxed">
            <p className="break-words">
              (주)아스코닉 | 344-33-01625 | 대구광역시 중구 사일동 영스퀘어 990호
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
