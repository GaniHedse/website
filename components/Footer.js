import { restaurant } from "@/data/menu";

const links = [
  { href: "#home", label: "Home" },
  { href: "#famous", label: "Famous items" },
  { href: "#menu", label: "Menu" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-leaf-900 text-saffron-50">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3 md:px-6">
        <div>
          <p className="font-display text-2xl font-semibold">{restaurant.shortName}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-saffron-100">
            Veg and non-veg restaurant in {restaurant.city}. Biryanis, meals,
            coastal fish, noodles, kebabs, and gravies.
          </p>
        </div>
        <div>
          <h2 className="font-display text-lg font-semibold">Visit & call</h2>
          <address className="mt-3 text-sm not-italic leading-relaxed text-saffron-100">
            {restaurant.city}, {restaurant.region}, {restaurant.country}
          </address>
          <a
            href={`tel:${restaurant.phoneTel}`}
            className="mt-3 inline-flex min-h-11 items-center font-semibold text-saffron-400 hover:text-white"
          >
            {restaurant.phoneDisplay}
          </a>
          <p className="mt-2 text-sm text-saffron-100">
            Call to order, ask for parcel, or check today&apos;s hours.
          </p>
        </div>
        <div>
          <h2 className="font-display text-lg font-semibold">On this page</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-saffron-100 hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-saffron-200 md:px-6">
          © {year} {restaurant.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
