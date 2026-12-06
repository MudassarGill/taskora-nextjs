import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { tableProducts } from "@/data/products";

export function generateStaticParams() {
  return tableProducts.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = tableProducts.find((product) => product.slug === slug);

  if (!item) {
    return { title: "Piece Not Found | Sofa Store" };
  }

  return {
    title: `${item.name} | Sofa Store`,
    description: item.shortDescription,
  };
}

export default async function CollectionDetailPage({ params }) {
  const { slug } = await params;
  const item = tableProducts.find((product) => product.slug === slug);

  if (!item) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-stone-50 px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/collection"
          className="inline-flex items-center text-sm font-semibold text-amber-700 hover:text-amber-900 transition"
        >
          &larr; Back to Collection
        </Link>

        <div className="mt-8 bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-sm grid md:grid-cols-2">
          <div className="relative min-h-[340px] md:min-h-[460px] bg-stone-100">
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="p-8 md:p-12 flex flex-col justify-between">
            <div>
              <span className="inline-block bg-amber-100 text-amber-800 text-xs font-semibold px-3 py-1 rounded-full">
                {item.category}
              </span>

              <h1 className="text-3xl md:text-4xl font-bold text-stone-900 mt-4">
                {item.name}
              </h1>

              <p className="text-2xl font-bold text-amber-700 mt-3">
                {item.price}
              </p>

              <p className="text-stone-600 mt-5 leading-8">
                {item.description}
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-4 pt-6 border-t border-stone-200 text-sm">
                <div>
                  <dt className="text-stone-500">Material</dt>
                  <dd className="font-semibold text-stone-900 mt-1">
                    {item.material}
                  </dd>
                </div>
                <div>
                  <dt className="text-stone-500">Dimensions</dt>
                  <dd className="font-semibold text-stone-900 mt-1">
                    {item.dimensions}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="bg-amber-700 text-white font-semibold px-6 py-3 rounded-lg hover:bg-amber-600 transition"
              >
                Inquire About This Piece
              </Link>
              <Link
                href="/"
                className="border border-stone-300 text-stone-800 font-semibold px-6 py-3 rounded-lg hover:bg-stone-100 transition"
              >
                Back Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

