/**
 * صفحة الدفع السريع (الخطوة الأولى) — نسخة مطابقة لصفحة زين البحرين
 * المرجع: https://www.bh.zain.com/ar/quick-pay/quick-payment?lang=ar
 * الألوان: تدرج هيدر #004E5C→#00A18F | teal #00747A | فوتر #0e0e0e | RTL كامل
 */
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";
import {
  TopBar,
  Header,
  Breadcrumb,
  Footer,
  ChatButton,
  APP_BANNER,
} from "@/components/ZainLayout";

/* ------------------------------ نموذج الدفع السريع ------------------------------ */
function QuickPaySection() {
  const [, navigate] = useLocation();
  const [number, setNumber] = useState("");
  const [confirmNumber, setConfirmNumber] = useState("");
  const [touched, setTouched] = useState(false);

  // استرجاع الرقم المحفوظ عند العودة من صفحة بيانات الدفع (زر تغيير)
  useEffect(() => {
    const saved = sessionStorage.getItem("zain_service_number");
    if (saved) {
      setNumber(saved);
      setConfirmNumber(saved);
    }
  }, []);

  const bothFilled = number.length > 0 && confirmNumber.length > 0;
  const isMatch = bothFilled && number === confirmNumber;
  const showError = touched && bothFilled && !isMatch;
  const validFormat = /^\d{6,10}$/.test(number);

  const handleNext = () => {
    if (!validFormat) {
      toast.error("الرجاء إدخال رقم صحيح (مثال: 36XXXXXX أو 66XXXXXX أو 100XXXXXX)");
      return;
    }
    sessionStorage.setItem("zain_service_number", number);
    navigate("/payment-details");
  };

  const digitsOnly = (v: string) => v.replace(/[^\d]/g, "").slice(0, 10);

  return (
    <section className="bg-[#fafafa] py-10 md:py-14 min-h-[55vh]">
      <div className="container">
        <h1 className="text-center text-3xl md:text-[34px] font-bold text-gray-900 mb-3">
          الدفع السريع
        </h1>
        <p className="text-center text-gray-600 text-[15px] mb-10 max-w-2xl mx-auto">
          قم بدفع فواتير خطوط آجل الدفع أو قم باعادة شحن خطوط مسبق الدفع بكل أمان من دون الحاجة
          لتسجيل الدخول
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* بطاقة النموذج */}
          <div className="lg:col-span-3 lg:order-1 order-1 bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.07)] p-6 md:p-8">
            <h2 className="text-[17px] font-semibold text-gray-800 mb-5">
              رقم الحساب أو رقم الخدمة
            </h2>
            <div className="space-y-4">
              <input
                type="text"
                inputMode="numeric"
                value={number}
                onChange={(e) => setNumber(digitsOnly(e.target.value))}
                placeholder="مثال: 36XXXXXX ، 66XXXXXX، 100XXXXXX إلخ"
                className="w-full h-12 px-4 rounded-lg border border-gray-300 text-[15px] placeholder:text-gray-400 focus:outline-none focus:border-[#00747a] focus:ring-2 focus:ring-[#00747a]/20 transition-all"
              />
              <input
                type="text"
                inputMode="numeric"
                value={confirmNumber}
                onChange={(e) => {
                  setConfirmNumber(digitsOnly(e.target.value));
                  setTouched(true);
                }}
                placeholder="قم بادخال الرقم مرة أخرى*"
                className={`w-full h-12 px-4 rounded-lg border text-[15px] placeholder:text-gray-400 focus:outline-none focus:ring-2 transition-all ${
                  showError
                    ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                    : "border-gray-300 focus:border-[#00747a] focus:ring-[#00747a]/20"
                }`}
              />
              {showError && (
                <p className="text-red-500 text-[13px]">الرقمان غير متطابقين، يرجى التأكد من الرقم المدخل</p>
              )}
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  isMatch ? "max-h-20 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <button
                  onClick={handleNext}
                  className="mt-1 h-11 px-10 rounded-full bg-[#00747a] text-white text-[15px] font-semibold hover:bg-[#00636a] active:scale-[0.97] transition-all"
                >
                  التالي
                </button>
              </div>
            </div>
          </div>

          {/* بانر التطبيق */}
          <div className="lg:col-span-2 order-2">
            <a
              href="https://apps.apple.com/bh/app/zain-bahrain/id594243362"
              target="_blank"
              rel="noreferrer"
              className="block rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.1)] hover:shadow-[0_8px_28px_rgba(0,0,0,0.15)] transition-shadow"
            >
              <img src={APP_BANNER} alt="حمل تطبيق زين" className="w-full h-auto object-cover" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ الصفحة ------------------------------ */
export default function Home() {
  return (
    <div dir="rtl" className="min-h-screen flex flex-col bg-white">
      <TopBar />
      <Header />
      <Breadcrumb />
      <main className="flex-1">
        <QuickPaySection />
      </main>
      <Footer />
      <ChatButton />
    </div>
  );
}
