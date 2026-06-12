import React, { useRef, useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { GripVertical } from "lucide-react";

const transformations = [
  {
    name: "Rahul M.",
    result: "Lost 8 kg in 2 Months",
    duration: "8 weeks",
    program: "Weight Training + Cardio",
    before: "https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?auto=format&fit=crop&w=900&q=80",
    after: "https://images.unsplash.com/photo-1583454155184-870a1f63aebc?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Priya S.",
    result: "Gained Strength & Confidence",
    duration: "12 weeks",
    program: "Yoga + CrossFit",
    before: "https://images.unsplash.com/photo-1518310383802-640c2de311b6?auto=format&fit=crop&w=900&q=80",
    after: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Amit K.",
    result: "Consistent for 3 Months",
    duration: "12 weeks",
    program: "Personalized Plan",
    before: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=900&q=80",
    after: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80",
  },
];

function Slider({ before, after }: { before: string; after: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50); // 0-100 %
  const dragging = useRef(false);

  const updatePos = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const { left, width } = containerRef.current.getBoundingClientRect();
    const pct = Math.min(100, Math.max(0, ((clientX - left) / width) * 100));
    setPos(pct);
  }, []);

  const onMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    dragging.current = true;
  };
  const onTouchStart = () => { dragging.current = true; };

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => { if (dragging.current) updatePos(e.clientX); };
    const onTouchMove = (e: TouchEvent) => { if (dragging.current) updatePos(e.touches[0].clientX); };
    const stop = () => { dragging.current = false; };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", stop);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", stop);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", stop);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", stop);
    };
  }, [updatePos]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full select-none overflow-hidden rounded-2xl cursor-col-resize"
      onClick={(e) => updatePos(e.clientX)}
    >
      {/* AFTER (full width base) */}
      <img
        src={after}
        alt="After"
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute bottom-4 right-4 z-10 bg-green-600/90 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
        After
      </div>

      {/* BEFORE (clipped to left side) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${pos}%` }}
      >
        <img
          src={before}
          alt="Before"
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ width: containerRef.current?.offsetWidth ?? "100%" }}
        />
        <div className="absolute bottom-4 left-4 z-10 bg-gray-700/90 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
          Before
        </div>
      </div>

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 z-20 flex items-center justify-center"
        style={{ left: `calc(${pos}% - 1px)` }}
      >
        <div className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]" />
        {/* Handle */}
        <div
          onMouseDown={onMouseDown}
          onTouchStart={onTouchStart}
          className="relative z-30 w-11 h-11 rounded-full bg-white shadow-[0_0_20px_rgba(0,0,0,0.5)] flex items-center justify-center cursor-col-resize select-none"
        >
          <GripVertical size={20} className="text-gray-700" />
        </div>
      </div>
    </div>
  );
}

export function TransformationSlider() {
  const [active, setActive] = useState(0);

  return (
    <section className="py-24 bg-[#0A0A0A] relative border-t border-white/5">
      {/* BG accent */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.06, 0.12, 0.06] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary rounded-full blur-[160px]"
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-secondary uppercase tracking-[0.3em] text-xs font-bold mb-3"
          >
            Real People. Real Results.
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-serif font-bold text-white uppercase mb-4"
          >
            Member <span className="text-primary">Transformations</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-xl mx-auto"
          >
            Drag the slider to see the before &amp; after. These are real members of 18 Above Fitness.
          </motion.p>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="h-1 bg-primary mx-auto mt-5"
          />
        </div>

        {/* Tab selector */}
        <div className="flex justify-center gap-3 mb-10 flex-wrap">
          {transformations.map((t, i) => (
            <button
              key={i}
              data-testid={`transformation-tab-${i}`}
              onClick={() => setActive(i)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
                i === active
                  ? "bg-primary text-white shadow-[0_0_20px_rgba(230,57,70,0.4)]"
                  : "border border-white/15 text-gray-400 hover:border-white/40 hover:text-white"
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>

        {/* Slider + info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
          {/* Slider */}
          <motion.div
            key={active}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-2 h-[420px] md:h-[500px] rounded-2xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
          >
            <Slider
              before={transformations[active].before}
              after={transformations[active].after}
            />
          </motion.div>

          {/* Info card */}
          <motion.div
            key={`info-${active}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="bg-card border border-white/8 rounded-2xl p-8 flex flex-col gap-5 relative overflow-hidden"
          >
            {/* Gold accent top */}
            <div className="absolute top-0 left-0 w-full h-1 bg-secondary rounded-t-2xl" />

            <div>
              <p className="text-secondary text-xs font-bold uppercase tracking-widest mb-1">Success Story</p>
              <h3 className="text-3xl font-serif font-bold text-white uppercase">{transformations[active].name}</h3>
            </div>

            <div className="text-2xl font-bold text-primary leading-tight">
              {transformations[active].result}
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between border-b border-white/8 pb-3">
                <span className="text-gray-500 uppercase tracking-wider text-xs font-medium">Duration</span>
                <span className="text-white font-semibold">{transformations[active].duration}</span>
              </div>
              <div className="flex justify-between border-b border-white/8 pb-3">
                <span className="text-gray-500 uppercase tracking-wider text-xs font-medium">Program</span>
                <span className="text-white font-semibold text-right max-w-[140px]">{transformations[active].program}</span>
              </div>
              <div className="flex justify-between pb-1">
                <span className="text-gray-500 uppercase tracking-wider text-xs font-medium">Started With</span>
                <span className="text-secondary font-bold">Free Trial</span>
              </div>
            </div>

            <p className="text-gray-400 text-sm italic leading-relaxed">
              "18 Above Fitness changed my life. The trainers pushed me every single day and the results speak for themselves."
            </p>

            <a
              href="https://wa.me/918308896486"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="button-transformation-cta"
              className="mt-auto bg-primary text-white text-center py-3 rounded-lg font-bold uppercase tracking-wider text-sm hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(230,57,70,0.3)] hover:-translate-y-0.5 duration-300"
            >
              Start Your Transformation
            </a>
          </motion.div>
        </div>

        {/* Hint */}
        <p className="text-center text-gray-600 text-xs mt-8 uppercase tracking-widest">
          ← Drag the slider to reveal →
        </p>
      </div>
    </section>
  );
}
