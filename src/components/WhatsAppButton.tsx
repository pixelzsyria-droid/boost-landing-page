import { MessageSquareText } from "lucide-react";
import { motion } from "motion/react";
import { AGENCY_INFO } from "../data";

export default function WhatsAppButton() {
  return (
    <div className="fixed bottom-6 left-6 z-50">
      <motion.a
        id="sticky-whatsapp-btn"
        href={`${AGENCY_INFO.whatsappUrl}?text=${encodeURIComponent("مرحباً وكالة بوست، أود الاستفسار عن تصميم موقع لمطعمي")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 px-4 rounded-full shadow-2xl transition-all duration-300 group relative ring-4 ring-emerald-950/40"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200, damping: 15 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Pulsing Backlight */}
        <span className="absolute inset-0 rounded-full bg-emerald-500/30 animate-ping pointer-events-none group-hover:bg-emerald-500/40"></span>

        {/* Pulse Dot */}
        <span className="absolute -top-1 -right-1 flex h-3.6 w-3.6">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.6 w-3.6 bg-orange-600"></span>
        </span>

        <MessageSquareText className="w-5.5 h-5.5 animate-bounce" />
        <span className="text-sm font-medium tracking-wide">تواصل مباشرة</span>
      </motion.a>
    </div>
  );
}
