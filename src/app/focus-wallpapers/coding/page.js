import Image from "next/image";
import Link from "next/link";
import { wallpapers } from "@/data/wallpapers";

export const metadata = {
  title: "Coding Focus Wallpapers",
  description:
    "  Wallpapers with low contrast and balanced tones to reduce eye strain while coding.",
};

export default function CodingPage() {
  const codingWallpapers = wallpapers.filter(
    ((w) => w.category === "coding")
  )
  return (
    <main className="min-h-screen bg-black  text-zinc-100 px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-semibold mb-2">Coding Wallpapers</h1>
        <p className="text-zinc-400 mb-10 max-w-xl">
          Wallpapers with low contrast and balanced tones to reduce eye strain
          while coding.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {codingWallpapers.map((wp) => (
            <Link
              key={wp.id}
              href={`/download/${wp.id}`}
              className="block rounded-lg overflow-hidden border border-zinc-900 hover:opacity-90 transition"
            >
              <Image
                width={1200}
                height={800}
                src={wp.src}
                alt="Deep work wallpaper"
                className="w-full h-full object-cover"
              />
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
