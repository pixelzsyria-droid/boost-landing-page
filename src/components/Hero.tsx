import { motion } from "motion/react";
import { MessageSquareText, Shield, ExternalLink, Sparkles } from "lucide-react";
import { AGENCY_INFO } from "../data";
import heroMockup from "../assets/images/boost_hero_mockup_1780265235126.png";

export default function Hero() {
  const arabicCtaText = "اطلب استشارة مجانية";
  const whatsappMsgText = encodeURIComponent(
    "مرحباً وكالة بوست، أود الحصول على عرض مجاني لتصميم موقع إلكتروني لمطعمي"
  );

  return (
    <section
      id="hero"
      className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden bg-radial from-[#050505] via-[#050505] to-black"
    >
      {/* Background Decorative Glow Dots */}
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-[#F27D26]/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-1/4 w-96 h-96 rounded-full bg-[#FF6321]/5 blur-[150px] pointer-events-none"></div>

      {/* Grid Pattern overlay for tech feel */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Arabic Text Column */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-right">
            
            {/* Promo-badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-[#F27D26] text-xs font-bold mb-6"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>الوكالة الرقمية الأولى في سوريا المتخصصة بالمطاعم</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.25] tracking-tight mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {"موقع إلكتروني احترافي لمطعمك يبدأ من "}
              <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F27D26] to-[#FF6321] italic">
                200 دولار فقط
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              className="text-lg sm:text-xl text-gray-400 md:max-w-2xl font-light mb-10 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              نصمم مواقع عصرية وذكية للمطاعم والكافيهات في سوريا تساعدك على عرض منيو طعامك بجاذبية مدهشة لزيادة المبيعات ومضاعفة ثقة زوارك.
            </motion.p>

            {/* Combined CTA Buttons & Trust Points */}
            <motion.div
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <a
                id="hero-whatsapp-cta"
                href={`${AGENCY_INFO.whatsappUrl}?text=${whatsappMsgText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-gradient-to-r from-[#F27D26] to-[#FF6321] text-white font-extrabold text-base px-8 py-4 px-8 rounded-full flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <MessageSquareText className="w-5 h-5 animate-pulse" />
                <span>{arabicCtaText}</span>
              </a>

              <a
                href="#portfolio"
                className="w-full sm:w-auto border border-white/10 hover:border-[#F27D26]/30 bg-white/5 hover:bg-[#F27D26]/5 text-gray-300 hover:text-white font-semibold text-base px-8 py-4 rounded-full flex items-center justify-center gap-2 transition-all duration-200"
              >
                <span>شاهد سابقة أعمالنا</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              className="flex items-center gap-6 text-gray-400 text-sm border-t border-white/10 pt-6 w-full justify-center lg:justify-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="flex items-center gap-1.5">
                <Shield className="w-4.5 h-4.5 text-[#F27D26]" />
                <span>تصاميم سريعة وخفيفة</span>
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-gray-600"></div>
              <div>دعم فني سوري متوفر 24/7</div>
            </motion.div>
          </div>

          {/* Hero Visual Column (Right) */}
          <motion.div
            className="lg:col-span-5 relative flex items-center justify-center w-full"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Ambient Behind-Shadow Orange Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#F27D26]/20 to-[#FF6321]/10 rounded-3xl filter blur-3xl opacity-60 glow-orange"></div>

            {/* Main Tablet Display */}
            <div className="relative z-10 w-full max-w-[480px] p-2 bg-[#0c0c0c] border border-white/10 rounded-[2rem] shadow-2xl overflow-hidden group">
              <div className="absolute inset-px bg-[#050505] rounded-[1.8rem] -z-10"></div>
              
              <img
                src={heroMockup}
                alt="Premium Restaurant Website Design Mockup by Boost"
                className="w-full h-auto rounded-[1.8rem] transition-transform duration-700 group-hover:scale-[1.02]"
                referrerPolicy="no-referrer"
              />

              {/* Float badge 1 */}
              <div className="absolute bottom-6 right-6 z-20 bg-black/85 backdrop-blur-md border border-white/10 rounded-2xl p-3 flex items-center gap-3 shadow-lg pointer-events-none transform -rotate-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
                <div className="text-right">
                  <div className="text-[10px] text-gray-400">منيو رقمي سريع</div>
                  <div className="text-xs font-bold text-white">متوافق مع QR مخصص</div>
                </div>
              </div>

              {/* Float badge 2 */}
              <div className="absolute top-6 left-6 z-20 bg-black/85 backdrop-blur-md border border-white/10 rounded-2xl p-3 flex items-center gap-3 shadow-lg pointer-events-none transform rotate-3">
                <span className="text-[#F27D26] font-extrabold text-sm font-mono">+90%</span>
                <div className="text-right">
                  <div className="text-[10px] text-gray-400">زيادة ملحوظة</div>
                  <div className="text-xs font-bold text-white">بطلبات الواتساب والزبائن</div>
                </div>
              </div>
            </div>

            {/* Decorative circles */}
            <div className="absolute -bottom-4 -left-4 w-12 h-12 rounded-full border border-[#F27D26]/20 bg-[#F27D26]/5 animate-pulse"></div>
            <div className="absolute -top-4 right-1/4 w-8 h-8 rounded-full border border-[#FF6321]/20 bg-[#FF6321]/5"></div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
