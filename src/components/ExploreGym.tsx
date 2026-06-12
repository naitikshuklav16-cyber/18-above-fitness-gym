import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";

const gymPhotos = [
  {
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80",
    label: "The Weight Floor",
    desc: "Premium free weights, barbells, and cable machines — built for serious lifters.",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=700&q=80",
    label: "Cardio Zone",
    desc: "State-of-the-art treadmills, bikes & ellipticals.",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=80",
    label: "Training Arena",
    desc: "Open space for CrossFit, HIIT, and functional training.",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=80",
    label: "Strength & Power",
    desc: "Olympic lifting platforms and squat racks.",
    span: "col-span-1 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=700&q=80",
    label: "Group Class Studio",
    desc: "Yoga, Zumba, and more — led by certified instructors.",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1546483875-ad9014c88eba?auto=format&fit=crop&w=700&q=80",
    label: "Expert Coaching",
    desc: "Personal trainers available 6AM–11PM.",
    span: "col-span-1 row-span-1",
  },
];

export function ExploreGym() {
  const [lightbox, setLightbox] = useState<null | typeof gymPhotos[0]>(null);

  return (
    <section id="explore" className="py-24 bg-card relative border-t border-white/5">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5 pointer-events-none"
        style={{ backgroundImage: "radial-gradient(circle, #FFD700 1px, transparent 1px)", backgroundSize: "40px 40px" }}
      />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-secondary uppercase tracking-[0.3em] text-xs font-bold mb-3"
          >
            Step Inside
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-serif font-bold text-white uppercase mb-4"
          >
            Explore Our <span className="text-primary">Gym</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-xl mx-auto"
          >
            World-class equipment, modern spaces, and an atmosphere built to push you further every single day.
          </motion.p>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="h-1 bg-primary mx-auto mt-5"
          />
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[220px] md:auto-rows-[240px] gap-4">
          {gymPhotos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.93, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              whileHover={{ scale: 1.02, zIndex: 10 }}
              onClick={() => setLightbox(photo)}
              className={`${photo.span} relative group cursor-pointer overflow-hidden rounded-xl`}
              style={{ perspective: "600px" }}
            >
              <img
                src={photo.src}
                alt={photo.label}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />

              {/* Red accent line */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              {/* Zoom icon */}
              <div className="absolute top-4 right-4 w-9 h-9 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-white/20">
                <ZoomIn size={16} className="text-white" />
              </div>

              {/* Text */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-white font-serif font-bold text-lg md:text-xl uppercase">{photo.label}</h3>
                <p className="text-gray-400 text-xs mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  {photo.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-400 mb-6">
            Nothing beats seeing it in person. Come for a free tour — no commitment required.
          </p>
          <a
            href="https://wa.me/918308896486"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="button-explore-free-trial"
            className="inline-block bg-primary text-white px-10 py-4 rounded font-bold uppercase tracking-wider hover:bg-primary/90 transition-all shadow-[0_0_24px_rgba(230,57,70,0.4)] hover:shadow-[0_0_40px_rgba(230,57,70,0.6)] hover:-translate-y-1 duration-300"
          >
            Book a Free Tour on WhatsApp
          </a>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden"
            >
              <img
                src={lightbox.src}
                alt={lightbox.label}
                className="w-full max-h-[75vh] object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black to-transparent">
                <h3 className="text-white font-serif font-bold text-2xl uppercase">{lightbox.label}</h3>
                <p className="text-gray-300 text-sm mt-1">{lightbox.desc}</p>
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-primary transition-colors"
              >
                <X size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
