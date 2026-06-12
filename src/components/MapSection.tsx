import React from "react";
import { motion } from "framer-motion";

export function MapSection() {
  return (
    <section className="w-full bg-background border-t border-white/5">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="w-full h-[400px] border-b border-white/10 relative"
      >
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3760.3!2d72.8!3d19.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDI0JzAwLjAiTiA3MsKwNDgnMDAuMCJF!5e0!3m2!1sen!2sin!4v1" 
          width="100%" 
          height="100%" 
          style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) grayscale(80%) contrast(120%)" }} 
          allowFullScreen 
          loading="lazy"
          title="Gym Location"
        />
        <div className="absolute inset-0 pointer-events-none bg-primary/5 mix-blend-overlay" />
      </motion.div>
    </section>
  );
}