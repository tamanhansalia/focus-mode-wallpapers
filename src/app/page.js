import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-zinc-950  text-zinc-100">
      <div className="text-center max-w-2xl px-6">
        <h1 className="text-4xl md:text-5xl font-semibold mb-4">
          Wallpapers designed to help you focus.
        </h1>
        <p className="text-zinc-400 mb-8">
          Minimal, dark wallpapers created to reduce visual distraction during deep work.
        </p>
        <Link
          href="/focus-wallpapers/deep-work"
          className="inline-block px-6 py-3 border border-zinc-700 rounded-lg hover:bg-zinc-900 transition"
        >
          Choose your focus mode
        </Link>
      </div>
    </main>
  );
}
