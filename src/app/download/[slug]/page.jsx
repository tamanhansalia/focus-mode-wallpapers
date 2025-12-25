import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { wallpapers } from "@/data/wallpapers";

export default async function DownloadPage({ params }) {
  const { slug } = await params;

  const wallpaper = wallpapers.find(w => w.id === slug);
  if (!wallpaper) return notFound();

  console.log

  return (
    <main className="min-h-screen bg-black  text-zinc-100 px-6 py-16">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <Image
          src={wallpaper.src}
          alt={wallpaper.title}
          width={1200}
          height={800}
          className="rounded-lg border border-zinc-800"
        />

        <div>
          <h1 className="text-3xl font-semibold mb-6">{wallpaper.title}</h1>

          <ul className="text-zinc-400 space-y-3 mb-8">
            {wallpaper.why.map((line, i) => (
              <li key={i}>• {line}</li>
            ))}
          </ul>

          <Link
            href={wallpaper.src}
            download
            className="inline-block px-6 py-3 bg-white text-black rounded-lg font-medium hover:bg-zinc-200 transition"
          >
            Download Wallpaper
          </Link>
        </div>
      </div>
    </main>
  );
}
