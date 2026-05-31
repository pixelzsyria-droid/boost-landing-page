import { motion } from "motion/react";
import { MessageSquareText, Sparkles, Compass } from "lucide-react";
import { AGENCY_INFO } from "../data";

export default function CTA() {
  const whatsappMsgText = encodeURIComponent(
    "مرحباً وكالة بوست، لقد اطلعت على موقعكم المذهل وأود البدء في إنشاء موقع وتصميم منيو تفاعلي لمطعمي"
  );

  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden border-t border-white/5">
      {/* Decorative gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 rounded-full bg-gradient-to-tr from-[#F27D26]/10 to-[#FF6321]/10 blur-[130px] pointer-events-none"></div>

      {/* Grid line effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#222222_1px,transparent_1px)] bg-[size:4rem] opacity-20 pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        
        {/* Rounded border banner */}
        <div className="relative rounded-3xl bg-white/5 border border-white/10 p-10 sm:p-16 overflow-hidden shadow-2xl">
          {/* Subtle frame flare */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#F27D26]/15 rounded-full blur-3xl pointer-events-none"></div>
          
          <motion.div
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-[#F27D26] text-xs font-bold mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>عرض حصري لمطاعم دمشق، حلب وكل المحافظات السورية</span>
          </motion.div>

          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-6 tracking-tight"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            جاهز لتطوير حضور مطعمك على الإنترنت؟
          </motion.h2>

          <motion.p
            className="text-gray-300 text-sm sm:text-base md:text-lg font-light leading-relaxed max-w-2xl mx-auto mb-10"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            تواصل معنا اليوم لتحصل على استشارة وتخطيط مجاني بالكامل لهيكل موقعك الإلكتروني والمنيو الرقمي. دعنا نساعدك في جذب زبائن دائمين وزيادة مبيعات مطعمك فوراً.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <motion.a
              id="final-cta-whatsapp"
              href={`${AGENCY_INFO.whatsappUrl}?text=${whatsappMsgText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-gradient-to-r from-[#F27D26] to-[#FF6321] text-white font-black text-base px-8 py-4 rounded-full flex items-center justify-center gap-2.5 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 transition-all duration-300 transform hover:-translate-y-0.5"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <MessageSquareText className="w-5.5 h-5.5" />
              <span>تواصل عبر واتساب</span>
            </motion.a>

            <a
              href="#pricing"
              className="w-full sm:w-auto border border-white/10 hover:border-[#F27D26]/20 bg-white/5 hover:bg-[#F27D26]/5 text-gray-400 hover:text-white font-semibold text-sm px-8 py-4 rounded-full flex items-center justify-center gap-2 transition-all duration-200"
            >
              <Compass className="w-4 h-4" />
              <span>تصفح تفاصيل الباقات</span>
            </a>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
