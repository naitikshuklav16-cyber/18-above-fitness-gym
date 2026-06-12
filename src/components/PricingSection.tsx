import React from "react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Basic",
    price: "₹799",
    period: "/month",
    features: ["Gym Access", "Weights", "Cardio", "Locker", "Parking"],
    popular: false,
  },
  {
    name: "Premium",
    price: "₹1,299",
    period: "/month",
    features: ["Everything in Basic", "Classes", "Workout Plan", "Trainer Guidance"],
    popular: true,
  },
  {
    name: "Elite Annual",
    price: "₹9,999",
    period: "/year",
    features: ["Everything in Premium", "Nutrition Guidance", "Priority Trainer", "2 Months Free", "Friend Trial Pass"],
    popular: false,
  },
];

export function PricingSection() {
  return (
    <section id="membership" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-white uppercase mb-4"
          >
            Transparent Pricing. No Hidden Fees.
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "80px" }}
            viewport={{ once: true }}
            className="h-1 bg-primary mx-auto"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className={`relative bg-card border rounded-2xl p-8 flex flex-col h-full ${
                plan.popular 
                  ? "border-secondary shadow-[0_0_30px_rgba(255,215,0,0.15)] md:-mt-8 md:mb-8" 
                  : "border-white/10"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-secondary text-background px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-serif font-bold text-white uppercase tracking-wider mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl md:text-5xl font-bold text-primary">{plan.price}</span>
                  <span className="text-gray-400 ml-1">{plan.period}</span>
                </div>
              </div>

              <ul className="flex-1 space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <span className={`flex-shrink-0 flex items-center justify-center text-sm ${plan.popular ? 'text-secondary' : 'text-primary'}`}>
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
                className={`w-full py-4 rounded font-bold uppercase tracking-wider text-center transition-all duration-300 ${
                  plan.popular
                    ? "bg-secondary text-background hover:bg-yellow-400 hover:shadow-[0_0_20px_rgba(255,215,0,0.4)]"
                    : "bg-transparent border-2 border-white/20 text-white hover:border-primary hover:bg-primary/10"
                }`}
              >
                Get Started on WhatsApp
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}