"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { heroImage, restaurant } from "@/data/menu";

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const fade = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.55 },
      };

  return (
    <section id="home" className="relative isolate overflow-hidden bg-leaf-900 text-white">
      <Image
        src={heroImage}
        alt="Dining room at Jaya Bharath Big B in Mangalore"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-leaf-900 via-leaf-900/88 to-ember-700/55" />

      <div className="relative mx-auto grid min-h-[calc(100vh-5rem)] max-w-6xl items-center gap-10 px-4 py-16 md:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
        <motion.div {...fade}>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-saffron-400">
            Mangalore · Veg & Non-Veg
          </p>
          <h1 className="mt-4 max-w-xl font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Jaya Bharath Big B
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-saffron-100">
            Coastal biryanis, banana-leaf meals, and tawa-fried catch from our
            Mangalore kitchen. Call to order, or come in hungry.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#menu"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-ember-500 px-6 font-semibold text-white transition hover:bg-ember-600"
            >
              View the menu
            </a>
            <a
              href={`tel:${restaurant.phoneTel}`}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              Call {restaurant.phoneDisplay}
            </a>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/15 pt-6 text-sm">
            <div>
              <dt className="text-saffron-200">Kitchen</dt>
              <dd className="mt-1 font-display text-lg text-white">8 menus</dd>
            </div>
            <div>
              <dt className="text-saffron-200">Plates</dt>
              <dd className="mt-1 font-display text-lg text-white">Veg & non-veg</dd>
            </div>
            <div>
              <dt className="text-saffron-200">City</dt>
              <dd className="mt-1 font-display text-lg text-white">Mangalore</dd>
            </div>
          </dl>
        </motion.div>

        <motion.aside
          className="hidden gap-4 lg:grid"
          {...(reduceMotion
            ? {}
            : {
                initial: { opacity: 0, y: 24 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.6, delay: 0.1 },
              })}
          aria-hidden="true"
        >
          <div className="rounded-3xl bg-saffron-400 p-6 text-leaf-900 shadow-card">
            <p className="font-display text-2xl font-semibold">Big B kitchen</p>
            <p className="mt-2 text-sm leading-relaxed">
              Biryani, fish fry, kebabs, and a full veg board — one counter in
              Mangalore.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur">
              <p className="text-xs uppercase tracking-wider text-saffron-200">Ask for</p>
              <p className="mt-2 font-display text-xl">Prawn ghee roast</p>
            </div>
            <div className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur">
              <p className="text-xs uppercase tracking-wider text-saffron-200">Ask for</p>
              <p className="mt-2 font-display text-xl">Leaf meals</p>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
