"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Instagram } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const getLinkHref = (selector: string) => {
    return isHome ? selector : `/${selector}`;
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-[100] px-6 py-8 flex justify-between items-center mix-blend-difference"
    >
      <Link href="/" className="text-white font-bold text-2xl tracking-tighter hover:opacity-80 transition-opacity">
        Adarsh A S
      </Link>

      <div className="hidden md:flex gap-8 text-sm font-medium text-white/80">
        <Link href={getLinkHref("#about")} className="hover:text-white transition-colors">
          About
        </Link>
        <Link href={getLinkHref("#skills")} className="hover:text-white transition-colors">
          Skills
        </Link>
        <Link href={getLinkHref("#work")} className="hover:text-white transition-colors">
          Selected Work
        </Link>
        <Link href="/contact" className={`hover:text-white transition-colors ${pathname === "/contact" ? "text-white border-b border-white pb-1" : ""}`}>
          Contact
        </Link>
      </div>

      <div className="flex gap-6 text-white/60">
        <a href="https://github.com/Aadarsh279" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
          <Github size={18} />
        </a>
        <a href="https://linkedin.com/in/as-adarsh" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
          <Linkedin size={18} />
        </a>
        <a href="https://instagram.com/adarsh___a_s" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
          <Instagram size={18} />
        </a>
      </div>
    </motion.nav>
  );
};

export default Navbar;
