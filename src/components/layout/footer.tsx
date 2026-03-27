import Link from "next/link";
import { LuInstagram } from "react-icons/lu";
import { FaFacebookSquare, FaTwitter, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import { HiOutlineMailOpen } from "react-icons/hi";

export function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 md:pt-20 pb-10 px-6 md:px-12">
      {/* Fixed typo: `max-w-7-xl` → `max-w-7xl` */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
        {/* Brand */}
        <div className="flex flex-col gap-5 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center">
            <img src="/logo.png" alt="Mugah Designs" className="h-12 w-auto object-contain brightness-0 invert" />
          </div>
          <p className="text-zinc-400 text-sm leading-relaxed">
            Elevating everyday living through bespoke kitchen and home designs. Craftsmanship meets modern elegance in every project.
          </p>
          <div className="flex gap-4">
            <Link href="#" aria-label="Instagram" className="text-zinc-400 hover:text-secondary transition-colors"><LuInstagram size={20} /></Link>
            <Link href="#" aria-label="Facebook" className="text-zinc-400 hover:text-secondary transition-colors"><FaFacebookSquare size={20} /></Link>
            <Link href="#" aria-label="Twitter" className="text-zinc-400 hover:text-secondary transition-colors"><FaTwitter size={20} /></Link>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-5">
          <h3 className="text-base font-serif font-bold uppercase tracking-widest text-secondary">Quick Links</h3>
          <ul className="flex flex-col gap-3 text-sm text-zinc-400">
            {["Our Portfolio", "Kitchen Design", "Home Renovation", "Process & Pricing"].map((item) => (
              <li key={item}>
                <Link href="#" className="hover:text-white transition-colors">{item}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className="flex flex-col gap-5">
          <h3 className="text-base font-serif font-bold uppercase tracking-widest text-secondary">Services</h3>
          <ul className="flex flex-col gap-3 text-sm text-zinc-400">
            {["Custom Cabinetry", "Spatial Planning", "Interior Styling", "Project Management"].map((item) => (
              <li key={item}>
                <Link href="#" className="hover:text-white transition-colors">{item}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-5">
          <h3 className="text-base font-serif font-bold uppercase tracking-widest text-secondary">Get In Touch</h3>
          <div className="flex flex-col gap-4 text-sm text-zinc-400">
            <div className="flex items-start gap-3">
              <FaPhone size={14} className="text-secondary mt-0.5 flex-shrink-0" />
              <span>0773828126 <br/> 0772528211</span>
            </div>
            <div className="flex items-start gap-3">
              <HiOutlineMailOpen size={16} className="text-secondary mt-0.5 flex-shrink-0" />
              <span>info@mugahdesigns.com</span>
            </div>
            <div className="flex items-start gap-3">
              <FaMapMarkerAlt size={14} className="text-secondary mt-0.5 flex-shrink-0" />
              <span>4145 Mainway Meadows Waterfalls, Harare</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-800 mt-14 md:mt-20 pt-8 text-center text-xs text-zinc-500 uppercase tracking-widest">
        &copy; {new Date().getFullYear()} Mugah Designs. All Rights Reserved.
      </div>
    </footer>
  );
}
