"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Collection", href: "/collection" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-stone-950/95 backdrop-blur border-b border-stone-800">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 group"
          onClick={() => setMenuOpen(false)}
        >
          <Logo className="w-9 h-9 transition-transform group-hover:scale-105" />
          <div className="leading-tight">
            <span className="block text-xl font-bold tracking-tight text-white">
              Sofa <span className="text-amber-500">Store</span>
            </span>
            <span className="block text-[11px] uppercase tracking-widest text-stone-400">
              Living &amp; Tables
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition ${
                isActive(link.href)
                  ? "text-amber-400"
                  : "text-stone-200 hover:text-amber-400"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Login / CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm font-medium text-stone-200 hover:text-amber-400 px-3 py-2 transition"
          >
            Login
          </Link>
          <Link
            href="/contact"
            className="bg-amber-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-amber-600 transition"
          >
            Book Visit
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl text-white p-1"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden border-t border-stone-800 px-6 py-4 flex flex-col gap-4 bg-stone-950">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`text-base font-medium transition ${
                isActive(link.href)
                  ? "text-amber-400"
                  : "text-stone-200 hover:text-amber-400"
              }`}
            >
              {link.name}
            </Link>
          ))}

          <div className="pt-2 border-t border-stone-800 flex flex-col gap-3">
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="border border-stone-700 text-stone-200 text-center px-5 py-2.5 rounded-lg hover:bg-stone-800 transition"
            >
              Login
            </Link>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="bg-amber-700 text-white text-center font-semibold px-5 py-2.5 rounded-lg hover:bg-amber-600 transition"
            >
              Book Visit
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
