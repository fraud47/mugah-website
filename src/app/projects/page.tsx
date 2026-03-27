"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { projects, categories } from "@/lib/projects-data";
import { Button } from "@/components/ui/button";

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <main className="min-h-screen flex flex-col">
      <Header />

      {/* Page Hero */}
      <section className="bg-primary text-white py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <span className="text-secondary font-sans font-bold uppercase tracking-widest text-xs">
            Our Work
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif mt-4 max-w-2xl leading-tight">
            All Projects
          </h1>
          <p className="text-zinc-400 mt-6 text-lg max-w-xl leading-relaxed">
            Explore our full portfolio of bespoke kitchen and home design projects, each crafted with precision and passion.
          </p>
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mt-8 text-xs text-zinc-500 uppercase tracking-widest">
            <Link href="/" className="hover:text-secondary transition-colors">Home</Link>
            <span>/</span>
            <span className="text-secondary">Projects</span>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-white border-b border-zinc-100 px-6 md:px-12 py-6 sticky top-[73px] z-40">
        <div className="max-w-7xl mx-auto flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs uppercase tracking-widest font-semibold transition-all duration-300 border ${
                activeCategory === cat
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-zinc-500 border-zinc-200 hover:border-primary hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="flex-grow bg-accent px-6 md:px-12 py-12 md:py-20">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((project, index) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="group overflow-hidden bg-white shadow-sm hover:shadow-xl transition-shadow duration-500"
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500" />
                  </div>

                  {/* Card body */}
                  <div className="p-6">
                    <span className="text-secondary text-xs uppercase tracking-widest font-bold">
                      {project.category}
                    </span>
                    <h2 className="text-xl font-serif font-bold mt-2 mb-3">{project.title}</h2>
                    <p className="text-zinc-500 text-sm leading-relaxed">{project.description}</p>
                    <div className="mt-4 border-b-2 border-zinc-100 w-10 group-hover:w-full group-hover:border-secondary transition-all duration-500" />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <p className="text-center text-zinc-400 py-24 text-sm uppercase tracking-widest">
              No projects in this category yet.
            </p>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-primary text-white py-16 px-6 md:px-12 text-center">
        <span className="text-secondary font-bold uppercase tracking-widest text-xs">Ready to start?</span>
        <h2 className="text-3xl md:text-4xl font-serif mt-4 mb-8">Let&apos;s Build Your Dream Space</h2>
        <Link href="/#contact">
          <Button variant="secondary" size="lg">Get a Free Consultation</Button>
        </Link>
      </section>

      <Footer />
    </main>
  );
}
