import FamousItems from "@/components/FamousItems";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import { categories, getFamousItems, menuItems } from "@/data/menu";

export default function HomePage() {
  const famous = getFamousItems();

  return (
    <main id="main">
      <Hero />
      <FamousItems items={famous} />
      <MenuSection items={menuItems} categories={categories} />
    </main>
  );
}
