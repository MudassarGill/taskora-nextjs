"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { sofaServices } from "@/data/products";
import { fetchServices } from "@/lib/api";

export default function Services() {
  const [services, setServices] = useState(sofaServices);

  useEffect(() => {
    let active = true;
    fetchServices()
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setServices(data);
        }
      })
      .catch(() => {
        // Keep local fallback when backend is not running
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="min-h-screen bg-stone-50 px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-semibold uppercase tracking-widest text-amber-700">
            How We Help
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mt-2">
            Sofa Store Services
          </h1>
          <p className="text-stone-600 mt-4 leading-7">
            From custom-built sofas and matching wooden tables to restoration
            and home setup, we support your living room at every step.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200 hover:shadow-md transition"
            >
              <span className="inline-block bg-amber-100 text-amber-800 text-xs font-semibold px-3 py-1 rounded-full">
                {service.tag}
              </span>
              <h2 className="text-xl font-bold text-stone-900 mt-4">
                {service.title}
              </h2>
              <p className="text-stone-600 mt-3 leading-7">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/contact"
            className="inline-block bg-amber-700 text-white font-semibold px-7 py-3.5 rounded-lg hover:bg-amber-600 transition"
          >
            Request a Custom Quote
          </Link>
        </div>
      </div>
    </main>
  );
}
