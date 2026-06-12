import React, { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Clock, Users } from "lucide-react";

const classes = [
  {
    name: "Weight Training",
    desc: "Build raw power and sculpt your physique with our premium free weights, barbells, and cable machines. Expert coaches guide every rep.",
    image: "https://images.unsplash.com/photo-1534367610401-9f5ed68180aa?auto=format&fit=crop&w=900&q=80",
    icon: "🏋️",
    duration: "60 min",
    level: "All Levels",
    color: "#E63946",
  },
  {
    name: "Cardio",
    desc: "Torch calories and build unstoppable endurance. Treadmills, bikes, ellipticals — all tuned for maximum burn.",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=80",
    icon: "🏃",
    duration: "45 min",
    level: "All Levels",
    color: "#FF6B35",
  },
  {
    name: "CrossFit",
    desc: "Functional high-intensity movements forged to build strength, speed, and unbreakable mental toughness. Every session is a new challenge.",
    image: "https://images.unsplash.com/photo-1599058917765-a780eda07a3e?auto=format&fit=crop&w=900&q=80",
    icon: "🔥",
    duration: "60 min",
    level: "Intermediate",
    color: "#FFD700",
  },
  {
    name: "Yoga",
    desc: "Find your center. Improve flexibility, balance, and mindfulness guided by certified instructors in a serene environment.",
    image: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?auto=format&fit=crop&w=900&q=80",
    icon: "🧘",
    duration: "60 min",
    level: "All Levels",
    color: "#7B61FF",
  },
  {
    name: "Zumba",
    desc: "Dance your way to a fitter body. High-energy Latin rhythms meet a full-body workout that doesn't feel like work.",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80",
    icon: "💃",
    duration: "45 min",
    level: "All Levels",
    color: "#E63946",
  },
];

function ClassCard({ cls, pos, onClick }: { cls: typeof classes[0]; pos: number; onClick: () => void }) {
  const absPos = Math.abs(pos);
  const isCenter = pos === 0;
  const isHidden = absPos > 2;

  const scale = isCenter ? 1 : absPos === 1 ? 0.74 : 0.58;
  const x = pos * 370;
  const zIndex = isCenter ? 20 : absPos === 1 ? 10 : 5;
  const opacity = isHidden ? 0 : isCenter ? 1 : absPos === 1 ? 0.75 : 0.4;
  const rotateY = pos * -10;
  const blur = isCenter ? 0 : absPos === 1 ? 0 : 3;

  return (
    <motion.div
      onClick={isCenter ? undefined : onClick}
      animate={{
        x,
        scale,
        rotateY,
        opacity,
        filter: `blur(${blur}px)`,
        zIndex,
      }}
      transition={{ type: "spring", stiffness: 260, damping: 32 }}
      style={{
        position: "absolute",
        cursor: isCenter ? "default" : "pointer",
        transformOrigin: "center center",
        pointerEvents: isHidden ? "none" : "auto",
      }}
      className="w-[300px] sm:w-[360px] md:w-[420px] h-[540px] md:h-[580px] rounded-2xl overflow-hidden"
    >
      {/* Image */}
      <div className="absolute inset-0">
        <img
          src={cls.image}
          alt={cls.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        {/* Color tint on non-active */}
        {!isCenter && (
          <div className="absolute inset-0 bg-black/40" />
        )}
      </div>

      {/* Border glow on active */}
      {isCenter && (
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{ boxShadow: `0 0 0 2px ${cls.color}60, 0 30px 80px ${cls.color}30` }}
        />
      )}

      {/* Badge */}
      <div className="absolute top-5 left-5 z-10">
        <span className="bg-secondary text-black text-[10px] font-bold px-3 py-1 uppercase tracking-wider rounded-full">
          Free Trial Available
        </span>
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 z-10 p-6">
        {isCenter ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.15 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">{cls.icon}</span>
              <h3
                className="text-3xl font-serif font-bold text-white uppercase"
                style={{ textShadow: `0 0 30px ${cls.color}80` }}
              >
                {cls.name}
              </h3>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">{cls.desc}</p>
            <div className="flex items-center gap-4 mb-5">
              <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                <Clock size={13} />
                <span>{cls.duration}</span>
              </div>
              <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                <Users size={13} />
                <span>{cls.level}</span>
              </div>
            </div>
            <a
              href="https://wa.me/918308896486"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-primary text-white px-6 py-3 rounded-lg font-bold uppercase tracking-wider text-sm hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(230,57,70,0.4)]"
            >
              Join This Class →
            </a>
          </motion.div>
        ) : (
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xl">{cls.icon}</span>
              <h3 className="text-xl font-serif font-bold text-white uppercase">{cls.name}</h3>
            </div>
            <p className="text-gray-400 text-xs">{cls.level}</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function GroupClasses() {
  const [active, setActive] = useState(0);

  const prev = useCallback(() => setActive((a) => (a === 0 ? classes.length - 1 : a - 1)), []);
  const next = useCallback(() => setActive((a) => (a === classes.length - 1 ? 0 : a + 1)), []);

  return (
    <section id="classes" className="py-24 bg-[#0A0A0A] relative border-t border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-6">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-white uppercase"
          >
            Group Classes <span className="text-primary">For Every Goal</span>
          </motion.h2>
          <a
            href="https://wa.me/918308896486"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 md:mt-0 text-primary font-medium hover:text-white transition-colors uppercase tracking-widest text-sm flex items-center gap-2"
          >
            View Full Schedule →
          </a>
        </div>

        {/* 3D Carousel */}
        <div
          className="relative flex items-center justify-center"
          style={{ height: "620px", perspective: "1200px", perspectiveOrigin: "center" }}
        >
          {classes.map((cls, i) => (
            <ClassCard
              key={cls.name}
              cls={cls}
              pos={i - active}
              onClick={() => setActive(i)}
            />
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-8">
          <button
            data-testid="classes-prev"
            onClick={prev}
            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all duration-300"
          >
            <ChevronLeft size={22} />
          </button>

          {/* Dot indicators */}
          <div className="flex gap-2">
            {classes.map((_, i) => (
              <button
                key={i}
                data-testid={`class-dot-${i}`}
                onClick={() => setActive(i)}
                className={`h-1.5 rounded-full transition-all duration-400 ${
                  i === active ? "w-8 bg-primary" : "w-3 bg-white/30"
                }`}
              />
            ))}
          </div>

          <button
            data-testid="classes-next"
            onClick={next}
            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all duration-300"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        {/* Class name strip */}
        <div className="flex justify-center gap-6 mt-6 flex-wrap">
          {classes.map((cls, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${
                i === active ? "text-primary" : "text-gray-500 hover:text-gray-300"
              }`}
            >
              {cls.icon} {cls.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
