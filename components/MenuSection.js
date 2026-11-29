"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import DietMark from "@/components/DietMark";
import { categoryNotes } from "@/data/menu";
import { formatPrice } from "@/lib/site";

const filters = [
  { id: "all", label: "All" },
  { id: "veg", label: "Veg" },
  { id: "nonveg", label: "Non-Veg" },
];

export default function MenuSection({ items, categories }) {
  const [query, setQuery] = useState("");
  const [diet, setDiet] = useState("all");
  const reduceMotion = useReducedMotion();

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesDiet = diet === "all" || item.type === diet;
      const matchesQuery =
        !needle ||
        item.name.toLowerCase().includes(needle) ||
        item.description.toLowerCase().includes(needle) ||
        item.category.toLowerCase().includes(needle);
      return matchesDiet && matchesQuery;
    });
  }, [items, query, diet]);

  const groups = categories
    .map((category) => ({
      category,
      items: filtered.filter((item) => item.category === category),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <section id="menu" className="border-t border-orange-100 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ember-600">
            Full menu
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-leaf-900 sm:text-4xl">
            Biryani to kebabs, veg and non-veg
          </h2>
          <p className="mt-3 text-stone-600">
            Search a dish or switch the board between vegetarian and non-vegetarian.
            Prices are in rupees.
          </p>
        </div>

        <div className="sticky top-16 z-30 -mx-4 mt-8 border-y border-orange-100 bg-white/95 px-4 py-4 backdrop-blur md:top-20 md:mx-0 md:rounded-2xl md:border md:px-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <label className="relative block flex-1">
              <span className="sr-only">Search the menu</span>
              <svg
                viewBox="0 0 24 24"
                className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search biryani, fish, paneer..."
                className="h-12 w-full rounded-full border border-orange-200 bg-saffron-50 pl-10 pr-4 text-stone-800 outline-none ring-ember-500 placeholder:text-stone-400 focus:ring-2"
              />
            </label>
            <div className="flex gap-2" role="group" aria-label="Filter by diet">
              {filters.map((filter) => {
                const active = diet === filter.id;
                const activeClass =
                  filter.id === "veg"
                    ? "bg-leaf-700 text-white"
                    : filter.id === "nonveg"
                      ? "bg-red-700 text-white"
                      : "bg-ember-600 text-white";
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDiet(filter.id)}
                    className={`min-h-11 flex-1 rounded-full px-4 text-sm font-semibold transition lg:flex-none ${
                      active
                        ? activeClass
                        : "bg-saffron-50 text-stone-700 ring-1 ring-orange-200 hover:bg-orange-50"
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
          <p className="mt-3 text-sm text-stone-500" aria-live="polite">
            Showing {filtered.length} {filtered.length === 1 ? "dish" : "dishes"}
          </p>
        </div>

        {groups.length === 0 ? (
          <p className="mt-12 rounded-2xl bg-saffron-50 px-6 py-10 text-center text-stone-600">
            No dishes match that search. Try another name, or switch back to All.
          </p>
        ) : (
          <div className="mt-12 space-y-14">
            {groups.map((group) => (
              <div key={group.category}>
                <div className="mb-5">
                  <h3 className="font-display text-2xl font-semibold text-leaf-900">
                    {group.category}
                  </h3>
                  <p className="mt-1 text-sm text-stone-500">
                    {categoryNotes[group.category]}
                  </p>
                </div>
                <div className="grid gap-4 lg:grid-cols-2">
                  {group.items.map((item) => (
                    <motion.article
                      key={item.id}
                      className="flex flex-col overflow-hidden rounded-2xl bg-saffron-50 ring-1 ring-orange-100 sm:flex-row"
                      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-20px" }}
                      transition={{ duration: 0.35 }}
                    >
                      <div className="relative h-44 shrink-0 sm:h-auto sm:w-36">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="(max-width: 640px) 100vw, 144px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-4">
                        <div className="flex items-start justify-between gap-3">
                          <h4 className="font-display text-lg font-semibold text-stone-900">
                            {item.name}
                          </h4>
                          <DietMark type={item.type} withLabel />
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-stone-600">
                          {item.description}
                        </p>
                        <p className="mt-3 font-display text-lg font-semibold text-ember-600">
                          {formatPrice(item.price)}
                        </p>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
