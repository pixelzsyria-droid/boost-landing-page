import { useState, useEffect } from "react";
import { Menu, X, ArrowLeft, MessageSquareText } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { AGENCY_INFO } from "../data";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "الرئيسية", href: "#hero" },
    { name: "العوائد والفوائد", href: "#benefits" },
    { name: "نماذج أعمالنا", href: "#portfolio" },
    { name: "لماذا بوست؟", href: "#why-choose-us" },
    { name: "أسعار الباقات", href: "#pricing" },
    { name: "آراء عملائنا", href: "#testimonials" },
    { name: "أسئلة شائعة", href: "#faq" },
  ];

  return (
    <>
      <nav
        id="main-nav"
        className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#050505]/95 backdrop-blur-md border-b border-orange-500/10 py-3 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.5)]"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <a href="#hero" className="flex items-center gap-2 group">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-[#F27D26] to-[#FF6321] flex items-center justify-center font-bold text-xl italic text-black shadow-[0_0_20px_rgba(242,125,38,0.4)] group-hover:shadow-[0_0_25px_rgba(255,99,33,0.6)] transition-all duration-300">
                  B
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black text-white tracking-tight group-hover:text-[#F27D26] transition-colors duration-200">
                    BOOST
                  </span>
                  <span className="text-[10px] text-[#FF6321] font-bold -mt-1.5 tracking-widest uppercase">
                    Agency
                  </span>
                </div>
              </a>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:text-[#F27D26] transition-all duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Action Call with Syrian phone/whatsapp */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href={`tel:${AGENCY_INFO.phone}`}
                className="text-xs text-gray-400 font-mono hover:text-[#F27D26] transition-colors"
                dir="ltr"
              >
                {AGENCY_INFO.phone}
              </a>
              <motion.a
                id="header-cta"
                href={AGENCY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[#F27D26] to-[#FF6321] text-white font-bold text-sm px-6 py-2.5 rounded-full shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 transition-all duration-300"
                whileHover={{ y: -2 }}
                whileTap={{ y: 0 }}
              >
                <MessageSquareText className="w-4 h-4" />
                <span>إستشارة مجانية</span>
              </motion.a>
            </div>

            {/* Mobile menu trigger */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-400 hover:text-white p-2 focus:outline-none"
                aria-label="Toggle Menu"
              >
                {isOpen ? <X className="h-6 h-6" /> : <Menu className="h-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-30 md:hidden bg-[#050505]/98 backdrop-blur-lg flex flex-col justify-center px-6 pt-24"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ type: "tween", duration: 0.3 }}
          >
            <div className="flex flex-col gap-6 items-center text-center">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-xl font-semibold text-gray-300 hover:text-orange-500 transition-colors"
                >
                  {link.name}
                </a>
              ))}

              <div className="w-full h-px bg-gray-800 my-4" />

              <a
                href={`tel:${AGENCY_INFO.phone}`}
                className="text-lg text-gray-400 font-mono"
                dir="ltr"
              >
                {AGENCY_INFO.phone}
              </a>

              <a
                href={AGENCY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-full bg-gradient-to-r from-orange-600 to-amber-500 text-black font-bold text-base py-4 rounded-xl flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(249,115,22,0.4)]"
              >
                <MessageSquareText className="w-5 h-5" />
                <span>اطلب استشارة مجانية</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
