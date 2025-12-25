import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const wallpapers = {
  "deep-work-01": {
    title: "Deep Work Wallpaper",
    src: "/wallpapers/deep-work/wall1.jpg",
    description: [
      "Dark tones reduce visual stimulation and eye fatigue.",
      "Soft gradients avoid sharp contrast that pulls attention.",
      "Designed to stay unnoticed while you focus on meaningful work.",
    ],
  },
  "coding-01": {
    title: "Coding Focus Wallpaper",
    src: "/wallpapers/coding/code1.png",
    description: [
      "Balanced dark tones reduce eye fatigue during long coding sessions.",
      "Low visual noise helps maintain concentration on code.",
      "Designed to support extended screen time without distraction.",
    ],
  },
  "reading-01": {
    title: "Reading Focus Wallpaper",
    src: "/wallpapers/reading/reading1.png",
    description: [
      "Soft gradients prevent harsh contrast while reading.",
      "Dark backgrounds keep attention on text-heavy content.",
      "Created to stay unnoticed during focused reading.",
    ],
  },
};

export default async function DownloadPage({ params }) {
  const { slug } = await params;

  const wallpaper = wallpapers[slug];
  if (!wallpaper) return notFound();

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
            {wallpaper.description.map((line, i) => (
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
