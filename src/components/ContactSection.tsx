import React from "react";
import { motion } from "framer-motion";
import { SiWhatsapp } from "react-icons/si";
import { MapPin, Phone, Clock } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-background border-t border-white/5 relative">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-white uppercase mb-4">
                Visit Us Today
              </h2>
              <div className="w-20 h-1 bg-primary mb-6" />
              <p className="text-gray-400 text-lg">
                Ready to start your fitness journey? Drop by for a free trial or contact us for more information.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-card border border-white/10 flex items-center justify-center text-primary shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-white uppercase tracking-wider mb-1">Location</h4>
                  <p className="text-gray-400">SAI Compound, Near Gurudwara, Noon Ferry Sangam, Medical Lane, Achole Road, Nalasopara (E), Maharashtra</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-card border border-white/10 flex items-center justify-center text-primary shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-white uppercase tracking-wider mb-1">Phone</h4>
                  <p className="text-gray-400">+91 83088 96486</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-card border border-white/10 flex items-center justify-center text-primary shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-white uppercase tracking-wider mb-1">Hours</h4>
                  <p className="text-gray-400">6 AM – 11 PM, 7 days a week</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-white/10 rounded-2xl p-8 md:p-12 text-center"
          >
            <div className="w-20 h-20 bg-[#25D366]/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <SiWhatsapp size={40} className="text-[#25D366]" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-white uppercase mb-4">Fastest Response</h3>
            <p className="text-gray-400 mb-8">
              Message us on WhatsApp to claim your free trial, ask about pricing, or schedule a tour of the gym.
            </p>
            <a
              href="https://wa.me/918308896486"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full bg-[#25D366] text-white py-4 rounded font-bold uppercase tracking-wider hover:bg-[#128C7E] transition-colors shadow-[0_0_20px_rgba(37,211,102,0.3)]"
            >
              <SiWhatsapp size={20} />
              Chat With Us
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}