/**
 * صفحة بيانات الدفع (الخطوة الثانية) — نسخة مطابقة لصفحة زين البحرين
 * المرجع: https://www.bh.zain.com/ar/quick-pay/postpaid-recharge
 * الألوان: تدرج هيدر #004E5C→#00A18F | teal #00747A | فوتر #0e0e0e | RTL كامل
 */
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";
import { ChevronDown } from "lucide-react";
import {
  TopBar,
  Header,
  Breadcrumb,
  Footer,
  ChatButton,
  Stepper,
  BENEFIT_PAY_LOGO,
  VISA_LOGO,
  DEBIT_CARD_LOGO,
  ZAKAT_LOGO,
  ZAKAT_LOGO_2,
  BH_FLAG,
} from "@/components/ZainLayout";

const fmt = (n: number) => `${n.toFixed(3)} د.ب.`;

/* راديو مخصص بنمط زين */
function ZainRadio({
  checked,
  label,
  onChange,
}: {
  checked: boolean;
  label: string;
  onChange: () => void;
}) {
  return (
    <button type="button" onClick={onChange} className="flex items-center gap-2 group">
      <span
        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
          checked ? "border-[#004e5c]" : "border-gray-300 group-hover:border-gray-400"
        }`}
      >
        {checked && <span className="w-2.5 h-2.5 rounded-full bg-[#004e5c]" />}
      </span>
      <span className={`text-[14px] ${checked ? "text-gray-900 font-semibold" : "text-gray-600"}`}>
        {label}
      </span>
    </button>
  );
}

export default function PaymentDetails() {
  const [, navigate] = useLocation();
  const [serviceNumber, setServiceNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [payScope, setPayScope] = useState<"all" | "one">("all");
  const [donationOpen, setDonationOpen] = useState(false);
  const [donationChoice, setDonationChoice] = useState<"none" | "0.100" | "0.300" | "custom">("none");
  const [customDonation, setCustomDonation] = useState("");
  const [payMethod, setPayMethod] = useState<"" | "benefitpay" | "credit" | "debit">("");

  // استرجاع رقم الخدمة، وإلا العودة للصفحة الأولى
  useEffect(() => {
    const saved = sessionStorage.getItem("zain_service_number");
    if (!saved) {
      navigate("/");
      return;
    }
    setServiceNumber(saved);
  }, [navigate]);

  const billAmount = parseFloat(amount) || 0;
  const donationAmount =
    donationChoice === "0.100"
      ? 0.1
      : donationChoice === "0.300"
        ? 0.3
        : donationChoice === "custom"
          ? parseFloat(customDonation) || 0
          : 0;
  const total = billAmount + donationAmount;

  const canPay = billAmount > 0 && payMethod !== "";

  const handlePay = () => {
    if (!canPay) return;
    if (payMethod === "benefitpay") {
      toast.error("هذه خدمة غير متاحة حالياً");
      return;
    }
    if (payMethod === "debit") {
      sessionStorage.setItem("zain_total_amount", String(total));
      navigate("/benefit-gateway");
      return;
    }
    if (payMethod === "credit") {
      sessionStorage.setItem("zain_total_amount", String(total));
      navigate("/credit-card");
      return;
    }
  };

  const amountOnly = (v: string) => v.replace(/[^\d.]/g, "").slice(0, 8);

  const payMethods = [
    { id: "benefitpay" as const, label: "Benefit Pay", logo: BENEFIT_PAY_LOGO, latin: true },
    { id: "credit" as const, label: "بطاقة الإئتمان", logo: VISA_LOGO, latin: false },
    { id: "debit" as const, label: "بطاقة الصراف الآلي", logo: DEBIT_CARD_LOGO, latin: false },
  ];

  return (
    <div dir="rtl" className="min-h-screen flex flex-col bg-white">
      <TopBar />
      <Header />
      <Breadcrumb />
      <main className="flex-1 bg-[#fafafa] py-10 md:py-12">
        <div className="container">
          <h1 className="text-center text-3xl md:text-[34px] font-bold text-gray-900 mb-8">
            الدفع السريع
          </h1>

          <Stepper current={1} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {/* العمود الرئيسي */}
            <div className="lg:col-span-2 space-y-6">
              {/* بطاقة رقم الخدمة والمبلغ */}
              <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.07)] p-6 md:p-8">
                <h2 className="text-[17px] font-semibold text-gray-800 mb-5">رقم الخدمة</h2>
                <div className="flex items-center gap-3 mb-4">
                  <input
                    type="text"
                    value={serviceNumber}
                    disabled
                    placeholder="رقم الخدمة"
                    className="flex-1 h-12 px-4 rounded-lg border border-gray-300 bg-gray-50 text-[15px] text-gray-700"
                  />
                  <button
                    onClick={() => navigate("/")}
                    className="h-11 px-7 rounded-full border-2 border-[#00747a] text-[#00747a] text-[14px] font-semibold hover:bg-[#00747a] hover:text-white active:scale-[0.97] transition-all shrink-0"
                  >
                    تغيير
                  </button>
                </div>
                <div className="relative mb-5">
                  <input
                    type="text"
                    inputMode="decimal"
                    value={amount}
                    onChange={(e) => setAmount(amountOnly(e.target.value))}
                    placeholder="ادخل المبلغ"
                    className="w-full h-12 pr-4 pl-16 rounded-lg border border-gray-300 text-[15px] placeholder:text-gray-400 focus:outline-none focus:border-[#00747a] focus:ring-2 focus:ring-[#00747a]/20 transition-all"
                  />
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[14px] font-bold text-gray-700">
                    د.ب.
                  </span>
                </div>
                <div className="flex items-center gap-8 mb-6">
                  <ZainRadio
                    checked={payScope === "all"}
                    label="الدفع لجميع الأرقام"
                    onChange={() => setPayScope("all")}
                  />
                  <ZainRadio
                    checked={payScope === "one"}
                    label="الدفع لرقم واحد"
                    onChange={() => setPayScope("one")}
                  />
                </div>

                {/* التبرع للأعمال الخيرية */}
                <div className="border border-gray-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setDonationOpen(!donationOpen)}
                    className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-[15px] font-semibold text-gray-800">
                        التبرع للأعمال الخيرية
                      </span>
                      <img src={ZAKAT_LOGO} alt="صندوق الزكاة" className="h-6 w-auto" />
                      <img src={BH_FLAG} alt="البحرين" className="h-5 w-5 rounded-full object-cover" />
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
                        donationOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      donationOpen ? "max-h-72 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="px-4 pb-4 pt-1 border-t border-gray-100">
                      <p className="text-[13px] text-gray-600 leading-relaxed mb-4">
                        تبرع بصدقتك عبر صندوق الزكاة والصدقات التابع لوزارة العدل والشؤون الاسلامية
                        والاوقاف لصرفها في اوجه البر ومشاريعه المعتمدة على مدار السنة، ولمزيد من
                        المعلومات يمكنكم زيارة{" "}
                        <a
                          href="https://www.islam.gov.bh/"
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#00747a] underline"
                        >
                          islam.gov.bh
                        </a>
                      </p>
                      <div className="flex flex-wrap items-center gap-6">
                        <ZainRadio
                          checked={donationChoice === "0.100"}
                          label="0.100 د.ب."
                          onChange={() => setDonationChoice("0.100")}
                        />
                        <ZainRadio
                          checked={donationChoice === "0.300"}
                          label="0.300 د.ب."
                          onChange={() => setDonationChoice("0.300")}
                        />
                        <ZainRadio
                          checked={donationChoice === "custom"}
                          label="ادخل مبلغ اخر"
                          onChange={() => setDonationChoice("custom")}
                        />
                        <input
                          type="text"
                          inputMode="decimal"
                          value={customDonation}
                          onChange={(e) => {
                            setCustomDonation(amountOnly(e.target.value));
                            setDonationChoice("custom");
                          }}
                          placeholder="0.000 د.ب."
                          className="w-32 h-10 px-3 rounded-lg border border-gray-300 text-[14px] placeholder:text-gray-400 focus:outline-none focus:border-[#00747a] focus:ring-2 focus:ring-[#00747a]/20 transition-all"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* بطاقة اختيار طريقة الدفع */}
              <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.07)] p-6 md:p-8">
                <h2 className="text-[17px] font-semibold text-gray-800 mb-5">اختر طريقة الدفع</h2>
                <div className="grid grid-cols-3 gap-4 max-w-lg">
                  {payMethods.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setPayMethod(m.id)}
                      className={`flex flex-col items-center justify-center gap-2.5 h-28 rounded-xl border-2 transition-all active:scale-[0.97] ${
                        payMethod === m.id
                          ? "border-[#00747a] bg-[#00747a]/5 shadow-[0_2px_12px_rgba(0,116,122,0.15)]"
                          : "border-gray-200 hover:border-gray-300 bg-white"
                      }`}
                    >
                      <img src={m.logo} alt={m.label} className="h-9 w-auto object-contain" />
                      <span
                        className="text-[12px] text-gray-700 font-medium"
                        style={m.latin ? { fontFamily: "'Nunito Sans', sans-serif" } : undefined}
                      >
                        {m.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* عمود ملخص بيانات الدفع */}
            <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.07)] p-6 lg:sticky lg:top-24">
              <h2 className="text-[17px] font-semibold text-gray-800 mb-5">بيانات الدفع</h2>
              <dl className="space-y-0 text-[14px]">
                <div className="flex items-center justify-between py-3">
                  <dt className="text-gray-600">رقم الخدمة</dt>
                  <dd className="font-bold text-gray-900" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>
                    {serviceNumber}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3 bg-gray-50 -mx-6 px-6">
                  <dt className="text-gray-600">مبلغ الفاتورة</dt>
                  <dd className="font-bold text-gray-900">{fmt(billAmount)}</dd>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <dt className="text-gray-600">مبلغ التبرع</dt>
                  <dd className="font-bold text-gray-900">{fmt(donationAmount)}</dd>
                </div>
                <div className="flex items-center justify-between py-4">
                  <dt className="font-bold text-gray-900">المبلغ الإجمالي</dt>
                  <dd className="font-bold text-[#00747a] text-[16px]">{fmt(total)}</dd>
                </div>
              </dl>
              <button
                onClick={handlePay}
                disabled={!canPay}
                className={`w-full h-12 rounded-full text-[15px] font-semibold transition-all ${
                  canPay
                    ? "bg-[#00747a] text-white hover:bg-[#00636a] active:scale-[0.98]"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
              >
                ادفع الآن
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <ChatButton />
    </div>
  );
}
