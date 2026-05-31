import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 right-1/4 w-80 h-80 rounded-full bg-[#F27D26]/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            className="text-[#F27D26] font-bold text-xs uppercase tracking-widest mb-3"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            آراء نفخر بها لعملائنا في سوريا
          </motion.div>
          
          <motion.h2
            className="text-3xl sm:text-4xl font-black text-white mb-5 tracking-tight"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            مطاعم وكافيهات وثقت بوكالة BOOST
          </motion.h2>

          <motion.p
            className="text-gray-400 text-base sm:text-lg font-light leading-relaxed"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            نحن فخورون بكوننا جزءاً من نجاح مجموعة من الرواد والبراندات الرائدة بمشاريع الأطعمة والمشروبات في سوريا الشقيقة وتوفير منيو متفوق لهم.
          </motion.p>
        </div>

        {/* Testimonials Grid - 3 items */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => {
            return (
              <motion.div
                key={testimonial.id}
                className="bg-white/5 hover:bg-neutral-900 border border-white/10 hover:border-[#F27D26]/20 rounded-2xl p-8 relative flex flex-col justify-between transition-all duration-300 shadow-xl group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                {/* Quote Icon Accent */}
                <Quote className="absolute top-6 left-6 w-10 h-10 text-[#F27D26]/10 group-hover:text-[#FF6321]/20 transition-colors" />

                {/* Content Box */}
                <div className="text-right">
                  {/* Stars Rating Row */}
                  <div className="flex gap-1 mb-5">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#F27D26] text-[#F27D26]" />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-gray-300 text-sm leading-relaxed font-light mb-6">
                    "{testimonial.text}"
                  </p>
                </div>

                {/* User Portrait & Details */}
                <div className="flex items-center gap-4 mt-6 pt-6 border-t border-white/10">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#F27D26]/25 group-hover:border-[#FF6321] transition-all"
                    referrerPolicy="no-referrer"
                  />
                  <div className="text-right">
                    <h4 className="text-sm font-extrabold text-white">
                      {testimonial.name}
                    </h4>
                    <span className="text-xs text-gray-400 font-mono">
                      {testimonial.role} - <span className="text-[#F27D26]">{testimonial.restaurantName}</span>
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
