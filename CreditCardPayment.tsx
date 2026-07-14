/**
 * صفحة الدفع ببطاقة الائتمان — بأسلوب صفحات الدفع الآمنة (MPGS/CyberSource)
 * حقول: رقم البطاقة، تاريخ الانتهاء، CVV، اسم حامل البطاقة
 * تحافظ على هوية زين (التركوازي) مع شعارات Visa/Mastercard
 * + خطوة رمز التحقق OTP بعد إدخال بيانات البطاقة
 */
import { useState, useEffect, useMemo } from "react";
import { useLocation } from "wouter";
import { Lock, CreditCard, ShieldCheck } from "lucide-react";

const VISA_MC_LOGO = "/manus-storage/visa_ec32f356.png";
const ZAIN_LOGO = "/manus-storage/Zain-Logo-White_ffbdaf70.svg";

function genPaymentId() {
  let s = "";
  for (let i = 0; i < 18; i++) s += Math.floor(Math.random() * 10);
  return s;
}

/** تنسيق رقم البطاقة 4-4-4-4 */
const formatCard = (v: string) =>
  v
    .replace(/[^\d]/g, "")
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ");

/** كشف نوع البطاقة من أول رقم */
const cardBrand = (digits: string) => {
  if (digits.startsWith("4")) return "Visa";
  if (/^5[1-5]/.test(digits) || /^2[2-7]/.test(digits)) return "Mastercard";
  return "";
};

export default function CreditCardPayment() {
  const [, navigate] = useLocation();
  const [amount, setAmount] = useState(0);
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [holder, setHolder] = useState("");
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);
  const [done, setDone] = useState(false);
  const [otpStep, setOtpStep] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const [otpSending, setOtpSending] = useState(false);
  const [otpLength, setOtpLength] = useState<4 | 6>(4);

  const paymentId = useMemo(genPaymentId, []);
  const digits = cardNumber.replace(/\s/g, "");
  const brand = cardBrand(digits);

  useEffect(() => {
    const amt = sessionStorage.getItem("zain_total_amount");
    if (!amt) {
      navigate("/");
      return;
    }
    setAmount(parseFloat(amt));
  }, [navigate]);

  const handleExpiry = (v: string) => {
    let d = v.replace(/[^\d]/g, "").slice(0, 4);
    if (d.length >= 3) d = d.slice(0, 2) + "/" + d.slice(2);
    setExpiry(d);
  };

  const handlePay = () => {
    if (digits.length < 16) {
      setError("الرجاء إدخال رقم بطاقة صحيح (16 رقماً)");
      return;
    }
    const [mm, yy] = expiry.split("/");
    if (!mm || !yy || Number(mm) < 1 || Number(mm) > 12) {
      setError("الرجاء إدخال تاريخ انتهاء صحيح (MM/YY)");
      return;
    }
    if (cvv.length < 3) {
      setError("الرجاء إدخال رمز CVV المكون من 3 أرقام");
      return;
    }
    if (holder.trim().length < 3) {
      setError("الرجاء إدخال اسم حامل البطاقة");
      return;
    }
    setError("");
    setOtpSending(true);
    setTimeout(() => {
      setOtpSending(false);
      setOtpStep(true);
    }, 1200);
  };

  const handleOtpSubmit = () => {
    if (otp.length < otpLength) {
      setOtpError(`الرجاء إدخال رمز التحقق المكون من ${otpLength} أرقام`);
      return;
    }
    setOtpError("");
    setOtpStep(false);
    setProcessing(true);
    // بعد التحقق من الرمز: العودة إلى نموذج بيانات البطاقة مع تفريغ الحقول
    setTimeout(() => {
      setProcessing(false);
      setOtp("");
      setCardNumber("");
      setExpiry("");
      setCvv("");
      setHolder("");
    }, 1500);
  };

  /* شاشة إرسال OTP */
  if (otpSending) {
    return (
      <div dir="rtl" className="min-h-screen bg-[#f4f6f6] flex flex-col items-center justify-center gap-5 font-[Tajawal,sans-serif]">
        <div
          className="w-10 h-10 rounded-full border-4 border-gray-200 animate-spin"
          style={{ borderTopColor: "#00857d" }}
        />
        <p className="text-[15px] text-gray-800 font-bold">جارٍ إرسال رمز التحقق...</p>
      </div>
    );
  }

  /* شاشة إدخال رمز التحقق OTP */
  if (otpStep) {
    return (
      <div dir="rtl" className="min-h-screen bg-[#f4f6f6] flex flex-col items-center justify-center px-4 font-[Tajawal,sans-serif]">
        <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#00857d]/10 flex items-center justify-center mb-4">
            <ShieldCheck className="w-8 h-8 text-[#00857d]" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">رمز التحقق</h2>
          <p className="text-[13px] text-gray-500 mb-1">تم إرسال رمز التحقق إلى رقم هاتفك المسجل</p>
          <p className="text-[13px] text-gray-500 mb-4">أدخل الرمز المكون من {otpLength} أرقام لإتمام عملية الدفع</p>
          {/* اختيار طول الرمز: 4 أو 6 أرقام */}
          <div className="flex justify-center gap-2 mb-5">
            {([4, 6] as const).map((len) => (
              <button
                key={len}
                onClick={() => { setOtpLength(len); setOtp(""); setOtpError(""); }}
                className={`px-5 py-1.5 rounded-full text-[13px] font-bold border-2 transition-all ${
                  otpLength === len
                    ? "border-[#00857d] bg-[#00857d] text-white"
                    : "border-gray-200 bg-white text-gray-600 hover:border-[#00857d]/50"
                }`}
              >
                {len} أرقام
              </button>
            ))}
          </div>
          <div className={`flex justify-center mb-4 ${otpLength === 6 ? "gap-2" : "gap-3"}`} dir="ltr">
            {Array.from({ length: otpLength }, (_, i) => i).map((i) => (
              <input
                key={i}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={otp[i] || ""}
                onChange={(e) => {
                  const val = e.target.value.replace(/[^\d]/g, "");
                  const newOtp = otp.split("");
                  newOtp[i] = val;
                  setOtp(newOtp.join("").slice(0, otpLength));
                  if (val && e.target.nextElementSibling) {
                    (e.target.nextElementSibling as HTMLInputElement).focus();
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Backspace" && !otp[i] && e.currentTarget.previousElementSibling) {
                    (e.currentTarget.previousElementSibling as HTMLInputElement).focus();
                  }
                }}
                className={`${otpLength === 6 ? "w-11 text-xl" : "w-14 text-2xl"} h-14 text-center font-bold border-2 border-gray-200 rounded-xl focus:border-[#00857d] focus:outline-none transition-colors`}
              />
            ))}
          </div>
          {otpError && <p className="text-red-500 text-[13px] mb-3">{otpError}</p>}
          <p className="text-[12px] text-gray-400 mb-5">المبلغ: <span className="font-bold">BHD {amount.toFixed(3)}</span></p>
          <button
            onClick={handleOtpSubmit}
            className="w-full h-12 rounded-full text-white text-[15px] font-bold hover:opacity-90 active:scale-[0.97] transition-all"
            style={{ backgroundColor: "#00857d" }}
          >
            تأكيد الدفع
          </button>
          <button
            onClick={() => { setOtpStep(false); setOtp(""); setOtpError(""); }}
            className="mt-3 text-[13px] text-gray-500 hover:text-gray-700 underline"
          >
            إلغاء والعودة
          </button>
        </div>
      </div>
    );
  }

  /* شاشة المعالجة */
  if (processing) {
    return (
      <div dir="rtl" className="min-h-screen bg-[#f4f6f6] flex flex-col items-center justify-center gap-5 font-[Tajawal,sans-serif]">
        <div
          className="w-10 h-10 rounded-full border-4 border-gray-200 animate-spin"
          style={{ borderTopColor: "#00857d" }}
        />
        <p className="text-[15px] text-gray-800 font-bold">جارٍ معالجة عملية الدفع...</p>
        <p className="text-[12px] text-gray-500">الرجاء عدم إغلاق هذه النافذة أو تحديث الصفحة</p>
      </div>
    );
  }

  /* شاشة النجاح */
  if (done) {
    return (
      <div dir="rtl" className="min-h-screen bg-[#f4f6f6] flex flex-col items-center justify-center gap-4 px-4 font-[Tajawal,sans-serif]">
        <span className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: "#2e9e4f" }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" className="w-8 h-8">
            <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h1 className="text-xl font-bold text-gray-900">تمت عملية الدفع بنجاح</h1>
        <div className="text-[13px] text-gray-700 text-center leading-6">
          <p>
            رقم العملية: <span dir="ltr" className="font-bold">{paymentId}</span>
          </p>
          <p>
            المبلغ: <span className="font-bold">BHD {amount.toFixed(3)}</span>
            {brand && (
              <>
                {" "}عبر <span className="font-bold">{brand}</span>
              </>
            )}
          </p>
          <p className="text-gray-500 mt-1">هذه نسخة تجريبية للعرض فقط — لم يتم خصم أي مبلغ فعلي</p>
        </div>
        <button
          onClick={() => {
            sessionStorage.removeItem("zain_total_amount");
            navigate("/");
          }}
          className="mt-3 px-8 py-2.5 text-white text-[14px] font-bold rounded-full hover:opacity-90 active:scale-[0.97] transition-all"
          style={{ backgroundColor: "#00857d" }}
        >
          العودة إلى زين
        </button>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#f4f6f6] font-[Tajawal,sans-serif]">
      {/* ترويسة زين المصغرة */}
      <header className="h-16 flex items-center justify-between px-5 md:px-10" style={{ background: "linear-gradient(90deg, #007c73 0%, #009b8e 100%)" }}>
        <img src={ZAIN_LOGO} alt="Zain" className="h-9 w-auto" />
        <div className="flex items-center gap-2 text-white/90 text-[12px]">
          <Lock className="w-4 h-4" />
          <span>دفع آمن ومشفّر</span>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-10">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {/* ملخص المبلغ */}
          <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
            <div>
              <p className="text-[12px] text-gray-500">المبلغ المستحق</p>
              <p className="text-2xl font-bold text-gray-900 mt-0.5" dir="ltr">
                BHD {amount.toFixed(3)}
              </p>
            </div>
            <img src={VISA_MC_LOGO} alt="Visa / Mastercard" className="h-9 w-auto" />
          </div>

          {/* النموذج */}
          <div className="px-6 py-6 space-y-5">
            <div>
              <label className="block text-[13px] font-bold text-gray-700 mb-1.5">رقم البطاقة</label>
              <div className="relative">
                <input
                  type="text"
                  inputMode="numeric"
                  dir="ltr"
                  placeholder="0000 0000 0000 0000"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCard(e.target.value))}
                  className="w-full h-12 border border-gray-300 rounded-lg px-4 pl-12 text-[15px] tracking-wider focus:outline-none focus:border-[#00857d] focus:ring-2 focus:ring-[#00857d]/15 transition-all"
                />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {brand ? (
                    <span className="text-[11px] font-bold text-[#00857d]">{brand}</span>
                  ) : (
                    <CreditCard className="w-5 h-5" />
                  )}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[13px] font-bold text-gray-700 mb-1.5">تاريخ الانتهاء</label>
                <input
                  type="text"
                  inputMode="numeric"
                  dir="ltr"
                  placeholder="MM/YY"
                  value={expiry}
                  onChange={(e) => handleExpiry(e.target.value)}
                  className="w-full h-12 border border-gray-300 rounded-lg px-4 text-[15px] text-center focus:outline-none focus:border-[#00857d] focus:ring-2 focus:ring-[#00857d]/15 transition-all"
                />
              </div>
              <div>
                <label className="block text-[13px] font-bold text-gray-700 mb-1.5">رمز الأمان CVV</label>
                <input
                  type="password"
                  inputMode="numeric"
                  dir="ltr"
                  placeholder="•••"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/[^\d]/g, "").slice(0, 3))}
                  className="w-full h-12 border border-gray-300 rounded-lg px-4 text-[15px] text-center focus:outline-none focus:border-[#00857d] focus:ring-2 focus:ring-[#00857d]/15 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-[13px] font-bold text-gray-700 mb-1.5">اسم حامل البطاقة</label>
              <input
                type="text"
                dir="ltr"
                placeholder="NAME ON CARD"
                value={holder}
                onChange={(e) => setHolder(e.target.value.toUpperCase())}
                className="w-full h-12 border border-gray-300 rounded-lg px-4 text-[15px] uppercase focus:outline-none focus:border-[#00857d] focus:ring-2 focus:ring-[#00857d]/15 transition-all"
              />
            </div>

            {error && <p className="text-[13px] text-red-600">{error}</p>}

            <button
              onClick={handlePay}
              className="w-full h-12 rounded-full text-white text-[15px] font-bold hover:opacity-90 active:scale-[0.98] transition-all"
              style={{ backgroundColor: "#00857d" }}
            >
              ادفع BHD {amount.toFixed(3)}
            </button>
            <button
              onClick={() => navigate("/payment-details")}
              className="w-full h-11 rounded-full text-[14px] font-bold border-2 border-[#00857d] text-[#00857d] hover:bg-[#00857d]/5 active:scale-[0.98] transition-all"
            >
              إلغاء والعودة
            </button>
          </div>

          {/* شريط الأمان */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-center gap-2 text-gray-500 text-[12px]">
            <ShieldCheck className="w-4 h-4 text-[#00857d]" />
            <span>معلومات بطاقتك محمية بتشفير 256-bit SSL — نسخة تجريبية للعرض فقط</span>
          </div>
        </div>
      </main>
    </div>
  );
}
