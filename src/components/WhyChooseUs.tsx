import { motion } from "motion/react";
import * as LucideIcons from "lucide-react";
import { ADVANTAGES } from "../data";

function AdvantageIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = (LucideIcons as any)[name];
  if (!IconComponent) {
    return <LucideIcons.CheckSquare className={className} />;
  }
  return <IconComponent className={className} />;
}

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Absolute floating lights */}
      <div className="absolute top-1/3 left-0 w-80 h-80 rounded-full bg-[#F27D26]/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Visual Accents Column (Right Side in standard grid layout, but Left visual in RTL) */}
          <motion.div
            className="lg:col-span-5 order-2 lg:order-1 relative flex justify-center"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Visual Box detailing stats points inside Syria's digital ecosystem */}
            <div className="w-full max-w-[380px] bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl relative glow-soft">
              {/* Highlight Lines */}
              <div className="absolute top-0 right-10 left-10 h-0.5 bg-gradient-to-r from-transparent via-[#F27D26]/20 to-transparent"></div>

              <h4 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#F27D26]"></span>
                <span>فريق Boost الرقمي باختصار</span>
              </h4>

              {/* Stats entries */}
              <div className="flex flex-col gap-6">
                <div className="p-4 rounded-2xl bg-black/40 border border-white/5 flex items-center gap-4">
                  <span className="text-3xl font-black text-[#F27D26] font-mono">100%</span>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-white">تصميم سوري مخصص</div>
                    <div className="text-xs text-gray-400">ننفرد بكود خفيف تماماً ليلائم جودة الإنترنت السورية</div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-black/40 border border-white/5 flex items-center gap-4">
                  <span className="text-3xl font-black text-[#F27D26] font-mono">24/7</span>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-white">دعم فني وتجاوب مباشر</div>
                    <div className="text-xs text-gray-400">فريق متواجد لمساندتك وتغيير قائمة وجباتك بمرونة</div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-black/40 border border-white/5 flex items-center gap-4">
                  <span className="text-3xl font-black text-[#F27D26] font-mono">10+</span>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-white">أعوام من الخبرة البرمجية</div>
                    <div className="text-xs text-gray-400">تطوير كامل المواصفات وتركيز كلي على رفع المبيعات</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Core Content Column (Right Side in RTL) */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <motion.div
              className="text-[#F27D26] font-bold text-xs uppercase tracking-widest mb-3 text-right"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              مفهوم الاحترافية الرقمية معنا
            </motion.div>
            
            <motion.h2
              className="text-3xl sm:text-4xl font-black text-white mb-6 text-right leading-tight tracking-tight"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              لماذا تعتبر وكالة BOOST الشريك الرقمي الأمثل لمطعمك؟
            </motion.h2>

            <motion.p
              className="text-gray-400 text-base leading-relaxed font-light mb-10 text-right"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              نحن لا نكتفي بتسليمك كوداً ومجرد ملفات باهتة؛ بل نبني لك بيئة مبيعات بصرية تفاعلية تجذب الأنظار وتثير شهية زوارك لطلب الطعام بضغطة واحدة.
            </motion.p>

            {/* List Advantage grid columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-right">
              {ADVANTAGES.map((adv, index) => (
                <motion.div
                  key={adv.id}
                  className="flex flex-col items-start text-right"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex items-center gap-3.5 mb-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F27D26]/10 border border-[#F27D26]/20 flex items-center justify-center text-[#F27D26]">
                      <AdvantageIcon name={adv.iconName} className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white">
                      {adv.title}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed font-light">
                    {adv.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
