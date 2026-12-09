import Link from "next/link";

export default function DesignerLogin() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-stone-50 px-6 text-stone-900">
      <section className="max-w-lg border border-stone-200 bg-white p-8 sm:p-10">
        <p className="text-xs font-semibold tracking-[0.2em] text-stone-500 uppercase">
          Designer workspace
        </p>
        <h1 className="mt-3 text-3xl font-semibold">Local demo mode</h1>
        <p className="mt-4 leading-7 text-stone-600">
          Sign-in is not configured. You can try project boards in this browser;
          they are not tied to an account and will not sync between devices.
        </p>
        <Link
          href="/designer"
          className="mt-7 inline-flex bg-stone-900 px-5 py-3 text-sm font-medium text-white hover:bg-stone-700"
        >
          Open designer workspace
        </Link>
      </section>
    </main>
  );
}
