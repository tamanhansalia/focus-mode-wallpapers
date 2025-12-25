import { wallpapers } from "@/data/wallpapers";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Reading Focus Wallpapers",
  description:
    "  Calm wallpapers designed to keep text and content as the primary focus.",
};

export default function ReadingPage() {
  const readingWallpaper = wallpapers.filter((w) => w.category === "reading")
  return (
    <main className="min-h-screen bg-black  text-zinc-100 px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-semibold mb-2">Reading Wallpapers</h1>
        <p className="text-zinc-400 mb-10 max-w-xl">
          Calm wallpapers designed to keep text and content as the primary
          focus.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {readingWallpaper.map((wp) => (
            <Link
              key={wp.id}
              href={`/download/${wp.id}`}
              className="block rounded-lg overflow-hidden border border-zinc-900 hover:opacity-90 transition"
            >
              <Image
                src={wp.src}
                width={1200}
                height={800}
                alt="Deep work wallpaper"
                className="rounded-lg border border-zinc-900 object-cover"
              />
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
