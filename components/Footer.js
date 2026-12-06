import Link from "next/link";
import Logo from "@/components/Logo";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Collection", href: "/collection" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
  { name: "Customer Login", href: "/login" },
];

const categories = [
  { name: "Coffee Tables", href: "/collection" },
  { name: "Side & End Tables", href: "/collection" },
  { name: "Custom Sofas", href: "/services" },
  { name: "Reupholstery", href: "/services" },
];

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-300 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-6 py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand Column */}
        <div>
          <Link href="/" className="flex items-center gap-3">
            <Logo className="w-9 h-9" />
            <span className="text-xl font-bold text-white">
              Sofa <span className="text-amber-500">Store</span>
            </span>
          </Link>
          <p className="text-sm text-stone-400 mt-4 leading-6">
            Handcrafted sofas, accent seating, and solid wood living room
            tables designed for everyday comfort and timeless style.
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Pages
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="text-stone-400 hover:text-amber-400 transition"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Products & Services */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            What We Offer
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {categories.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="text-stone-400 hover:text-amber-400 transition"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Showroom Info */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Showroom
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-stone-400">
            <li>124 Oakwood Avenue, Design District</li>
            <li>Mon – Sat: 10:00 AM – 7:00 PM</li>
            <li>Sun: 11:00 AM – 5:00 PM</li>
            <li className="pt-1 text-amber-400">hello@sofastore.com</li>
            <li>+1 (555) 234-5678</li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
          <p>&copy; 2026 Sofa Store. All rights reserved.</p>
          <p>Crafted with Next.js App Router</p>
        </div>
      </div>
    </footer>
  );
}

