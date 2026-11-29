import { categories, menuItems, restaurant } from "@/data/menu";
import { getSiteUrl } from "@/lib/site";

export default function JsonLd() {
  const siteUrl = getSiteUrl();

  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: restaurant.name,
    servesCuisine: restaurant.cuisine,
    url: siteUrl,
    telephone: restaurant.phoneTel,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      addressLocality: restaurant.city,
      addressRegion: restaurant.region,
      addressCountry: "IN",
    },
    hasMenu: {
      "@type": "Menu",
      name: `${restaurant.shortName} Menu`,
      hasMenuSection: categories.map((category) => ({
        "@type": "MenuSection",
        name: category,
        hasMenuItem: menuItems
          .filter((item) => item.category === category)
          .map((item) => {
            const menuItem = {
              "@type": "MenuItem",
              name: item.name,
              description: item.description,
              image: item.image,
              offers: {
                "@type": "Offer",
                price: item.price,
                priceCurrency: "INR",
              },
            };

            if (item.type === "veg") {
              menuItem.suitableForDiet = "https://schema.org/VegetarianDiet";
            }

            return menuItem;
          }),
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
