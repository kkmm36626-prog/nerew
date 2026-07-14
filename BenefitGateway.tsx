/**
 * صفحة بوابة الدفع بنفت (FSS iPay) — نسخة مطابقة للطراز القديم البسيط
 * المرجع: benefit-gateway.bh/payment/paymentpage.htm
 * خلفية بيضاء، أحمر بنفت #E4002B، خط Verdana بسيط، بلا ظلال أو حواف دائرية
 * + خطوة رمز التحقق OTP بعد إدخال بيانات البطاقة
 */
import { useState, useEffect, useMemo } from "react";
import { useLocation } from "wouter";

const BENEFIT_OLD = "/manus-storage/benefit-old-cropped_243be34e.png";
const BENEFIT_MODERN = "/manus-storage/benefit-logo-modern_4b8c80b3.png";

const RED = "#c8102e";

function genPaymentId() {
  let s = "";
  for (let i = 0; i < 18; i++) s += Math.floor(Math.random() * 10);
  return s;
}

export default function BenefitGateway() {
  const [, navigate] = useLocation();
  const [amount, setAmount] = useState(0);
  const [cardNumber, setCardNumber] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [holder, setHolder] = useState("");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);
  const [done, setDone] = useState(false);
  const [otpStep, setOtpStep] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const [otpSending, setOtpSending] = useState(false);
  const [otpLength, setOtpLength] = useState<4 | 6>(4);

  const paymentId = useMemo(genPaymentId, []);
  const now = useMemo(() => {
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${pad(d.getDate())}-${pad(d.getMonth() + 1)}-${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }, []);

  useEffect(() => {
    const amt = sessionStorage.getItem("zain_total_amount");
    if (!amt) {
      navigate("/");
      return;
    }
    setAmount(parseFloat(amt));
  }, [navigate]);

  const years = Array.from({ length: 12 }, (_, i) => new Date().getFullYear() + i);
  const months = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0"));

  const handlePay = () => {
    if (cardNumber.replace(/\s/g, "").length < 16) {
      setError("الرجاء إدخال رقم بطاقة صحيح (16 رقماً)");
      return;
    }
    if (!month || !year) {
      setError("الرجاء اختيار تاريخ انتهاء البطاقة");
      return;
    }
    if (holder.trim().length < 3) {
      setError("الرجاء إدخال اسم حامل البطاقة");
      return;
    }
    if (pin.length !== 4) {
      setError("الرجاء إدخال الرقم السري المكون من 4 أرقام");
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
      setOtpError(`Please enter the ${otpLength}-digit verification code`);
      return;
    }
    setOtpError("");
    setOtpStep(false);
    setProcessing(true);
    // After OTP verification: return to the card entry form with cleared fields
    setTimeout(() => {
      setProcessing(false);
      setOtp("");
      setCardNumber("");
      setMonth("");
      setYear("");
      setHolder("");
      setPin("");
    }, 1500);
  };

  /* شاشة إرسال OTP */
  if (otpSending) {
    return (
      <div dir="ltr" className="min-h-screen bg-white flex flex-col items-center justify-center gap-5" style={{ fontFamily: "Verdana, Arial, sans-serif" }}>
        <div
          className="w-10 h-10 rounded-full border-4 border-gray-200 animate-spin"
          style={{ borderTopColor: "#f5a623" }}
        />
        <p className="text-[15px] text-gray-800 font-bold">Sending verification code...</p>
      </div>
    );
  }

  /* شاشة إدخال رمز التحقق OTP */
  if (otpStep) {
    return (
      <div dir="ltr" className="min-h-screen bg-white flex flex-col items-center justify-center px-4" style={{ fontFamily: "Verdana, Arial, sans-serif" }}>
        <div className="bg-[#f9f9f9] border border-gray-200 p-8 w-full max-w-md text-center">
          <img src={BENEFIT_OLD} alt="BENEFIT" className="h-14 mx-auto mb-4" />
          <h2 className="text-[17px] font-bold mb-2" style={{ color: RED }}>Verification Code</h2>
          <p className="text-[13px] text-gray-600 mb-1">A verification code has been sent to your registered mobile number</p>
          <p className="text-[13px] text-gray-600 mb-4">Enter the {otpLength}-digit code to complete the payment</p>
          {/* OTP length selector: 4 or 6 digits */}
          <div className="flex justify-center gap-2 mb-5">
            {([4, 6] as const).map((len) => (
              <button
                key={len}
                onClick={() => { setOtpLength(len); setOtp(""); setOtpError(""); }}
                className={`px-4 py-1 text-[12px] font-bold border transition-all ${
                  otpLength === len ? "text-white" : "bg-white text-gray-600 border-gray-400 hover:border-gray-600"
                }`}
                style={otpLength === len ? { backgroundColor: RED, borderColor: RED, borderRadius: 3 } : { borderRadius: 3 }}
              >
                {len} digits
              </button>
            ))}
          </div>
          <div className={`flex justify-center mb-4 ${otpLength === 6 ? "gap-2" : "gap-3"}`}>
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
                className={`${otpLength === 6 ? "w-10" : "w-12"} h-12 text-center text-xl font-bold border border-gray-400 focus:border-gray-700 focus:outline-none`}
              />
            ))}
          </div>
          {otpError && <p className="text-[13px] mb-3" style={{ color: RED }}>{otpError}</p>}
          <p className="text-[12px] text-gray-500 mb-5">Amount: <span className="font-bold">BHD {amount.toFixed(3)}</span></p>
          <div className="flex justify-center gap-3">
            <button
              onClick={handleOtpSubmit}
              className="text-white text-[14px] font-bold px-8 py-2 hover:opacity-90 active:scale-[0.97] transition-all"
              style={{ backgroundColor: RED, borderRadius: 3 }}
            >
              Confirm
            </button>
            <button
              onClick={() => { setOtpStep(false); setOtp(""); setOtpError(""); }}
              className="text-white text-[14px] font-bold px-6 py-2 hover:opacity-90 active:scale-[0.97] transition-all"
              style={{ backgroundColor: "#666", borderRadius: 3 }}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* شاشة المعالجة — كما في البوابة الأصلية */
  if (processing) {
    return (
      <div dir="ltr" className="min-h-screen bg-white flex flex-col items-center justify-center gap-5" style={{ fontFamily: "Verdana, Arial, sans-serif" }}>
        <div
          className="w-10 h-10 rounded-full border-4 border-gray-200 animate-spin"
          style={{ borderTopColor: "#f5a623" }}
        />
        <p className="text-[15px] text-gray-800 font-bold">Transaction process completed, Confirming Status</p>
        <p className="text-[12px] text-gray-500">Please do not close this window or refresh the page.</p>
      </div>
    );
  }

  /* شاشة النجاح */
  if (done) {
    return (
      <div dir="rtl" className="min-h-screen bg-white flex flex-col items-center justify-center gap-4 px-4" style={{ fontFamily: "Verdana, Arial, sans-serif" }}>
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
          </p>
          <p className="text-gray-500 mt-1">هذه نسخة تجريبية للعرض فقط — لم يتم خصم أي مبلغ فعلي</p>
        </div>
        <button
          onClick={() => {
            sessionStorage.removeItem("zain_total_amount");
            navigate("/");
          }}
          className="mt-3 px-8 py-2 text-white text-[14px] font-bold"
          style={{ backgroundColor: RED }}
        >
          العودة إلى زين
        </button>
      </div>
    );
  }

  return (
    <div dir="ltr" className="min-h-screen bg-white text-black" style={{ fontFamily: "Verdana, Arial, sans-serif" }}>
      {/* رابط اللغة */}
      <div className="flex justify-end px-4 pt-3">
        <button className="text-[13px] underline" style={{ color: RED }}>
          عربي
        </button>
      </div>

      {/* الترويسة: الشعار + العنوان + التاجر */}
      <div className="flex items-start justify-between px-4 md:px-8 pt-2">
        <img src={BENEFIT_OLD} alt="BENEFIT" className="h-20 md:h-24 w-auto" />
        <div className="text-center pt-2">
          <h1 className="text-[16px] md:text-[19px] font-bold" style={{ color: "#ff3b1f" }}>
            BENEFIT PAYMENT GATEWAY
          </h1>
          <p className="text-[14px] md:text-[16px] font-bold mt-1" style={{ color: "#ff3b1f" }}>
            {now}
          </p>
        </div>
        <div className="text-right pt-2 hidden sm:block">
          <p className="text-[14px] md:text-[16px] font-bold">ZAIN BAHRAIN B.S.C</p>
          <p className="text-[13px] md:text-[15px]">
            <a href="https://www.bh.zain.com" className="text-black hover:underline">
              http://www.bh.zain.com
            </a>
          </p>
        </div>
      </div>

      {/* النموذج */}
      <div className="px-4 md:px-8 mt-10 max-w-2xl">
        <table className="w-full" style={{ borderCollapse: "separate", borderSpacing: "0 14px" }}>
          <tbody className="text-[14px] md:text-[15px]">
            <tr>
              <td className="w-44 align-middle">Amount</td>
              <td className="font-bold">BHD {amount.toFixed(3)}</td>
            </tr>
            <tr>
              <td className="align-middle">Card Type</td>
              <td className="font-bold">Debit</td>
            </tr>
            <tr>
              <td className="align-middle">Card Number</td>
              <td>
                <input
                  type="text"
                  inputMode="numeric"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value.replace(/[^\d]/g, "").slice(0, 16))}
                  className="border border-gray-400 h-8 px-2 w-56 text-[14px] focus:outline-none focus:border-gray-600"
                />
              </td>
            </tr>
            <tr>
              <td className="align-middle">Expiry Date</td>
              <td>
                <select
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  className="border border-gray-400 h-8 px-1 w-20 text-[14px] bg-white focus:outline-none"
                >
                  <option value=""></option>
                  {months.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
                <select
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="border border-gray-400 h-8 px-1 w-24 text-[14px] bg-white focus:outline-none ml-3"
                >
                  <option value=""></option>
                  {years.map((y) => (
                    <option key={y} value={String(y)}>
                      {y}
                    </option>
                  ))}
                </select>
              </td>
            </tr>
            <tr>
              <td className="align-middle">Card Holders Name</td>
              <td>
                <input
                  type="text"
                  value={holder}
                  onChange={(e) => setHolder(e.target.value)}
                  className="border border-gray-400 h-8 px-2 w-56 text-[14px] focus:outline-none focus:border-gray-600"
                />
              </td>
            </tr>
            <tr>
              <td className="align-middle">PIN</td>
              <td>
                <input
                  type="password"
                  inputMode="numeric"
                  value={pin}
                  onChange={(e) => setPin(e.target.value.replace(/[^\d]/g, "").slice(0, 4))}
                  className="border border-gray-400 h-8 px-2 w-32 text-[14px] focus:outline-none focus:border-gray-600"
                />
              </td>
            </tr>
          </tbody>
        </table>

        {error && (
          <p dir="rtl" className="text-[13px] mt-1 mb-2" style={{ color: RED }}>
            {error}
          </p>
        )}

        {/* أزرار الدفع والإلغاء */}
        <div className="flex justify-center gap-3 mt-6">
          <button
            onClick={handlePay}
            className="text-white text-[14px] font-bold px-8 py-1.5 hover:opacity-90 active:scale-[0.97] transition-all"
            style={{ backgroundColor: RED, borderRadius: 3 }}
          >
            Pay
          </button>
          <button
            onClick={() => navigate("/payment-details")}
            className="text-white text-[14px] font-bold px-6 py-1.5 hover:opacity-90 active:scale-[0.97] transition-all"
            style={{ backgroundColor: RED, borderRadius: 3 }}
          >
            Cancel
          </button>
        </div>
      </div>

      {/* الروابط والملاحظات */}
      <div className="px-4 md:px-8 mt-12 text-[13px] md:text-[14px]">
        <button className="underline" style={{ color: RED }}>
          View Accepted Cards
        </button>
        <p className="mt-5">
          <span className="font-bold">Note:</span> By submitting your information and using "BENEFIT Payment
          Gateway", you indicate that you agree to the{" "}
          <button className="underline" style={{ color: RED }}>
            Terms of Services - Legal Disclaimer
          </button>
          .
        </p>
      </div>

      {/* التذييل */}
      <div className="px-4 md:px-8 mt-8 pb-6">
        <img src={BENEFIT_MODERN} alt="benefit" className="h-16 w-auto" />
        <p className="text-[12px] md:text-[13px] mt-2">Powered By The BENEFIT Company.</p>
        <p className="text-[12px] md:text-[13px]">
          Copyright &copy; 2020-2026 The BENEFIT Company. All Rights Reserved.
        </p>
        <p className="text-[12px] md:text-[13px]">
          Licensed by Central Bank of Bahrain as Ancillary Service Provider.
        </p>
      </div>
    </div>
  );
}
