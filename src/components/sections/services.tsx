"use client";

import { motion } from "framer-motion";
import { Hammer, Ruler, Palette, PenTool } from "lucide-react";

const services = [
  {
    title: "Kitchen Design",
    description: "Functional and beautiful kitchens tailored specifically to your needs and culinary style.",
    icon: <Hammer className="text-secondary" size={32} />,
  },
  {
    title: "Spatial Planning",
    description: "Maximizing the potential of every square inch with intelligent layout and flow design.",
    icon: <Ruler className="text-secondary" size={32} />,
  },
  {
    title: "Interior Styling",
    description: "Curated selection of materials, textures, and furniture to create a cohesive atmosphere.",
    icon: <Palette className="text-secondary" size={32} />,
  },
  {
    title: "Custom Cabinetry",
    description: "Bespoke storage solutions crafted with the finest materials and artisanal precision.",
    icon: <PenTool className="text-secondary" size={32} />,
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export function Services() {
  return (
    <section className="py-16 md:py-24 bg-white px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-8 mb-12 md:mb-16"
        >
          <div className="max-w-xl">
            <span className="text-secondary font-sans font-bold uppercase tracking-widest text-xs">Our Expertise</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-black mt-4">
              Unmatched Craftsmanship in Every Detail
            </h2>
          </div>
          <p className="text-zinc-500 text-sm md:max-w-xs leading-relaxed">
            We provide comprehensive design and renovation services, ensuring your vision is brought to life with zero compromise on quality.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="group p-8 border border-zinc-100 hover:border-secondary transition-all duration-500 hover:shadow-xl hover:shadow-zinc-100"
            >
              <div className="mb-6 transform group-hover:scale-110 transition-transform duration-500">
                {service.icon}
              </div>
              <h3 className="text-xl font-serif font-bold mb-4">{service.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{service.description}</p>
              <div className="mt-8 border-b-2 border-zinc-100 w-12 group-hover:w-full group-hover:border-secondary transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
