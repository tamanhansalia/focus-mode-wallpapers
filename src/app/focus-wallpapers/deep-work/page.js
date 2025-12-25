import Image from "next/image";
import Link from "next/link";
import { wallpapers } from "@/data/wallpapers";

export const metadata = {
  title: "Deep Work Focus Wallpapers",
  description:
    "Minimal dark wallpapers designed to reduce distraction and support deep work.",
};

export default function DeepWorkPage() {
  const deepWorkWallpapers = wallpapers.filter(
    (w) => w.category === "deep-work"
  );

  return (
    <main className="min-h-screen bg-black text-zinc-100 px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-semibold mb-2">
          Deep Work Wallpapers
        </h1>
        <p className="text-zinc-400 mb-10 max-w-xl">
          Wallpapers designed to stay invisible, so your attention stays on your
          work.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {deepWorkWallpapers.map((wp) => (
            <Link
              key={wp.id}
              href={`/download/${wp.id}`}
              className="block rounded-lg overflow-hidden border border-zinc-900 hover:opacity-90 transition"
            >
              <Image
                src={wp.src}
                width={1200}
                height={800}
                alt={wp.title}
                className="w-full h-full object-cover"
              />
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
