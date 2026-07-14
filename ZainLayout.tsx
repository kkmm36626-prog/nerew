/**
 * مكونات مشتركة لصفحات الدفع السريع — نسخة زين البحرين
 * الألوان: تدرج هيدر #004E5C→#00A18F | teal #00747A | فوتر #0e0e0e | RTL كامل
 */
import { toast } from "sonner";
import {
  ShoppingCart,
  User,
  ChevronDown,
  ChevronLeft,
  MessageCircle,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";

export const ZAIN_LOGO_WHITE = "/manus-storage/Zain-Logo-White_ffbdaf70.svg";
export const ZAIN_LOGO_FOOTER = "/manus-storage/zain-logo-footer_e3829a89.png";
export const BH_FLAG = "/manus-storage/bh-flag_76c6e4b3.svg";
export const APP_BANNER = "/manus-storage/zain-app-banner_8a79f7c9.png";
export const BENEFIT_PAY_LOGO = "/manus-storage/benefitpay_0e8b5937.png";
export const VISA_LOGO = "/manus-storage/visa_ec32f356.png";
export const DEBIT_CARD_LOGO = "/manus-storage/debit-card_6fc1dbeb.jpeg";
export const ZAKAT_LOGO = "/manus-storage/zakat_53137c7c.png";
export const ZAKAT_LOGO_2 = "/manus-storage/zakat-logo2_490f4324.png";

export const comingSoon = () => toast("هذه الخاصية للعرض فقط في هذه النسخة التجريبية");

/* ------------------------------ الشريط العلوي ------------------------------ */
export function TopBar() {
  const links = ["الأفراد", "الأعمال", "زين البحرين", "Zain eSports", "Zain Insure"];
  return (
    <div className="bg-black text-white text-[13px]">
      <div className="container flex items-center justify-between h-9">
        <nav className="flex items-center gap-5">
          {links.map((l, i) => (
            <button
              key={l}
              onClick={comingSoon}
              className={`transition-colors hover:text-[#3fd6c5] ${i === 2 ? "text-[#3fd6c5]" : "text-white/85"}`}
            >
              {l}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <button onClick={comingSoon} className="flex items-center gap-1.5 text-white/85 hover:text-white transition-colors">
            <img src={BH_FLAG} alt="البحرين" className="w-4 h-4 rounded-full object-cover" />
            <span>البحرين</span>
            <ChevronDown className="w-3 h-3" />
          </button>
          <span className="text-white/30">|</span>
          <button onClick={comingSoon} className="text-white/85 hover:text-white transition-colors" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>
            English
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ الهيدر الرئيسي ------------------------------ */
export function Header() {
  return (
    <header className="zain-gradient text-white sticky top-0 z-40 shadow-md">
      <div className="container flex items-center justify-between h-16">
        <div className="flex items-center gap-10">
          <a href="/" className="shrink-0">
            <img src={ZAIN_LOGO_WHITE} alt="Zain" className="h-9 w-auto" />
          </a>
          <nav className="hidden md:flex items-center gap-7 text-[15px]">
            <button onClick={comingSoon} className="flex items-center gap-1 text-white/90 hover:text-white transition-colors">
              المتجر الإلكتروني
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            <button onClick={comingSoon} className="flex items-center gap-1 text-white/90 hover:text-white transition-colors">
              خدمات
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            <a href="/" className="font-semibold border-b-2 border-white pb-0.5">
              الدفع السريع
            </a>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={comingSoon} aria-label="سلة التسوق" className="hover:opacity-80 transition-opacity">
            <ShoppingCart className="w-5 h-5" />
          </button>
          <button onClick={comingSoon} aria-label="حسابي" className="hover:opacity-80 transition-opacity">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}

/* ------------------------------ مسار التنقل ------------------------------ */
export function Breadcrumb() {
  return (
    <div className="bg-white shadow-[0_2px_6px_rgba(0,0,0,0.06)] relative z-10">
      <div className="container flex items-center gap-2 h-11 text-[13px]">
        <a href="/" className="text-[#00747a] hover:underline">
          الصفحة الرئيسية
        </a>
        <ChevronLeft className="w-3.5 h-3.5 text-gray-400" />
        <span className="text-gray-600">الدفع السريع</span>
      </div>
    </div>
  );
}

/* ------------------------------ الفوتر ------------------------------ */
function FooterColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-white font-bold text-[15px] mb-4">{title}</h3>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item}>
            <button
              onClick={comingSoon}
              className="text-gray-400 text-[13px] hover:text-white transition-colors flex items-center gap-1.5 text-right"
            >
              <span className="text-[#00a18f]">&laquo;</span>
              {item}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function Footer() {
  const socials = [
    { icon: Facebook, href: "https://www.facebook.com/ZainBahrain/", label: "Facebook" },
    { icon: Instagram, href: "https://www.instagram.com/zainbahrain/", label: "Instagram" },
    { icon: Linkedin, href: "https://www.linkedin.com/company/zain-bahrain/", label: "LinkedIn" },
    { icon: XIcon, href: "https://twitter.com/zainbahrain", label: "X" },
    { icon: Youtube, href: "https://www.youtube.com/ZainBahrainTV", label: "YouTube" },
  ];

  return (
    <footer className="bg-[#0e0e0e]">
      <div className="container py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="space-y-8">
            <FooterColumn
              title="الباقات"
              items={["باقات الموبايل", "باقات الإنترنت", "باقات العائلة"]}
            />
            <div>
              <h3 className="text-white font-bold text-[15px] mb-4" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>
                Follow Us
              </h3>
              <div className="flex items-center gap-2.5">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center text-gray-300 hover:text-white hover:border-white transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <FooterColumn
            title="الأجهزة"
            items={["أجهزة الـiPad، التابليت والكمبيوتر الشخصي", "الإكسسوارات", "أجهزة اللعب"]}
          />
          <FooterColumn title="My Zain" items={["Zain Passes", "Roaming", "الترفيه"]} />
          <FooterColumn
            title="المساعدة"
            items={[
              "نبذة عن زين",
              "الشروط والأحكام العامة",
              "الدعم والمساعدة",
              "ضريبة القيمة المضافة",
              "خريطة التغطية",
              "قواعد الممارسة",
            ]}
          />
        </div>
      </div>

      {/* الشريط السفلي */}
      <div className="zain-gradient-bottom">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4 py-4">
          <div className="flex items-center gap-4">
            <img src={ZAIN_LOGO_FOOTER} alt="Zain" className="h-6 w-auto brightness-0 invert" />
            <p className="text-white/90 text-[13px]">
              حقوق النشر 2026 زين، جميع الحقوق محفوظة.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-white text-[13px] font-semibold">حمل تطبيق زين</span>
            <div className="flex items-center gap-2">
              <a
                href="https://apps.apple.com/bh/app/zain-bahrain/id594243362"
                target="_blank"
                rel="noreferrer"
                className="bg-black text-white text-[10px] px-3 py-1.5 rounded-md border border-gray-600 hover:border-white transition-colors flex items-center gap-1"
                style={{ fontFamily: "'Nunito Sans', sans-serif" }}
              >
                 App Store
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.infosys.zain.selfcare&hl=ar"
                target="_blank"
                rel="noreferrer"
                className="bg-black text-white text-[10px] px-3 py-1.5 rounded-md border border-gray-600 hover:border-white transition-colors flex items-center gap-1"
                style={{ fontFamily: "'Nunito Sans', sans-serif" }}
              >
                &#9654; Google Play
              </a>
              <a
                href="https://consumer.huawei.com"
                target="_blank"
                rel="noreferrer"
                className="bg-black text-white text-[10px] px-3 py-1.5 rounded-md border border-gray-600 hover:border-white transition-colors"
                style={{ fontFamily: "'Nunito Sans', sans-serif" }}
              >
                AppGallery
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------ زر الدردشة العائم ------------------------------ */
export function ChatButton() {
  return (
    <button
      onClick={comingSoon}
      aria-label="الدردشة المباشرة"
      className="fixed bottom-5 left-5 z-50 rounded-2xl bg-white shadow-[0_4px_16px_rgba(0,0,0,0.2)] flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
      style={{ width: 52, height: 52 }}
    >
      <MessageCircle className="w-6 h-6 text-[#4a2a5c]" />
    </button>
  );
}

/* ------------------------------ مؤشر الخطوات (Stepper) ------------------------------ */
export function Stepper({ current }: { current: 1 | 2 }) {
  return (
    <div className="max-w-4xl mx-auto mb-10">
      <div className="grid grid-cols-3 text-center text-[13px]">
        {/* تم التحقق */}
        <div className="flex flex-col items-center gap-2">
          <span className="w-7 h-7 rounded-full bg-[#004e5c] text-white flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-3.5 h-3.5">
              <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="text-[#004e5c] font-semibold">تم التحقق</span>
        </div>
        {/* بيانات الدفع */}
        <div className="flex flex-col items-center gap-2">
          <span
            className={`w-7 h-7 rounded-full flex items-center justify-center text-[13px] font-bold ${
              current === 1 ? "bg-[#00a18f] text-white" : "bg-[#004e5c] text-white"
            }`}
          >
            {current === 1 ? "1" : "✓"}
          </span>
          <span className={current === 1 ? "text-[#00747a] font-semibold" : "text-[#004e5c] font-semibold"}>
            بيانات الدفع
          </span>
        </div>
        {/* اكمال الدفع */}
        <div className="flex flex-col items-center gap-2">
          <span
            className={`w-7 h-7 rounded-full flex items-center justify-center text-[13px] font-bold ${
              current === 2 ? "bg-[#00a18f] text-white" : "bg-gray-300 text-gray-500"
            }`}
          >
            2
          </span>
          <span className={current === 2 ? "text-[#00747a] font-semibold" : "text-gray-400"}>اكمال الدفع</span>
        </div>
      </div>
      {/* خط التقدم */}
      <div className="mt-3 h-1 w-full bg-gray-200 rounded-full overflow-hidden flex flex-row-reverse">
        <div
          className="h-full bg-gradient-to-l from-[#004e5c] to-[#00a18f] transition-all duration-500"
          style={{ width: current === 1 ? "58%" : "100%" }}
        />
      </div>
    </div>
  );
}
