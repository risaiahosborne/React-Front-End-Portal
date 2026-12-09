import Link from "next/link";
import DesignerWorkspace from "@/components/designer/DesignerWorkspace";

export default function DesignerPage() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <header className="border-b border-stone-200 bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-sm font-semibold tracking-[0.18em]">
            DESIGN FIRM
          </Link>
          <Link
            href="/products"
            className="text-sm font-medium hover:text-stone-600"
          >
            Browse products
          </Link>
        </nav>
      </header>
      <DesignerWorkspace />
    </main>
  );
}
