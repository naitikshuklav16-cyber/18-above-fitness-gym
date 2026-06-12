import React, { useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

const services = [
  { icon: "🏋️", title: "Weight Training", desc: "Build Strength. Build Confidence." },
  { icon: "🏃", title: "Cardio", desc: "Burn Calories. Boost Endurance." },
  { icon: "🔥", title: "CrossFit", desc: "Train Hard. Stay Strong." },
  { icon: "🧘", title: "Yoga", desc: "Balance Mind. Strengthen Body." },
  { icon: "💃", title: "Zumba", desc: "Dance More. Worry Less." },
  { icon: "📋", title: "Personalized Plans", desc: "Customized training programs." },
];

const amenities = ["Locker Facilities", "Shower Room", "Parking", "Modern Equipment", "Expert Trainers"];

function Card3D({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: "800px" }}
      className="bg-background border border-white/5 rounded-xl p-8 transition-shadow duration-300 relative group hover:shadow-[0_20px_60px_rgba(230,57,70,0.18)] cursor-default"
    >
      {/* Gold top accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-secondary rounded-t-xl opacity-50 group-hover:opacity-100 transition-opacity" />

      {/* Floating icon — lifted via translateZ */}
      <motion.div
        style={{ translateZ: "20px" }}
        className="text-5xl mb-6 inline-block"
      >
        {service.icon}
      </motion.div>

      {/* Subtle red corner glow on hover */}
      <div className="absolute bottom-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <h3
        className="text-2xl font-serif font-bold text-white mb-3 uppercase"
        style={{ textShadow: "0 0 0 transparent" }}
      >
        {service.title}
      </h3>
      <p className="text-gray-400">{service.desc}</p>
    </motion.div>
  );
}

export function FacilitiesSection() {
  return (
    <section id="services" className="py-24 bg-card relative">
      {/* Diagonal clip */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-[#0A0A0A]"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 0)" }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-[#0A0A0A]"
        style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%, 0 100%)" }}
      />

      <div className="container mx-auto px-4 md:px-6 relative z-10 py-12">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-secondary uppercase tracking-[0.3em] text-xs font-bold mb-3"
          >
            What We Offer
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-white uppercase mb-4"
          >
            World-Class <span className="text-primary">Facilities</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="h-1 bg-secondary mx-auto"
          />
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          style={{ perspective: "1000px" }}
        >
          {services.map((service, index) => (
            <Card3D key={index} service={service} index={index} />
          ))}
        </div>

        {/* Amenities strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-y border-white/10 py-6 text-center"
        >
          <div className="flex flex-wrap justify-center items-center gap-4 text-gray-300 font-medium uppercase tracking-wider text-sm">
            {amenities.map((amenity, i) => (
              <React.Fragment key={i}>
                <span className="hover:text-secondary transition-colors cursor-default">{amenity}</span>
                {i < amenities.length - 1 && <span className="text-secondary opacity-50">♦</span>}
              </React.Fragment>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
