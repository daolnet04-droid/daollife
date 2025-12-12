import React, { useState } from 'react';

const API_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' 
  ? 'http://localhost:3003' 
  : window.location.protocol + '//' + window.location.hostname;

export default function ConsultationForm() {
  const [carrier, setCarrier] = useState('');
  const [products, setProducts] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleProduct = (product: string) => {
    setProducts(prev => 
      prev.includes(product) 
        ? prev.filter(p => p !== product)
        : [...prev, product]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!agreed) {
      alert('개인정보 수집 및 이용에 동의해주세요.');
      return;
    }
    
    if (!carrier) {
      alert('통신사를 선택해주세요.');
      return;
    }
    
    if (products.length === 0) {
      alert('상품을 선택해주세요.');
      return;
    }
    
    if (!name || !contact) {
      alert('이름과 연락처를 입력해주세요.');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const response = await fetch(`${API_URL}/api/leads`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          contact,
          carrier,
          products,
        }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        alert(data.message || '상담 신청이 완료되었습니다. 곧 연락드리겠습니다!');
        // Reset form
        setCarrier('');
        setProducts([]);
        setName('');
        setContact('');
        setAgreed(true);
      } else {
        alert(data.error || '상담 신청 중 오류가 발생했습니다.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('서버 연결에 실패했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl bg-white rounded-2xl sm:rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-gray-100 overflow-hidden relative transform transition-all hover:shadow-2xl mx-2 sm:mx-0">
      {/* Form Header */}
      <div className="bg-gradient-to-r from-gray-900 to-black text-white p-4 sm:p-6 text-center relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full bg-white/5 opacity-50 skew-x-12 transform -translate-x-full animate-[shimmer_3s_infinite]"></div>
         <h2 className="text-xl sm:text-2xl font-bold tracking-tight">🚀 간편 상담 신청</h2>
         <p className="text-gray-400 text-xs sm:text-sm mt-1">30초 만에 신청하고 최대 혜택을 놓치지 마세요!</p>
      </div>

      <div className="p-4 sm:p-6 md:p-10 space-y-6 sm:space-y-10">
        
        {/* Privacy Modal */}
        {showPrivacyModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-sm animate-fadeSlideIn" onClick={() => setShowPrivacyModal(false)}>
            <div className="bg-white rounded-xl sm:rounded-2xl w-full max-w-lg max-h-[85vh] sm:max-h-[80vh] flex flex-col shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
              <div className="p-3 sm:p-5 border-b flex justify-between items-center bg-gray-50">
                 <h3 className="font-bold text-base sm:text-lg text-gray-900">개인정보처리방침</h3>
                 <button onClick={() => setShowPrivacyModal(false)} className="text-gray-400 hover:text-black">
                   <svg className="w-5 sm:w-6 h-5 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                   </svg>
                 </button>
              </div>
              <div className="p-4 sm:p-6 overflow-y-auto text-xs sm:text-sm text-gray-600 leading-relaxed space-y-3 sm:space-y-4">
                 <p className="font-bold text-black border-b pb-2">개인정보처리방침</p>
                 <div className="space-y-4">
                    <p>“㈜다올넷”은 (이하 ‘회사’은) 고객님의 개인정보를 중요시하며, “정보통신망 이용촉진 및 정보보호”에 관한 법률을 준수하고 있습니다. 회사는 개인정보취급방침을 통하여 고객님께서 제공하시는 개인정보가 어떠한 용도와 방식으로 이용되고 있으며, 개인정보보호를 위해 어떠한 조치를 취해지고 있는지 알려드립니다. 회사는 개인정보취급방침을 개정하는 경우 웹사이트 공지사항(또는 개별공지)을 통하여 공지할 것입니다.</p>

                    <div>
                      <strong className="block mb-1 text-black">수집하는 개인의 항목</strong>
                      <p>회사는 회원가입, 상담, 서비스신청 등을 위해 아래와 같은 개인정보를 수집하고 있습니다.</p>
                      <p className="mt-1">[회원 가입시]</p>
                      <p>수집항목: 이름, 생년월일, 성별, 주민번호, 로그인ID, 비밀번호, 자택전화번호, 자택주소, 휴대전화번호, 이메일, 직업, 서비스이용기록, 접속로그, 쿠키, 접속IP정보</p>
                      <p className="mt-1">[이벤트 참여시]</p>
                      <p>수집항목 : 이름, 나이, 전화번호</p>
                      <p>개인정보 수집방법: 홈페이지(회원가입), 각종게시물작성, 이벤트참여</p>
                    </div>

                    <div>
                      <strong className="block mb-1 text-black">개인정보의 수집 이용목적</strong>
                      <p>회사는 수집한 개인정보를 다음의 목적을 위해 활용합니다.</p>
                      <p>① 서비스 제공에 관한 계약 이행 및 서비스 제공</p>
                      <p>② 회원관리</p>
                      <p>회원제 서비스 이용에 따른 본인확인, 개인 식별, 불량회원의 부정 이용 방지와 비인가 사용 방지, 가입 의사 확인, 불만 처리 등 민원처리, 고지사항 전달</p>
                      <p>③ 마케팅 및 광고에 활용</p>
                      <p>신규서비스 개발 및 특화, 이벤트 등 광고성 정보 전달, 접속 빈도 파악 또는 회원의 서비스 이용에 대한 통계</p>
                      <p>④ 이벤트 참여시</p>
                      <p>회사에서 인터넷 가입 및 변경 등 상담활용(전화,문자)</p>
                    </div>

                    <div>
                      <strong className="block mb-1 text-black">개인정보의 보유 및 이용기간</strong>
                      <p>원칙적으로, 개인정보 수집 및 이용목적이 달성되거나 이벤트 참여시 이벤트 페이지에 별도 명시한 수집동의 받은날로부터 동의받은 기간이 만료된 후에는 해당 정보를 지체 없이 파기합니다. 단, 다음의 정보에 대해서는 아래의 이유로 명시한 기간 동안 보존합니다.</p>
                      <p>보존 항목 : 로그인ID</p>
                      <p>보존 근거 : 탈퇴후 같은 로그인ID로 재가입 불가</p>
                      <p>보존 기간 : 영구보존</p>
                    </div>

                    <div>
                       <strong className="block mb-1 text-black">개인정보의 파기 절차 및 방법</strong>
                       <p>회사는 원칙적으로 개인정보 수집 및 이용목적이 달성된 후에는 해당 정보를 지체 없이 파기합니다.</p>
                       <p>① 파기절차</p>
                       <p>회원님이 회원가입 등을 위해 입력하신 정보는 목적이 달성된 후 별도의 DB로 옮겨져(종이의 경우 별도의 서류함) 내부 방침 및 기타 관련 법령에 의한 정보보호 사유에 따라 (보유 및 이용기간 참조) 일정 기간 저장된 후 파기됩니다.</p>
                       <p>② 파기방법</p>
                       <p>전자적 파일형태로 저장된 개인정보는 기록을 재생할 수 없는 기술적 방법을 사용하여 삭제합니다.</p>
                    </div>

                    <div>
                        <strong className="block mb-1 text-black">수집한 개인정보의 위탁</strong>
                        <p>㈜다올넷 개인정보 위탁처리 기관 및 위탁업무 내용은 아래와 같습니다.</p>
                        <p>- 관리업체 : (주)다올넷(개인정보 책임자 : 심재일 / sssjjjiii999@naver.com)</p>
                        <p>- 위탁업무 내용 : 광고를 통한 개인정보 처리 및 보관, 서버 관리</p>
                    </div>

                    <div>
                        <strong className="block mb-1 text-black">부칙</strong>
                        <p>이 개인정보 취급방침은 2020년 11월 15일부터 적용됩니다</p>
                    </div>
                 </div>
              </div>
              <div className="p-3 sm:p-4 border-t bg-gray-50">
                <button 
                  onClick={() => setShowPrivacyModal(false)}
                  className="w-full bg-black text-white py-2.5 sm:py-3 rounded-lg sm:rounded-xl font-bold text-sm sm:text-base hover:bg-gray-800 transition-colors"
                >
                  확인했습니다
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 1: Carrier */}
        <div className="space-y-3 sm:space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-5 sm:w-6 h-5 sm:h-6 rounded-full bg-black text-white flex items-center justify-center text-xs sm:text-sm font-bold shrink-0">1</span>
            <h3 className="text-base sm:text-xl font-bold text-gray-900">통신사를 선택해주세요</h3>
          </div>
          <div className="grid grid-cols-4 gap-2 sm:gap-3">
            {['SKT', 'LG', 'KT', '기타'].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCarrier(c)}
                className={`py-3 sm:py-4 rounded-lg sm:rounded-xl text-sm sm:text-lg font-bold transition-all duration-200 border-2
                  ${carrier === c 
                    ? 'bg-black text-white border-black shadow-lg transform scale-105' 
                    : 'bg-white text-gray-500 border-gray-100 hover:border-gray-300 hover:bg-gray-50'
                  }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Products */}
        <div className="space-y-3 sm:space-y-4">
          <div className="flex flex-wrap items-center gap-1 sm:gap-2 mb-2">
            <span className="w-5 sm:w-6 h-5 sm:h-6 rounded-full bg-black text-white flex items-center justify-center text-xs sm:text-sm font-bold shrink-0">2</span>
            <h3 className="text-base sm:text-xl font-bold text-gray-900">원하는 상품을 선택해주세요</h3>
            <span className="text-[10px] sm:text-xs text-gray-400 font-normal">(중복 선택 가능)</span>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {[
              { id: '인터넷', icon: '🌐' },
              { id: '인터넷+TV', icon: '📺' },
              { id: '인터넷+TV+유심', icon: '📱' }
            ].map((item) => (
              <label 
                key={item.id} 
                className={`relative flex flex-col items-center justify-center p-2 sm:p-4 rounded-lg sm:rounded-xl border-2 cursor-pointer transition-all duration-200 h-24 sm:h-32
                  ${products.includes(item.id) 
                    ? 'border-black bg-gray-900 text-white shadow-lg transform -translate-y-1' 
                    : 'border-gray-100 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                  }`}
              >
                <div className="text-2xl sm:text-3xl mb-1 sm:mb-2">{item.icon}</div>
                <span className="font-bold text-center text-xs sm:text-base leading-tight">{item.id}</span>
                
                {/* Checkmark Badge */}
                {products.includes(item.id) && (
                  <div className="absolute top-1 right-1 sm:top-2 sm:right-2 w-5 sm:w-6 h-5 sm:h-6 bg-green-500 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                    <svg className="w-2.5 sm:w-3 h-2.5 sm:h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
                
                <input 
                  type="checkbox" 
                  className="hidden"
                  checked={products.includes(item.id)}
                  onChange={() => toggleProduct(item.id)}
                />
              </label>
            ))}
          </div>
        </div>

        {/* Step 3: Info */}
        <div className="space-y-3 sm:space-y-5">
           <div className="flex items-center gap-2 mb-2">
            <span className="w-5 sm:w-6 h-5 sm:h-6 rounded-full bg-black text-white flex items-center justify-center text-xs sm:text-sm font-bold shrink-0">3</span>
            <h3 className="text-base sm:text-xl font-bold text-gray-900">정보를 입력해주세요</h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="group relative">
               <label className="text-xs sm:text-sm font-bold text-gray-500 ml-1 mb-1 block">이름</label>
               <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="홍길동"
                className="w-full bg-gray-50 border-2 border-gray-100 px-4 sm:px-5 py-3 sm:py-4 text-base sm:text-lg font-medium rounded-lg sm:rounded-xl focus:bg-white focus:border-black focus:ring-0 outline-none transition-colors"
              />
            </div>
            <div className="group relative">
               <label className="text-xs sm:text-sm font-bold text-gray-500 ml-1 mb-1 block">연락처</label>
               <input 
                type="tel" 
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="010-0000-0000"
                className="w-full bg-gray-50 border-2 border-gray-100 px-4 sm:px-5 py-3 sm:py-4 text-base sm:text-lg font-medium rounded-lg sm:rounded-xl focus:bg-white focus:border-black focus:ring-0 outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Agreement & Submit */}
        <div className="space-y-4 sm:space-y-6 pt-4 border-t border-gray-100">
          <div className="flex flex-col gap-2 sm:gap-3">
             {/* Privacy Policy Box Trigger */}
             <div 
               onClick={() => setShowPrivacyModal(true)}
               className="w-full border border-gray-200 rounded-lg p-3 sm:p-4 bg-gray-50 flex items-center justify-between cursor-pointer hover:bg-gray-100 hover:border-gray-300 transition-all group"
             >
                <div className="flex items-center gap-1.5 sm:gap-2">
                   <span className="bg-gray-200 text-gray-600 text-[9px] sm:text-[10px] font-bold px-1 sm:px-1.5 py-0.5 rounded">필수</span>
                   <span className="text-xs sm:text-sm font-bold text-gray-700 group-hover:text-black">개인정보처리방침</span>
                </div>
                <span className="text-[10px] sm:text-xs text-gray-400 font-medium group-hover:text-gray-600">내용보기 &gt;</span>
             </div>

             <label className="flex items-center gap-2 cursor-pointer group select-none pl-1">
                <div className={`w-5 sm:w-6 h-5 sm:h-6 border-2 rounded transition-colors flex items-center justify-center shrink-0
                   ${agreed ? 'bg-black border-black' : 'border-gray-300 group-hover:border-gray-500 bg-white'}`}
                >
                   {agreed && (
                      <svg className="w-3 sm:w-4 h-3 sm:h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                   )}
                   <input 
                     type="checkbox" 
                     className="hidden"
                     checked={agreed}
                     onChange={() => setAgreed(!agreed)}
                   />
                </div>
                <span className="text-xs sm:text-sm md:text-base font-bold text-gray-700">개인정보 수집 및 이용에 동의합니다</span>
             </label>
          </div>

          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-[#FF4500] to-[#FF8C00] hover:from-[#ff3300] hover:to-[#ff7700] disabled:from-gray-400 disabled:to-gray-500 text-white text-xl sm:text-2xl md:text-3xl font-black py-4 sm:py-5 md:py-6 rounded-xl sm:rounded-2xl shadow-[0_10px_20px_rgba(255,69,0,0.3)] transform transition-all hover:scale-[1.02] active:scale-95 disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center gap-2 sm:gap-3 group"
          >
             <span className="drop-shadow-sm">{isSubmitting ? '처리 중...' : '비밀지원금 알아보기'}</span>
             {!isSubmitting && (
               <svg className="w-6 sm:w-7 md:w-8 h-6 sm:h-7 md:h-8 fill-current group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24">
                 <path d="M8 5v14l11-7z" />
               </svg>
             )}
          </button>
          
          <div className="text-center text-[10px] sm:text-xs text-gray-400 leading-relaxed bg-gray-50 py-2 sm:py-3 rounded-lg px-2">
            <p className="font-medium text-gray-600 mb-1">📅 이벤트 기간 : 2025.12.01 ~ 12.31</p>
            <p>고객님의 개인정보는 상담 목적으로만 사용되며,</p>
            <p>안전하게 보호됩니다. (대상: GDN 및 유튜브 이용자)</p>
          </div>
        </div>

      </div>
    </form>
  );
}
