import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: "6AM-11PM", label: "Open Daily" },
  { value: "5+", label: "Fitness Programs" },
  { value: "100%", label: "Personalized Plans" },
  { value: "FREE", label: "Free Trial" },
];

function Counter({ value }: { value: string }) {
  return <span className="font-serif font-bold text-4xl text-white">{value}</span>;
}

export function TrustStats() {
  return (
    <section className="py-12 bg-background relative z-20 -mt-8">
      <div className="container mx-auto px-4">
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-4 md:pb-0 md:grid md:grid-cols-4 md:gap-8 hide-scrollbar">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="min-w-[250px] snap-center bg-card border border-white/5 rounded-xl p-6 flex flex-col items-center justify-center text-center relative overflow-hidden group shadow-lg"
            >
              {/* Gold top border accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-secondary to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="mb-2">
                <Counter value={stat.value} />
              </div>
              <p className="text-gray-400 font-medium uppercase tracking-wider text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}