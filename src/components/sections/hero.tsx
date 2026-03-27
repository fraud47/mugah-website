"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative w-full min-h-[100svh] flex items-center overflow-hidden bg-primary">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-[url('/home.jpeg')] bg-cover bg-center opacity-50" />
        {/* Stronger gradient on mobile so text is always readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent md:hidden" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 py-24 md:py-0">
        <div className="max-w-2xl flex flex-col gap-6 md:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-secondary font-sans font-bold uppercase tracking-[0.3em] text-xs md:text-sm">
              Excellence in Design
            </span>
            <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif mt-4 leading-[1.1]">
              Elevating the <br />
              <span className="luxury-text italic">Art of Living</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-zinc-300 text-base md:text-lg lg:text-xl font-sans leading-relaxed max-w-lg"
          >
            Bespoke kitchen and home designs tailored to your sophisticated lifestyle. Where craftsmanship meets modern luxury.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button variant="secondary" size="lg" className="w-full sm:w-auto">View Portfolio</Button>
            <Button
              variant="outline"
              size="lg"
              className="text-white border-white hover:bg-white hover:text-primary w-full sm:w-auto"
            >
              Our Process
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator — hidden on very small screens */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2"
      >
        <div className="w-[1px] h-10 bg-zinc-500" />
        <span className="text-zinc-500 text-[10px] tracking-widest uppercase">Scroll</span>
      </motion.div>
    </section>
  );
}
