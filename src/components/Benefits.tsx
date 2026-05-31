import { motion } from "motion/react";
import * as LucideIcons from "lucide-react";
import { BENEFITS } from "../data";

// Helper component to render dynamic icons easily
function BenefitIcon({ name, className }: { name: string; className?: string }) {
  // Safe lookup for Lucide icons
  const IconComponent = (LucideIcons as any)[name];
  if (!IconComponent) {
    return <LucideIcons.HelpCircle className={className} />;
  }
  return <IconComponent className={className} />;
}

export default function Benefits() {
  return (
    <section id="benefits" className="py-24 bg-[#050505] relative">
      {/* Decorative center glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#F27D26]/5 blur-[130px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            className="text-[#F27D26] font-bold text-xs uppercase tracking-widest mb-3 animate-pulse"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            فوائد ومزايا تصميم هويتك الرقمية
          </motion.div>
          <motion.h2
            className="text-3xl sm:text-4xl font-black text-white mb-5 leading-tight tracking-tight"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            كيف تساهم مواقعنا في تعزيز مبيعات مطعمك؟
          </motion.h2>
          <motion.p
            className="text-gray-400 text-base sm:text-lg font-light leading-relaxed"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            نبتكر حلولاً متكاملة تجمع بين السرعة الفائقة والجمالية المذهلة والتفاعلية التامة لنوفر لزبائنك أفضل تجربة تصفح وطلب.
          </motion.p>
        </div>

        {/* Benefits Grid - exactly 6 items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BENEFITS.map((benefit, index) => (
            <motion.div
              key={benefit.id}
              className="relative overflow-hidden rounded-2xl bg-white/5 hover:bg-neutral-900 border border-white/10 hover:border-[#F27D26]/30 p-8 transition-all duration-300 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -5 }}
            >
              {/* Subtle orange gradient circle inside card on hover */}
              <div className="absolute -top-12 -left-12 w-28 h-28 bg-[#F27D26]/10 rounded-full blur-2xl group-hover:bg-[#FF6321]/15 transition-all duration-300"></div>

              {/* Icon container */}
              <div className="w-14 h-14 rounded-xl bg-[#F27D26]/10 border border-[#F27D26]/20 flex items-center justify-center text-[#F27D26] mb-6 group-hover:scale-110 group-hover:bg-gradient-to-tr group-hover:from-[#F27D26] group-hover:to-[#FF6321] group-hover:text-black transition-all duration-300">
                <BenefitIcon name={benefit.iconName} className="w-7 h-7" />
              </div>

              {/* Title & Description */}
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#F27D26] transition-colors duration-200">
                {benefit.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                {benefit.description}
              </p>

              {/* Bottom decorative bar */}
              <div className="absolute bottom-0 right-0 left-0 h-1 bg-gradient-to-l from-[#F27D26] to-[#FF6321] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-right"></div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
