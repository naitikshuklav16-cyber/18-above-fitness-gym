import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const heroImages = [
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&w=1920&q=80",
];

export function HeroSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const checkStatus = () => {
      const currentHour = new Date().getHours();
      setIsOpen(currentHour >= 6 && currentHour < 23);
    };
    checkStatus();
    const interval = setInterval(checkStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#0A0A0A]">
      {/* Background image slideshow */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentImage}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${heroImages[currentImage]})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        </AnimatePresence>

        {/* Layered overlays */}
        <div className="absolute inset-0 bg-black/72" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(10,10,10,0.88)_0%,rgba(26,5,8,0.65)_50%,rgba(10,10,10,0.88)_100%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-56 bg-gradient-to-t from-[#0A0A0A] to-transparent" />

        {/* Floating red glow */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.08, 0.14, 0.08] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-primary rounded-full blur-[130px] pointer-events-none"
        />

        {/* Large "18" Watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[40vw] font-serif font-bold text-white/[0.04] leading-none pointer-events-none select-none">
          18
        </div>

        {/* Dot indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {heroImages.map((_, i) => (
            <button
              key={i}
              data-testid={`hero-dot-${i}`}
              onClick={() => setCurrentImage(i)}
              className={`h-1 rounded-full transition-all duration-500 ${
                i === currentImage ? "w-8 bg-primary" : "w-3 bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 flex flex-wrap items-center justify-center gap-3"
        >
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-1.5 rounded-full flex items-center gap-2">
            <span className="text-sm font-semibold text-secondary tracking-wider uppercase">🎁 Free Trial For Everyone</span>
          </div>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 px-4 py-1.5 rounded-full flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${isOpen ? "bg-green-500 animate-pulse" : "bg-red-500"}`} />
            <span className="text-sm font-medium text-gray-300 uppercase tracking-wider">
              {isOpen ? "🟢 Open Now" : "🔴 Closed"}
            </span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white uppercase leading-[1.1] mb-6 max-w-5xl"
        >
          JOIN THE{" "}
          <span className="text-primary relative inline-block">
            BEST GYM
            <span className="absolute -bottom-2 left-0 w-full h-[8px] bg-primary opacity-40 blur-[5px]" />
          </span>{" "}
          IN NALASOPARA (E)
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-2xl text-gray-300 mb-10 max-w-2xl font-light"
        >
          Transform Your Body. Elevate Your Life.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <a
            href="https://wa.me/918308896486"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="button-claim-free-trial"
            className="w-full sm:w-auto bg-primary text-white px-10 py-4 rounded font-bold uppercase tracking-wider text-lg hover:bg-primary/90 transition-all duration-300 shadow-[0_0_24px_rgba(230,57,70,0.5)] hover:shadow-[0_0_40px_rgba(230,57,70,0.75)] hover:-translate-y-1"
          >
            Claim Free Trial
          </a>
          <a
            href="tel:+918308896486"
            data-testid="button-call-now"
            className="w-full sm:w-auto bg-transparent border-2 border-white text-white px-10 py-4 rounded font-bold uppercase tracking-wider text-lg hover:bg-white hover:text-black transition-all duration-300"
          >
            Call Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}
