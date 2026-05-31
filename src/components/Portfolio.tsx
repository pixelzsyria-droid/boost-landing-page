import { motion } from "motion/react";
import { Check, MessageSquareText, Globe2, Eye } from "lucide-react";
import { AGENCY_INFO, PORTFOLIO } from "../data";

// Import generated images
import burgerMockup from "../assets/images/boost_laptop_burger_1780265270912.png";
import mobileMenu from "../assets/images/boost_mobile_menu_1780265253612.png";
import heroMockup from "../assets/images/boost_hero_mockup_1780265235126.png";

const imageMap: Record<string, string> = {
  boost_laptop_burger: burgerMockup,
  boost_mobile_menu: mobileMenu,
  boost_hero_mockup: heroMockup,
};

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-[#050505] relative border-t border-white/5">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-10 right-10 w-72 h-72 rounded-full bg-[#F27D26]/5 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-12 left-10 w-80 h-80 rounded-full bg-[#FF6321]/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            className="text-[#F27D26] font-bold text-xs uppercase tracking-widest mb-3"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            روائع من إبداعاتنا الرقمية
          </motion.div>
          <motion.h2
            className="text-3xl sm:text-4xl font-black text-white mb-5 tracking-tight"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            نماذج مواقع مطاعم وكافيهات مذهلة
          </motion.h2>
          <motion.p
            className="text-gray-400 text-base sm:text-lg font-light leading-relaxed"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            نستعرض معكم تصاميم حية صُممت وجُهّزت خصيصاً لمطاعم حقيقية، لنمنح زبائنهم أرقى مستويات الفخامة البصرية لضمان طلبات مستمرة وسريعة.
          </motion.p>
        </div>

        {/* Portfolio Showcase Listing */}
        <div className="flex flex-col gap-20">
          {PORTFOLIO.map((item, index) => {
            const isEven = index % 2 === 0;
            const itemImage = imageMap[item.image];

            return (
              <motion.div
                key={item.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7 }}
              >
                {/* Image Column - alternates left and right on desktop */}
                <div
                  className={`lg:col-span-6 relative w-full ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  {/* Backdrop Gradient Frame matching dark theme */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#F27D26]/10 to-[#FF6321]/10 rounded-2xl filter blur-xl opacity-50 glow-soft"></div>

                  <div className="relative group overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c0c] shadow-2xl p-2.5 transition-all duration-300 hover:border-[#F27D26]/30">
                    {/* Device Header Detail Mock */}
                    <div className="flex items-center gap-1.5 px-3 pb-3 pt-1 border-b border-white/5 mb-2.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/60"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/60"></div>
                      <div className="mx-auto bg-neutral-800/80 text-[10px] text-gray-450 px-8 py-0.5 rounded-md font-mono flex items-center gap-1">
                        <Globe2 className="w-2.5 h-2.5 text-[#F27D26]" />
                        <span>www.syrian-restaurants.com</span>
                      </div>
                    </div>

                    <img
                      src={itemImage}
                      alt={item.title}
                      className="w-full h-auto rounded-xl object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      referrerPolicy="no-referrer"
                    />

                    {/* Image overlay badge */}
                    <div className="absolute top-16 right-6 bg-[#F27D26] text-white font-black text-[11px] px-3.5 py-1 rounded-full shadow-lg">
                      {item.tag}
                    </div>
                  </div>
                </div>

                {/* Info Text Column */}
                <div
                  className={`lg:col-span-6 flex flex-col items-start ${
                    isEven ? "lg:order-2 text-right" : "lg:order-1 text-right"
                  }`}
                >
                  <span className="text-[#F27D26] font-bold text-xs uppercase tracking-wider mb-2">
                    نموذج مفعّل
                  </span>
                  
                  <h3 className="text-2xl sm:text-3xl font-black text-white mb-4">
                    {item.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-6 font-light">
                    {item.description}
                  </p>

                  {/* Features Bullet list */}
                  <div className="w-full flex flex-col gap-3.5 mb-8">
                    {item.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 justify-start">
                        <div className="min-w-[18px] h-[18px] rounded-full bg-[#F27D26]/10 border border-[#F27D26]/30 flex items-center justify-center text-[#F27D26] mt-1">
                          <Check className="w-3 h-3" />
                        </div>
                        <span className="text-gray-300 text-sm font-medium">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Interactive WhatsApp CTA trigger and quick preview info */}
                  <div className="flex flex-wrap items-center gap-4 w-full">
                    <a
                      href={`${AGENCY_INFO.whatsappUrl}?text=${encodeURIComponent(
                        `مرحباً وكالة بوست، أريد تصميم موقع لمطعم يتشابه مع نموذج "${item.title}"`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#F27D26]/10 hover:bg-[#F27D26] hover:text-white border border-[#F27D26]/30 text-[#F27D26] font-extrabold text-sm px-7 py-3 rounded-full flex items-center gap-2 transition-all duration-300"
                    >
                      <MessageSquareText className="w-4.5 h-4.5" />
                      <span>اطلب تصميم مشابه</span>
                    </a>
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
