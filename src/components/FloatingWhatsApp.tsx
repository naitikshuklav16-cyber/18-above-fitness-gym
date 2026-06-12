import React, { useState, useEffect } from "react";
import { SiWhatsapp } from "react-icons/si";
import { motion, AnimatePresence } from "framer-motion";

export function FloatingWhatsApp() {
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show when scrolled past roughly the hero section (800px)
      setShowBar(window.scrollY > 800);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Floating Free Trial Bar - Bottom Left */}
      <AnimatePresence>
        {showBar && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-6 z-40 hidden md:block"
          >
            <a
              href="https://wa.me/918308896486"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-white px-6 py-3 rounded-lg font-bold uppercase tracking-wider text-sm shadow-[0_4px_20px_rgba(230,57,70,0.4)] hover:bg-primary/90 flex items-center gap-2 group transition-all"
            >
              Claim Free Trial 
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Button - Bottom Right */}
      <a
        href="https://wa.me/918308896486"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:bg-[#128C7E] hover:scale-110 transition-all duration-300 animate-[bounce_3s_infinite]"
        aria-label="Chat on WhatsApp"
      >
        <SiWhatsapp size={28} />
        {/* Pulsing ring */}
        <span className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-[ping_2s_infinite] opacity-50" />
      </a>
    </>
  );
}