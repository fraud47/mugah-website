"use client";

import { motion } from "framer-motion";

const shorts = [
  { id: "Oe0RIDTNzBI", title: "Kitchen Transformation" },
  { id: "ecg_QMIf5es", title: "Modern Home Design" },
  { id: "kdjOBFmGQ60", title: "Interior Styling Tips" },
  { id: "MrJqffgbjaQ", title: "Bespoke Cabinetry" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export function Shorts() {
  return (
    <section className="py-16 md:py-24 bg-primary px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-12 md:mb-16"
        >
          <div>
            <span className="text-secondary font-sans font-bold uppercase tracking-widest text-xs">
              Behind the Scenes
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white mt-4">
              Watch Us Work
            </h2>
          </div>
          <p className="text-zinc-400 text-sm max-w-xs leading-relaxed">
            Follow our journey on social media and see our latest projects come to life.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {shorts.map((short) => (
            <motion.div
              key={short.id}
              variants={cardVariants}
              className="group flex flex-col gap-4 bg-zinc-900 border border-zinc-800 hover:border-secondary transition-colors duration-500"
            >
              <div className="relative w-full" style={{ paddingBottom: "177.78%" }}>
                <iframe
                  src={`https://www.youtube.com/embed/${short.id}?rel=0&modestbranding=1`}
                  title={short.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                  className="absolute inset-0 w-full h-full"
                />
              </div>
              <div className="px-4 pb-5">
                <div className="border-b border-zinc-800 mb-3 w-8 group-hover:w-full group-hover:border-secondary transition-all duration-500" />
                <h3 className="text-white font-serif text-base font-bold">{short.title}</h3>
                <span className="text-zinc-500 text-xs uppercase tracking-widest mt-1 block">Mugah Designs</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
