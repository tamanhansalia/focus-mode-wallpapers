"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [mode, setMode] = useState("");
  const router = useRouter();

  const handleGo = () => {
    if (!mode) return;
    router.push(`/focus-wallpapers/${mode}`);
  };

  return (
    <>
      <main className="min-h-screen flex items-center justify-center bg-zinc-950 text-zinc-100 font-sans">
        <div className="text-center max-w-2xl px-6">
          <h1 className="text-4xl md:text-5xl font-semibold mb-4">
            Wallpapers designed to help you focus.
          </h1>

          <p className="text-zinc-400 mb-10">
            Minimal, dark wallpapers designed to reduce visual noise during
            focused work.
          </p>

          {/* Focus Mode Selector */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Select onValueChange={setMode}>
              <SelectTrigger className="w-56 bg-zinc-950 border-zinc-700 text-zinc-100">
                <SelectValue placeholder="Choose focus mode" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Category</SelectLabel>
                  <SelectItem value="deep-work">Deep Work</SelectItem>
                  <SelectItem value="coding">Coding</SelectItem>
                  <SelectItem value="reading">Reading</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>

            <Button
              className="px-6 py-3 rounded-lg border border-zinc-700 text-zinc-100
           disabled:opacity-40 hover:bg-zinc-900 transition
           focus-visible:outline-none focus-visible:ring-2
           focus-visible:ring-zinc-600 focus-visible:ring-offset-2
           focus-visible:ring-offset-zinc-950"
              onClick={handleGo}
              disabled={!mode}
            >
              Continue
            </Button>
          </div>
        </div>
      </main>

      <section
        aria-labelledby="why-focus"
        className="mt-24 max-w-3xl mx-auto text-center px-6 min-h-72"
      >
        <h2 id="why-focus" className="text-2xl font-semibold mb-4">
          Why Focus Wallpapers?
        </h2>

        <p className="text-zinc-400 mb-4">
          Most wallpapers are designed to attract attention. That’s the problem.
        </p>

        <p className="text-zinc-400 mb-4">
          Focus Mode Wallpapers are created with minimal contrast, dark tones,
          and soft gradients to reduce visual noise on your screen.
        </p>

        <p className="text-zinc-400">
          The goal is simple: your wallpaper should disappear, so your work
          becomes the only thing you notice.
        </p>
      </section>
    </>
  );
}
