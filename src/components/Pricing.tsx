import { motion } from "motion/react";
import { Check, MessageSquareText, ShieldAlert } from "lucide-react";
import { AGENCY_INFO, PRICING } from "../data";

export default function Pricing() {
  const getWhatsAppMessage = () => {
    return encodeURIComponent(
      `مرحباً وكالة بوست، أود الاستفسار وطلب تصميم موقع ويب لمطعمي بتكلفة تبدأ من 200 دولار.`
    );
  };

  const inclusions = [
    "منيو تفاعلي ذكي يعرض وجباتك وأطباقك بصور فائقة الشهية والأناقة.",
    "سلة مشتريات ذكية مدمجة تحسب قيمة الفاتورة تلقائياً للزبائن.",
    "إرسال فوري ومباشر لملخص الطلبات والفواتير المنظمة إلى رقم واتساب مطعمك كبسة زر واحدة.",
    "سرعة تحميل مميزة وكود برمجي خفيف مطور خصيصاً ليلائم شبكات الإنترنت والاتصالات السورية.",
    "دومين خاص بمطعمك (.com) واستضافة سحابية فائقة السرعة ومجانية للسنة الأولى.",
    "تصميم متجاوب 100% ليكون مذهلاً وواضحاً على الهواتف والأجهزة اللوحية.",
    "توليد رمز استجابة سريعة QR Code فريد لمطعمك يوضع على الطاولات لتصفح فوري وسلس.",
    "دعم فني متكامل ومرونة مطلقة لتحديث المنيو، الصور، والأسعار في أي وقت بدعم من فريقنا.",
  ];

  return (
    <section id="pricing" className="py-24 bg-[#050505] relative border-t border-white/5">
      {/* Dynamic Back-Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#F27D26]/5 blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-[#FF6321]/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            className="text-[#F27D26] font-bold text-xs uppercase tracking-widest mb-3"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            نظام تسعير واضح وبسيط لمطعمك
          </motion.div>
          
          <motion.h2
            className="text-3xl sm:text-5xl font-black text-white mb-5 tracking-tight"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            أسعار تبدأ من 200 دولار فقط
          </motion.h2>

          <motion.p
            className="text-gray-400 text-base sm:text-lg font-light leading-relaxed"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            أطلق حضورك الرقمي الفاخر بالكامل بميزانية ملائمة واستثمار ذكي. نوفر لك موقع ويب احترافي متكامل مصمم خصيصاً لتطلعاتك دون اشتراكات معقدة أو عمولات على طلبات مطعمك.
          </motion.p>
        </div>

        {/* Unified Premium Card */}
        <motion.div
          className="relative max-w-4xl mx-auto rounded-3xl bg-white/5 border border-white/10 hover:border-[#F27D26]/30 overflow-hidden shadow-2xl transition-all duration-500"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Subtle Orange Glow Bar */}
          <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-[#F27D26] to-[#FF6321]"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch divide-y lg:divide-y-0 lg:divide-x lg:divide-x-reverse divide-white/10">
            
            {/* Left Side: Standard Features Inclusions */}
            <div className="lg:col-span-7 p-8 sm:p-10 text-right">
              <h3 className="text-xl font-bold text-white mb-2">
                ما ستحصل عليه في موقع مطعمك:
              </h3>
              <p className="text-gray-400 text-xs mb-8 font-light">
                نصمم لك تجربة رقمية كاملة ترتقي بمبيعات مطعمك وتعزز ثقة وجاهزية زبائنك لطلب المأكولات.
              </p>

              {/* Inclusions Bullet Grid */}
              <div className="grid grid-cols-1 gap-4">
                {inclusions.map((inc, i) => (
                  <div key={i} className="flex items-start gap-3 justify-start">
                    <div className="min-w-[18px] h-[18px] rounded-full bg-[#F27D26]/10 border border-[#F27D26]/30 flex items-center justify-center text-[#F27D26] mt-0.5">
                      <Check className="w-3.2 h-3.2 stroke-[3]" />
                    </div>
                    <span className="text-gray-300 text-xs sm:text-sm font-medium leading-relaxed">
                      {inc}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side: High-Impact Price & Call to Action */}
            <div className="lg:col-span-5 p-8 sm:p-10 bg-black/30 flex flex-col justify-center items-center text-center">
              <span className="text-xs font-bold text-[#F27D26] bg-[#F27D26]/10 border border-[#F27D26]/20 px-4 py-1.5 rounded-full mb-4">
                عرض استثنائي لمطاعم سوريا
              </span>
              
              <div className="text-gray-400 text-sm mb-1 font-light">تبدأ تكلفة التأسيس والبرمجة من</div>
              
              <div className="flex items-baseline gap-1.5 mb-2">
                <span className="text-[#F27D26] font-black text-5xl sm:text-6xl font-mono">
                  $200
                </span>
                <span className="text-gray-400 text-xs font-medium">دفع لمرة واحدة</span>
              </div>

              <p className="text-gray-400 text-xs font-light leading-relaxed max-w-xs mb-8">
                نحن نهتم بكافة النواحي التقنية والاستضافة لتتفرغ أنت لصناعة أشهى الأطباق وإسعاد زوارك.
              </p>

              <a
                id="pricing-whatsapp-cta"
                href={`${AGENCY_INFO.whatsappUrl}?text=${getWhatsAppMessage()}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 rounded-full font-black text-sm flex items-center justify-center gap-2 bg-gradient-to-r from-[#F27D26] to-[#FF6321] text-white shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
              >
                <MessageSquareText className="w-4.5 h-4.5" />
                <span>اطلب موقع مطعمك واستشرنا مجاناً</span>
              </a>

              <div className="mt-4 text-[10px] text-gray-500 font-light">
                * نعدل المنيو ونرفع الوجبات الأولى مجاناً كهدية ترحيبية بالانطلاق
              </div>
            </div>

          </div>
        </motion.div>

        {/* Localized payment currencies notes for Syria */}
        <div className="mt-12 bg-white/5 border border-white/10 rounded-2xl p-5 flex items-center gap-3 max-w-2xl mx-auto justify-center text-center">
          <ShieldAlert className="w-5 h-5 text-amber-500 flex-shrink-0" />
          <p className="text-xs text-gray-400">
            * لتسهيل المعاملات ودعم مطاعم سوريا الشقيقة، يمكنك سداد التكلفة بالعملة المحلية الليرة السورية أو بما يعادلها، وندعم التحويل المالي عبر مكاتب الحوالات المعروفة كالهرم وفؤاد.
          </p>
        </div>

      </div>
    </section>
  );
}
