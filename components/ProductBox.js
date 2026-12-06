import Image from "next/image";
import Link from "next/link";

export default function ProductBox({ item }) {
  return (
    <article className="group bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      {/* Image Box */}
      <div className="relative h-64 w-full bg-stone-100 overflow-hidden">
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 bg-stone-950/80 text-white text-xs font-medium px-3 py-1 rounded-full">
          {item.category}
        </span>
      </div>

      {/* Box Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-lg font-bold text-stone-900">{item.name}</h3>
            <span className="text-sm font-bold text-amber-700 shrink-0">
              {item.price}
            </span>
          </div>

          <p className="text-sm text-stone-600 mt-2 leading-6">
            {item.shortDescription}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between">
          <span className="text-xs text-stone-500">{item.dimensions}</span>
          <Link
            href={`/collection/${item.slug}`}
            className="text-sm font-semibold text-amber-700 hover:text-amber-900 transition"
          >
            View Box &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}

