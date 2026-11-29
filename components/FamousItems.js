"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import DietMark from "@/components/DietMark";
import { formatPrice } from "@/lib/site";

export default function FamousItems({ items }) {
  const reduceMotion = useReducedMotion();

  return (
    <section id="famous" className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ember-600">
          House favourites
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-leaf-900 sm:text-4xl">
          Six plates Mangalore asks for by name
        </h2>
        <p className="mt-3 text-stone-600">
          Dum biryani, leaf meals, tawa fish, and the gravies that come back to
          the table.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <motion.article
            key={item.id}
            className="overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-orange-100"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: reduceMotion ? 0 : index * 0.05 }}
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="flex items-start justify-between gap-3 p-5">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-lg font-semibold text-stone-900">
                    {item.name}
                  </h3>
                  <DietMark type={item.type} />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {item.description}
                </p>
              </div>
              <p className="shrink-0 font-display text-lg font-semibold text-ember-600">
                {formatPrice(item.price)}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
