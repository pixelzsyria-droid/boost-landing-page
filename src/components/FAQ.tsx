import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQS } from "../data";

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    if (activeIndex === index) {
      setActiveIndex(null);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <section id="faq" className="py-24 bg-[#050505] relative border-t border-white/5">
      {/* Decorative gradients */}
      <div className="absolute bottom-10 left-1/4 w-80 h-80 rounded-full bg-[#F27D26]/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            className="text-[#F27D26] font-bold text-xs uppercase tracking-widest mb-3"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            نساعدك على فهم الخدمة بالكامل
          </motion.div>
          
          <motion.h2
            className="text-3xl sm:text-4xl font-black text-white mb-5 tracking-tight"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            الأسئلة المتكررة والشائعة
          </motion.h2>

          <motion.p
            className="text-gray-400 text-sm sm:text-base font-light leading-relaxed max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            جمعنا الإجابات المفصلة عن أكثر الأسئلة التي يطرحها أصحاب المطاعم في سوريا حول استضافة وتصميم المنيو ومراحل تفعيله.
          </motion.p>
        </div>

        {/* Accoridon Lists */}
        <div className="flex flex-col gap-4">
          {FAQS.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <motion.div
                key={index}
                className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden hover:border-[#F27D26]/30 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                {/* Header Button Click */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full py-5 px-6 sm:px-8 flex items-center justify-between gap-4 text-right focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-8 h-8 rounded-lg bg-[#F27D26]/10 border border-[#F27D26]/20 flex items-center justify-center text-[#F27D26] flex-shrink-0">
                      <HelpCircle className="w-4 h-4" />
                    </div>
                    <span className="text-base sm:text-lg font-bold text-white group-hover:text-[#F27D26] transition-colors">
                      {faq.question}
                    </span>
                  </div>

                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 transition-transform duration-300 flex-shrink-0 ${
                      isOpen ? "rotate-180 text-[#F27D26]" : ""
                    }`}
                  />
                </button>

                {/* Collapsible Content drawer with Framer Motion AnimatePresence */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-6 sm:px-8 pb-6 pt-1 text-gray-300 text-sm sm:text-base font-light leading-relaxed border-t border-white/5 bg-black/40">
                        {faq.answer.split("\n").map((para, pIdx) => (
                          <p key={pIdx} className="mb-2 last:mb-0">
                            {para}
                          </p>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
