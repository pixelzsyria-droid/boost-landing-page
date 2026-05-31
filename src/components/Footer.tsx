import { Phone, Mail, MapPin, Globe2 } from "lucide-react";
import { AGENCY_INFO } from "../data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-[#050505] text-gray-400 py-12 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          
          {/* Column 1: Brand & Desc */}
          <div className="md:col-span-5 flex flex-col items-start text-right">
            <div className="flex items-center gap-2 group mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-[#F27D26] to-[#FF6321] flex items-center justify-center font-bold text-lg text-black">
                B
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-black text-white tracking-wide">
                  BOOST
                </span>
                <span className="text-[9px] text-[#FF6321] font-bold -mt-1 tracking-widest uppercase">
                  Agency
                </span>
              </div>
            </div>
            <p className="text-sm font-light leading-relaxed max-w-sm mb-6 text-gray-400">
              الوكالة البرمجية الأولى والوحيدة المتخصصة بشكل حصري في تصميم وتطوير المواقع والمنيو التفاعلي للمطاعم والكافيهات السورية. غايتنا مبيعات أعلى لك وعرض مثير لشهية زبائنك.
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="md:col-span-3 text-right">
            <h4 className="text-white font-bold text-sm mb-4">أقسام موقعنا</h4>
            <ul className="space-y-2.5 text-sm font-light">
              <li>
                <a href="#hero" className="hover:text-[#F27D26] transition-colors">الرئيسية</a>
              </li>
              <li>
                <a href="#benefits" className="hover:text-[#F27D26] transition-colors">مزايا وفوائد</a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-[#F27D26] transition-colors">سابقة أعمالنا</a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#F27D26] transition-colors">أسعار الباقات</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#F27D26] transition-colors">الأسئلة الشائعة</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Info */}
          <div className="md:col-span-4 text-right">
            <h4 className="text-white font-bold text-sm mb-4">تواصل معنا</h4>
            <ul className="space-y-3.5 text-sm font-light">
              <li className="flex items-center gap-3 justify-start">
                <Phone className="w-4.5 h-4.5 text-[#F27D26] flex-shrink-0" />
                <a href={`tel:${AGENCY_INFO.phone}`} className="hover:text-[#F27D26] font-mono" dir="ltr">
                  {AGENCY_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-3 justify-start">
                <Mail className="w-4.5 h-4.5 text-[#F27D26] flex-shrink-0" />
                <a href={`mailto:${AGENCY_INFO.email}`} className="hover:text-[#F27D26] font-mono">
                  {AGENCY_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-3 justify-start">
                <MapPin className="w-4.5 h-4.5 text-[#F27D26] flex-shrink-0" />
                <span>الجمهورية العربية السورية (دمشق / حلب)</span>
              </li>
              <li className="flex items-center gap-3 justify-start">
                <Globe2 className="w-4.5 h-4.5 text-[#F27D26] flex-shrink-0" />
                <span>تصاميم سحابية خفيفة تعمل في أي تغطية إنترنت</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar Credits */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <p className="text-xs font-light">
            جميع الحقوق محفوظة &copy; {currentYear} لوكالة <span className="text-[#F27D26] font-bold">BOOST</span> لتصميم مواقع المطاعم.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-white/5 border border-white/10 px-2.5 py-1 rounded-md text-gray-500 uppercase font-bold tracking-widest">
              Syria Web Agency
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
