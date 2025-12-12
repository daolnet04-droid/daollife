import { useState } from 'react';

const API_URL = 'https://abc.edukmcp.xyz';

export default function Hero() {
  const [phone, setPhone] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{ success: boolean; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!agreed) {
      alert('개인정보 수집 및 이용에 동의해주세요.');
      return;
    }
    if (!phone) {
      alert('휴대폰 번호를 입력해주세요.');
      return;
    }

    setIsSubmitting(true);
    setSubmitResult(null);

    try {
      const response = await fetch(`${API_URL}/api/leads`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone }),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitResult({ success: true, message: data.message });
        setPhone('');
      } else {
        setSubmitResult({ success: false, message: data.error });
      }
    } catch (error) {
      setSubmitResult({ success: false, message: '서버 연결에 실패했습니다. 잠시 후 다시 시도해주세요.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-gray-50 py-10 md:py-16 px-4">
      <div className="max-w-md mx-auto text-center">
        <h2 className="text-2xl md:text-4xl font-extrabold mb-8 leading-snug md:leading-tight text-gray-900 tracking-tight">
          <span className="text-navy inline-block mb-1 md:mb-2">국내 유일 KT·LG·SK 직계약!</span>
          <br />
          통신직구에서 <span className="text-blue-600 relative inline-block">
            인터넷 TV
            <span className="absolute bottom-1 left-0 w-full h-2 md:h-3 bg-blue-100 -z-10 rounded-sm"></span>
          </span> 바꾸고
          <br />
          <span className="text-primary relative inline-block mt-1">
            80~111만원
            <span className="absolute bottom-1 left-0 w-full h-2 md:h-3 bg-orange-100 -z-10 rounded-sm"></span>
          </span> 즉시 입금 받으세요!
        </h2>

        <form onSubmit={handleSubmit} className="bg-white p-5 md:p-8 rounded-2xl shadow-card border border-gray-100 mb-10">
          <div className="space-y-4">
            {submitResult && (
              <div className={`p-4 rounded-xl text-sm font-medium ${
                submitResult.success 
                  ? 'bg-green-50 text-green-700 border border-green-200' 
                  : 'bg-red-50 text-red-700 border border-red-200'
              }`}>
                {submitResult.message}
              </div>
            )}

            <div className="relative">
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="휴대폰 번호를 입력해주세요"
                className="w-full px-5 py-4 rounded-xl border border-gray-300 text-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow bg-gray-50 focus:bg-white"
                disabled={isSubmitting}
              />
            </div>

            <label className="flex items-center justify-center gap-2 cursor-pointer py-1 group select-none">
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="peer h-5 w-5 text-primary border-gray-300 rounded focus:ring-primary cursor-pointer transition-colors"
                />
              </div>
              <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
                개인정보 수집 및 이용 동의 <span className="text-gray-400 text-xs underline decoration-gray-300 ml-1">[전문]</span>
              </span>
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-4 rounded-xl text-lg md:text-xl font-bold transition-all transform active:scale-[0.98] shadow-lg hover:shadow-xl flex items-center justify-center gap-2 ${
                isSubmitting 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-gray-900 hover:bg-black text-white'
              }`}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  처리중...
                </>
              ) : (
                <>역대급 사은품 안내받기 <span className="text-2xl">🎁</span></>
              )}
            </button>
          </div>
        </form>

        <div className="mt-12 space-y-6">
          <h3 className="text-xl md:text-2xl font-bold text-gray-800 leading-relaxed">
            통신사 <span className="text-navy bg-blue-50 px-1 rounded">직계약</span>은<br className="md:hidden" /> 
            <span className="text-primary bg-orange-50 px-1 rounded ml-1">혜택</span>이 정말 높습니다!
          </h3>

          <div className="flex flex-col gap-3">
            <div className="bg-gradient-to-r from-primary to-primaryDark rounded-xl p-4 text-white shadow-md flex items-center gap-4 transform transition-transform hover:-translate-y-0.5">
              <div className="bg-white/20 backdrop-blur-sm rounded-full p-2.5 shadow-inner">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              </div>
              <div className="flex-1 text-left">
                <div className="text-xs text-orange-100 font-medium mb-0.5">현금 사은품</div>
                <div className="text-lg font-bold">최대로 올려드립니다</div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-secondary to-secondaryDark rounded-xl p-4 text-white shadow-md flex items-center gap-4 transform transition-transform hover:-translate-y-0.5">
              <div className="bg-white/20 backdrop-blur-sm rounded-full p-2.5 shadow-inner">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </div>
              <div className="flex-1 text-left">
                <div className="text-xs text-lime-100 font-medium mb-0.5">매월 요금</div>
                <div className="text-lg font-bold">확실히 내려드립니다</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
