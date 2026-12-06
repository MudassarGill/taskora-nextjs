import Image from "next/image";
import Link from "next/link";
import { bannerData } from "@/data/products";

export const metadata = {
  title: "About Us | Sofa Store",
  description:
    "Learn about Sofa Store, our craftsmanship, and how we craft sofas and living room tables.",
};

const values = [
  {
    title: "Built to Last",
    detail:
      "Solid kiln-dried wood frames and reinforced joinery stand up to busy family living rooms.",
  },
  {
    title: "Thoughtful Proportions",
    detail:
      "Every coffee table, side table, and sofa is sized to make conversation and comfort effortless.",
  },
  {
    title: "Honest Materials",
    detail:
      "Natural timber grains, breathable linens, and high-resilience cushions without unnecessary markups.",
  },
];

export default function About() {
  return (
    <main className="bg-stone-50">
      <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-sm font-semibold uppercase tracking-widest text-amber-700">
            Our Story
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mt-3 leading-tight">
            Crafting Welcoming Living Spaces Since Day One
          </h1>

          <p className="text-lg text-stone-600 mt-6 leading-8">
            Sofa Store started with a simple goal: build comfortable, lasting
            sofas and solid wood living room tables that feel at home in real
            spaces.
          </p>

          <p className="text-stone-600 mt-4 leading-8">
            Whether you are furnishing a cozy apartment or a full family lounge,
            our workshop and showroom team helps you match seating depth, fabric
            texture, and table proportions with confidence.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <Link
              href="/collection"
              className="bg-amber-700 text-white font-semibold px-6 py-3 rounded-lg hover:bg-amber-600 transition"
            >
              Browse Table Boxes
            </Link>
            <Link
              href="/contact"
              className="border border-stone-300 text-stone-800 font-semibold px-6 py-3 rounded-lg hover:bg-stone-100 transition"
            >
              Visit Showroom
            </Link>
          </div>
        </div>

        <div className="relative h-80 md:h-[420px] rounded-2xl overflow-hidden shadow-lg border border-stone-200">
          <Image
            src={bannerData.image}
            alt="Sofa Store showroom living room display"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="bg-white border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold text-stone-900 text-center">
            What Guides Our Craft
          </h2>
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {values.map((value) => (
              <div
                key={value.title}
                className="p-7 rounded-2xl bg-stone-50 border border-stone-200"
              >
                <h3 className="text-xl font-bold text-stone-900">
                  {value.title}
                </h3>
                <p className="text-stone-600 mt-3 leading-7">{value.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
