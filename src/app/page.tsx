import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-stone-50 text-stone-900">
      <header className="border-b border-stone-200 bg-white">
        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-sm font-semibold tracking-[0.18em]">
            DESIGN FIRM
          </Link>
          <Link
            href="/products"
            className="text-sm font-medium hover:text-stone-600"
          >
            Products
          </Link>
          <Link
            href="/designer"
            className="text-sm font-medium hover:text-stone-600"
          >
            Designer workspace
          </Link>
        </nav>
      </header>

      <section className="mx-auto flex w-full max-w-7xl flex-1 items-center px-6 py-24">
        <div className="max-w-2xl">
          <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-stone-500 uppercase">
            Considered design
          </p>
          <h1 className="text-5xl leading-tight font-medium tracking-tight sm:text-7xl">
            Discover pieces made for living.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-stone-600">
            Explore our collection of thoughtfully designed furniture and
            interiors.
          </p>
          <Link
            href="/products"
            className="mt-9 inline-flex items-center gap-3 bg-stone-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-stone-700"
          >
            Browse products <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
