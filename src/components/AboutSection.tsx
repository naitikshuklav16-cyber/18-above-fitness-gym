import React from "react";
import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      {/* Decorative background lines */}
      <div className="absolute top-0 right-0 w-[800px] h-full bg-[linear-gradient(45deg,transparent_25%,rgba(255,215,0,0.03)_50%,transparent_75%)] bg-[length:20px_20px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 uppercase leading-tight">
              More Than A Gym — <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-yellow-600">It's A Community</span>
            </h2>
            <div className="w-20 h-1 bg-primary mb-8" />
            
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              18 Above Fitness is the best gym in Nalasopara — built for serious people who are ready to transform their bodies. The brand exudes power, exclusivity, and community. This is a world-class fitness institution where your goals become our mission.
            </p>

            <ul className="space-y-4 mb-10">
              {["Modern Equipment", "Expert Trainers", "Personalized Workout Plans", "Open Every Day"].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-white font-medium text-lg">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
                    ✓
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            <a
              href="https://wa.me/918308896486"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-transparent border-2 border-primary text-primary px-8 py-3 rounded font-bold uppercase tracking-wider hover:bg-primary hover:text-white transition-colors duration-300"
            >
              Learn More
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Abstract visual panel instead of an image */}
            <div className="aspect-[4/5] rounded-lg overflow-hidden bg-card border border-white/10 relative p-8 flex flex-col justify-end">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent mix-blend-overlay" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-[40px] border-white/5 rounded-full" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-[2px] border-secondary/20 rotate-45" />
              
              <div className="relative z-10 bg-background/80 backdrop-blur-md p-6 border border-white/10 rounded-lg">
                <p className="font-serif text-3xl font-bold text-white mb-2">SINCE 2024</p>
                <p className="text-gray-400 font-medium">Elevating fitness standards in Nalasopara.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}