import React from "react";
import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "How do I get my free trial?", a: "Simply click the 'Claim Free Trial' button and send us a message on WhatsApp. You can walk in any day between 6 AM and 11 PM to start your trial." },
  { q: "What are your operating hours?", a: "We are open 7 days a week, from 6 AM to 11 PM. Perfect for both early birds and night owls." },
  { q: "Do I need prior gym experience?", a: "Not at all! We welcome beginners. Our expert trainers are here to guide you and create a personalized plan based on your current fitness level." },
  { q: "What classes do you offer?", a: "We offer Weight Training, Cardio, CrossFit, Yoga, and Zumba. Check out our Group Classes section for more details." },
  { q: "Is parking available?", a: "Yes, we provide dedicated parking facilities for our members." },
  { q: "Are locker and shower facilities available?", a: "Yes, we offer premium locker and shower facilities to make your pre or post-workout routine convenient." },
  { q: "How do I become a member?", a: "You can sign up at the front desk after your free trial, or contact us via WhatsApp to select a membership plan and register online." },
];

export function FAQ() {
  return (
    <section className="py-24 bg-card border-t border-white/5 relative">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-white uppercase mb-4"
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "80px" }}
            viewport={{ once: true }}
            className="h-1 bg-secondary mx-auto"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-white/10 border-b">
                <AccordionTrigger className="text-left font-serif text-lg md:text-xl font-medium text-white hover:text-secondary py-6">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-400 text-base leading-relaxed pb-6">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}