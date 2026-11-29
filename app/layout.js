import { Inter, Poppins } from "next/font/google";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import { restaurant } from "@/data/menu";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = getSiteUrl();
const title = "Jaya Bharath Big B Veg & Non-Veg Restaurant | Mangalore";
const description =
  "Jaya Bharath Big B is a Mangalore restaurant serving vegetarian and non-vegetarian biryanis, banana-leaf meals, coastal fish, kebabs, noodles, and gravies. Call 07947416072.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Jaya Bharath Big B",
  },
  description,
  applicationName: restaurant.shortName,
  keywords: [
    "Jaya Bharath Big B",
    "Mangalore restaurant",
    "veg restaurant Mangalore",
    "non veg restaurant Mangalore",
    "biryani Mangalore",
    "Mangalorean fish fry",
    "prawn ghee roast",
    "banana leaf meals",
  ],
  authors: [{ name: restaurant.shortName }],
  creator: restaurant.shortName,
  category: "restaurant",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: restaurant.name,
    title,
    description,
    images: [
      {
        url: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 800,
        alt: "Chicken biryani at Jaya Bharath Big B",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  other: {
    "geo.region": "IN-KA",
    "geo.placename": "Mangalore",
  },
};

export const viewport = {
  themeColor: "#C2410C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${poppins.variable} ${inter.variable}`}>
      <body className="font-sans">
        <JsonLd />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-stone-900"
        >
          Skip to content
        </a>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
