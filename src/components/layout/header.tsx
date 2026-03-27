"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { LuInstagram } from "react-icons/lu";
import { FaFacebookSquare, FaTwitter, FaPhone } from "react-icons/fa";
import { HiOutlineMailOpen } from "react-icons/hi";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Kitchens", href: "/projects" },
  { label: "Home Design", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/#contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <header className="w-full flex flex-col">
        {/* Top Bar */}
        <div
          className={cn(
            "bg-primary text-white px-6 justify-between items-center text-xs tracking-widest transition-all duration-500 overflow-hidden hidden md:flex",
            scrolled ? "max-h-0 py-0 opacity-0" : "max-h-12 py-2 opacity-100"
          )}
        >
          <div className="flex gap-6">
            <div className="flex items-center gap-2">
              <FaPhone size={13} className="text-secondary" />
              <span>0773828126 | 0772528211</span>
            </div>
            <div className="flex items-center gap-2">
              <HiOutlineMailOpen size={13} className="text-secondary" />
              <span>HELLO@MUGAHDESIGNS.COM</span>
            </div>
          </div>
          <div className="flex gap-4">
            <Link href="https://instagram.com" target="_blank" aria-label="Instagram" className="hover:text-secondary transition-colors"><LuInstagram size={14} /></Link>
            <Link href="https://facebook.com" target="_blank" aria-label="Facebook" className="hover:text-secondary transition-colors"><FaFacebookSquare size={14} /></Link>
            <Link href="https://twitter.com" target="_blank" aria-label="Twitter" className="hover:text-secondary transition-colors"><FaTwitter size={14} /></Link>
          </div>
        </div>

        {/* Main Nav */}
        <nav
          className={cn(
            "fixed top-0 left-0 right-0 z-50 px-6 md:px-12 flex justify-between items-center transition-all duration-500",
            scrolled
              ? "bg-white/10 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/10 py-4"
              : "bg-white border-b border-zinc-100 py-5"
          )}
        >
          <Link href="/" className="flex items-center">
            <img
              src="/logo.png"
              alt="Mugah Designs"
              className={cn("h-10 md:h-14 w-auto object-contain transition-all duration-300", scrolled ? "brightness-0 invert" : "")}
            />
          </Link>

          <div className={cn("hidden lg:flex gap-8 items-center font-sans text-sm font-semibold tracking-widest uppercase transition-colors duration-300", scrolled ? "text-white" : "text-black")}>
            {navLinks.map((link) => (
              <Link key={link.label} href={link.href} className="hover:text-secondary transition-colors">
                {link.label}
              </Link>
            ))}
            <Button variant={scrolled ? "secondary" : "outline"} size="sm">Get a Quote</Button>
          </div>

          <button
            className={cn("lg:hidden p-2 rounded transition-colors", scrolled ? "text-white" : "text-black")}
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <HiMenuAlt3 size={26} />
          </button>
        </nav>

        <div className="h-[73px]" />
      </header>

      {/* Mobile Drawer */}
      <div className={cn("fixed inset-0 z-[60] transition-opacity duration-300", mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none")}>
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
        <div className={cn("absolute top-0 right-0 h-full w-4/5 max-w-sm bg-primary flex flex-col transition-transform duration-300 ease-in-out", mobileOpen ? "translate-x-0" : "translate-x-full")}>
          <div className="flex justify-between items-center px-8 py-6 border-b border-zinc-800">
            <div className="flex items-center">
              <img src="/logo.png" alt="Mugah Designs" className="h-8 w-auto object-contain brightness-0 invert" />
            </div>
            <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="text-zinc-400 hover:text-white transition-colors">
              <HiX size={24} />
            </button>
          </div>

          <nav className="flex flex-col gap-1 px-8 py-8 flex-grow">
            {navLinks.map((link) => (
              <Link key={link.label} href={link.href} onClick={() => setMobileOpen(false)}
                className="text-zinc-300 hover:text-secondary font-sans font-semibold uppercase tracking-widest text-sm py-4 border-b border-zinc-800 transition-colors">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="px-8 py-8 border-t border-zinc-800">
            <Button variant="secondary" size="lg" className="w-full">Get a Quote</Button>
            <div className="flex justify-center gap-6 mt-6">
              <Link href="https://instagram.com" target="_blank" aria-label="Instagram" className="text-zinc-500 hover:text-secondary transition-colors"><LuInstagram size={20} /></Link>
              <Link href="https://facebook.com" target="_blank" aria-label="Facebook" className="text-zinc-500 hover:text-secondary transition-colors"><FaFacebookSquare size={20} /></Link>
              <Link href="https://twitter.com" target="_blank" aria-label="Twitter" className="text-zinc-500 hover:text-secondary transition-colors"><FaTwitter size={20} /></Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
