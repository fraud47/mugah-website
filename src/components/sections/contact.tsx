"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const steps = [
  { num: "01", title: "Discovery Call", desc: "A brief conversation to understand your goals." },
  { num: "02", title: "Design Proposal", desc: "Detailed walkthrough of your custom concept." },
  { num: "03", title: "Build & Deliver", desc: "Precision execution with milestone check-ins." },
];

export function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-white px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        {/* Left: info */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-secondary font-sans font-bold uppercase tracking-widest text-xs">
            Start Your Journey
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mt-4 mb-6">
            Let&apos;s Design Your <br className="hidden sm:block" /> Dream Space
          </h2>
          <p className="text-zinc-500 text-base md:text-lg leading-relaxed mb-10">
            Ready to elevate your home? Schedule a complimentary consultation with our lead designers today. We&apos;ll discuss your vision, budget, and timeline.
          </p>

          <div className="flex flex-col gap-5">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="flex gap-4 items-start"
              >
                <div className="w-12 h-12 flex-shrink-0 bg-accent flex items-center justify-center text-secondary font-bold font-serif text-xl border border-secondary/20">
                  {step.num}
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-xs mb-1">{step.title}</h4>
                  <p className="text-zinc-400 text-sm">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right: form */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="bg-primary p-8 sm:p-10 md:p-14 shadow-2xl relative"
        >
          <div className="absolute -top-4 -right-4 w-20 h-20 border-t-4 border-r-4 border-secondary -z-10" />

          <form className="flex flex-col gap-5">
            <h3 className="text-white text-2xl font-serif font-bold mb-2 italic">
              Request a Consultation
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <input type="text" placeholder="FIRST NAME"
                className="bg-transparent border-b border-zinc-700 py-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-secondary transition-colors uppercase tracking-widest text-xs" />
              <input type="text" placeholder="LAST NAME"
                className="bg-transparent border-b border-zinc-700 py-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-secondary transition-colors uppercase tracking-widest text-xs" />
            </div>

            <input type="email" placeholder="EMAIL ADDRESS"
              className="bg-transparent border-b border-zinc-700 py-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-secondary transition-colors uppercase tracking-widest text-xs" />

            <input type="tel" placeholder="PHONE NUMBER"
              className="bg-transparent border-b border-zinc-700 py-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-secondary transition-colors uppercase tracking-widest text-xs" />

            <textarea rows={4} placeholder="TELL US ABOUT YOUR PROJECT"
              className="bg-transparent border-b border-zinc-700 py-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-secondary transition-colors uppercase tracking-widest text-xs resize-none" />

            <Button variant="secondary" size="lg" className="w-full mt-4">
              Send Request
            </Button>
          </form>
        </motion.div>

      </div>
    </section>
  );
}
