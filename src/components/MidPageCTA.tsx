import React from "react";
import { motion } from "framer-motion";

export function MidPageCTA() {
  return (
    <section className="py-24 bg-card relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(45deg,#E63946_0%,#0A0A0A_60%)] opacity-20 mix-blend-screen" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 uppercase">
            Still Thinking? <br /> Come Try For <span className="text-primary">FREE</span>.
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 font-light">
            Walk into 18 Above Fitness today. No payment. No commitment. Just results.
          </p>
          <a
            href="https://wa.me/918308896486"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-primary text-white px-10 py-5 rounded font-bold uppercase tracking-wider text-xl hover:bg-primary/90 transition-all shadow-[0_0_30px_rgba(230,57,70,0.4)] animate-[pulse_2s_infinite]"
          >
            Claim Your Free Trial →
          </a>
        </motion.div>
      </div>
    </section>
  );
}