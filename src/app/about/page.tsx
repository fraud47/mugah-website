"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "12+", label: "Years of Experience" },
  { value: "380+", label: "Projects Completed" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "40+", label: "Design Awards" },
];

const team = [
  { name: "Amara Osei", role: "Principal Designer", image: "/home.jpeg" },
  { name: "James Nkrumah", role: "Kitchen Specialist", image: "/kitchen.jpeg" },
  { name: "Lena Boateng", role: "Interior Stylist", image: "/fitted_wadrobe.jpeg" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />

      {/* Hero */}
      <section className="bg-primary text-white py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-secondary font-sans font-bold uppercase tracking-widest text-xs">Who We Are</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif mt-4 max-w-2xl leading-tight">
              Designing Spaces, <span className="luxury-text italic">Enriching Lives</span>
            </h1>
            <p className="text-zinc-400 mt-6 text-lg max-w-xl leading-relaxed">
              Mugah Designs is a premier kitchen and home design studio dedicated to transforming everyday living spaces into extraordinary environments.
            </p>
          </motion.div>
          <div className="flex items-center gap-2 mt-8 text-xs text-zinc-500 uppercase tracking-widest">
            <Link href="/" className="hover:text-secondary transition-colors">Home</Link>
            <span>/</span>
            <span className="text-secondary">About</span>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24 bg-white px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-secondary font-sans font-bold uppercase tracking-widest text-xs">Our Story</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mt-4 mb-6">
              Born from a Passion for Beautiful Spaces
            </h2>
            <p className="text-zinc-500 leading-relaxed mb-6">
              Founded over a decade ago, Mugah Designs began as a small kitchen renovation studio. Through relentless dedication to quality and an unwavering eye for aesthetics, we&apos;ve grown into one of the region&apos;s most respected home design practices.
            </p>
            <p className="text-zinc-500 leading-relaxed mb-8">
              Every project we take on is a collaboration — we listen deeply to your needs, your style, and your lifestyle before a single line is drawn. The result is always a space that feels unmistakably yours.
            </p>
            <Link href="/projects">
              <Button variant="outline">View Our Work</Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative aspect-[4/3] overflow-hidden"
          >
            <Image src="/kitchen_table.jpeg" alt="Mugah Designs studio" fill className="object-cover" />
            <div className="absolute -bottom-4 -left-4 w-28 h-28 border-b-4 border-l-4 border-secondary -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 md:py-20 bg-primary px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-serif font-bold text-secondary">{stat.value}</div>
              <div className="text-zinc-400 text-xs uppercase tracking-widest mt-2">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24 bg-accent px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="text-center mb-12 md:mb-16"
          >
            <span className="text-secondary font-sans font-bold uppercase tracking-widest text-xs">The Team</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mt-4 text-black">Meet the Creatives</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="group text-center"
              >
                <div className="relative aspect-square overflow-hidden mb-5">
                  <Image src={member.image} alt={member.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
                </div>
                <h3 className="font-serif font-bold text-xl">{member.name}</h3>
                <p className="text-secondary text-xs uppercase tracking-widest mt-1">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-16 px-6 md:px-12 text-center border-t border-zinc-100">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-secondary font-bold uppercase tracking-widest text-xs">Work With Us</span>
          <h2 className="text-3xl md:text-4xl font-serif mt-4 mb-8">
            Ready to Start Your Project?
          </h2>
          <Link href="/#contact">
            <Button variant="primary" size="lg">Get a Free Consultation</Button>
          </Link>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
