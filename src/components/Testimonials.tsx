import React from "react";
import { motion } from "framer-motion";

const testimonials = [
  { name: "Rahul M.", quote: "Lost 8kg in 2 Months", rating: 5 },
  { name: "Priya S.", quote: "Gained Strength and Confidence", rating: 5 },
  { name: "Amit K.", quote: "Consistent for 3 Months", rating: 5 },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-background relative border-t border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-white uppercase mb-4"
          >
            Real People. Real Results.
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "80px" }}
            viewport={{ once: true }}
            className="h-1 bg-secondary mx-auto"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((test, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card border border-white/10 rounded-xl p-8 relative"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-secondary/20 to-transparent rounded-tr-xl pointer-events-none" />
              <div className="text-4xl text-white/10 font-serif absolute top-4 right-4">"</div>
              
              <div className="flex gap-1 mb-6">
                {[...Array(test.rating)].map((_, i) => (
                  <span key={i} className="text-secondary text-lg">★</span>
                ))}
              </div>
              
              <p className="text-xl font-medium text-white mb-6 italic leading-relaxed">
                "{test.quote}"
              </p>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-background border border-white/20 flex items-center justify-center text-sm font-bold text-gray-400">
                  {test.name.charAt(0)}
                </div>
                <h4 className="font-serif font-bold uppercase tracking-wider text-gray-300">{test.name}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}