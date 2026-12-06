import Image from "next/image";
import Link from "next/link";
import ProductBox from "@/components/ProductBox";
import { bannerData, tableProducts } from "@/data/products";

const highlights = [
  {
    title: "Handcrafted Frames",
    description:
      "Every sofa and living room table is built using kiln-dried hardwood for years of everyday support.",
  },
  {
    title: "Curated Fabrics & Finishes",
    description:
      "Choose from warm oak, walnut tones, and soft stain-resistant upholstery tailored to your home.",
  },
  {
    title: "Showroom & Home Setup",
    description:
      "Visit Sofa Store in person or schedule white-glove delivery with placement right in your living room.",
  },
];

export default function Home() {
  return (
    <main className="bg-stone-50">
      {/* Main Banner Section */}
      <section className="relative min-h-[540px] md:min-h-[620px] flex items-center overflow-hidden bg-stone-900">
        <Image
          src={bannerData.image}
          alt={bannerData.alt}
          fill
          preload={true}
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Dark gradient for readable text over banner image */}
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/85 via-stone-950/60 to-stone-950/25" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 py-20">
          <div className="max-w-2xl">
            <span className="inline-block bg-amber-700/90 text-amber-50 text-xs font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded-full">
              {bannerData.eyebrow}
            </span>

            <h1 className="text-4xl md:text-6xl font-bold text-white mt-5 leading-tight">
              {bannerData.title}
            </h1>

            <p className="text-stone-200 text-lg mt-5 leading-8">
              {bannerData.subtitle}
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                href="/collection"
                className="bg-amber-700 text-white font-semibold px-7 py-3.5 rounded-lg hover:bg-amber-600 transition shadow-lg"
              >
                Explore Table Boxes
              </Link>

              <Link
                href="/services"
                className="bg-white/10 backdrop-blur border border-white/30 text-white font-semibold px-7 py-3.5 rounded-lg hover:bg-white/20 transition"
              >
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Table Image Boxes Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-amber-700">
              Featured Collection
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-2">
              Tables Made for Your Sofa
            </h2>
            <p className="text-stone-600 mt-3 max-w-2xl">
              Explore our curated collection of coffee tables, side tables, and
              console pieces crafted to complement Sofa Store seating.
            </p>
          </div>

          <Link
            href="/collection"
            className="text-sm font-semibold text-amber-700 hover:text-amber-900 transition shrink-0"
          >
            View All Pieces &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {tableProducts.map((item) => (
            <ProductBox key={item.slug} item={item} />
          ))}
        </div>
      </section>

      {/* Why Sofa Store Section */}
      <section className="bg-white border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-sm font-semibold uppercase tracking-widest text-amber-700">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-2">
              Designed Around Real Living Rooms
            </h2>
            <p className="text-stone-600 mt-4">
              From custom upholstery to sturdy center tables, every detail at
              Sofa Store is made to feel inviting from day one.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {highlights.map((feature, index) => (
              <div
                key={feature.title}
                className="p-8 rounded-2xl bg-stone-50 border border-stone-200 hover:shadow-md transition"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-amber-700 text-white text-sm font-bold">
                  0{index + 1}
                </span>
                <h3 className="text-xl font-bold text-stone-900 mt-5">
                  {feature.title}
                </h3>
                <p className="text-stone-600 mt-3 leading-7">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Showroom CTA */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-stone-900 text-white rounded-3xl px-8 py-12 md:px-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-2xl md:text-3xl font-bold">
              Looking for a Custom Sofa or Table Size?
            </h2>
            <p className="text-stone-300 mt-3 leading-7">
              Tell us about your living space or visit the Sofa Store showroom
              for wood and fabric samples.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 shrink-0">
            <Link
              href="/contact"
              className="bg-amber-700 text-white font-semibold px-6 py-3 rounded-lg hover:bg-amber-600 transition"
            >
              Contact Us
            </Link>
            <Link
              href="/about"
              className="border border-stone-600 text-stone-200 font-semibold px-6 py-3 rounded-lg hover:bg-stone-800 transition"
            >
              About Sofa Store
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
