import React from "react";
import { motion } from "framer-motion";

export function FreeTrialBanner() {
  return (
    <div className="w-full bg-[linear-gradient(90deg,#0A0A0A_0%,#E63946_50%,#0A0A0A_100%)] py-4 overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-30 mix-blend-overlay"></div>
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center justify-center text-center gap-4"
        >
          <p className="text-white font-serif font-medium text-lg md:text-xl lg:text-2xl tracking-widest uppercase flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span>🎁</span>
            <span>FIRST VISIT FREE</span>
            <span className="text-secondary hidden sm:inline">★</span>
            <span className="hidden sm:inline">NO PAYMENT</span>
            <span className="text-secondary hidden sm:inline">★</span>
            <span className="hidden md:inline">NO COMMITMENT</span>
            <span className="text-secondary hidden md:inline">★</span>
            <span>JUST RESULTS</span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}