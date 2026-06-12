import React from "react";
import { Facebook, Instagram, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] pt-16 pb-8 border-t border-secondary/20 relative">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-secondary to-transparent opacity-50" />
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Col */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">👑</span>
              <span className="font-serif font-bold text-2xl tracking-wider text-white">
                18 ABOVE <span className="text-primary">FITNESS</span>
              </span>
            </div>
            <p className="text-gray-400 font-light max-w-sm mb-6">
              Transform Your Body. Elevate Your Life. The premier fitness destination in Nalasopara (E).
            </p>
            <a
              href="https://wa.me/918308896486"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-primary/10 border border-primary/50 text-primary px-6 py-2 rounded font-bold uppercase tracking-wider text-sm hover:bg-primary hover:text-white transition-colors"
            >
              Get Free Trial
            </a>
          </div>

          {/* Links Col */}
          <div>
            <h4 className="font-serif font-bold text-white uppercase tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Services', 'Classes', 'Membership', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-gray-400 hover:text-secondary transition-colors uppercase tracking-wider text-sm font-medium">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social/Contact Col */}
          <div>
            <h4 className="font-serif font-bold text-white uppercase tracking-wider mb-6">Follow Us</h4>
            <div className="flex items-center gap-4 mb-8">
              <a href="#" className="w-10 h-10 rounded-full bg-card border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-secondary hover:bg-secondary/10 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-card border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-secondary hover:bg-secondary/10 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-card border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-secondary hover:bg-secondary/10 transition-colors">
                <Youtube size={20} />
              </a>
            </div>
            
            <div className="text-gray-400 text-sm">
              <p className="mb-2">SAI Compound, Near Gurudwara</p>
              <p className="mb-2">Achole Road, Nalasopara (E)</p>
              <p>+91 83088 96486</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2024 18 Above Fitness. All Rights Reserved.
          </p>
          <div className="text-gray-500 text-sm flex gap-4">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}