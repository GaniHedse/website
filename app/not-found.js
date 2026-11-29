import Link from "next/link";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main id="main" className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="font-display text-6xl font-semibold text-ember-600">404</p>
      <h1 className="mt-3 font-display text-2xl font-semibold text-leaf-900">
        This page is not on the menu
      </h1>
      <p className="mt-3 text-stone-600">
        The link may be old. The kitchen is still open on the home page.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-11 items-center rounded-full bg-ember-600 px-5 font-semibold text-white"
      >
        Back to home
      </Link>
    </main>
  );
}
