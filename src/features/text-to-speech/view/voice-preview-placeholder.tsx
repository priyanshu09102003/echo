import Link from "next/link";
import { AudioLines, BookOpen, Sparkles, Volume2 } from "lucide-react";

import { Button } from "@/components/ui/button";

export function VoicePreviewPlaceholder() {
  return (
  <div className="relative hidden flex-1 lg:flex h-full flex-col items-center justify-center gap-6 overflow-hidden border-t bg-linear-to-b from-white to-sky-50/60">
    {/* Ambient glow */}
    <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-md -translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-r from-teal-200/40 via-sky-200/50 to-violet-200/40 blur-3xl" />

    <div className="relative flex flex-col items-center gap-3">
      <div className="relative flex w-32 items-center justify-center">

        <div className="absolute left-0 -rotate-30 rounded-full border border-teal-100 bg-white/80 p-4 shadow-md backdrop-blur">
          <Volume2 className="size-5 text-teal-500" />
        </div>

        <div className="relative z-10">
          <span aria-hidden="true" className="absolute inset-0 rounded-full bg-sky-400/30 motion-safe:animate-ping [animation-duration:2.8s]" />
          <div className="relative rounded-full bg-linear-to-br from-sky-400 via-blue-500 to-indigo-500 p-4 shadow-[0_10px_28px_-8px_rgba(59,130,246,0.7)] ring-4 ring-white">
            <Sparkles className="size-5 text-white" />
          </div>
        </div>

        <div className="absolute right-0 -rotate-30 rounded-full border border-violet-100 bg-white/80 p-4 shadow-md backdrop-blur">
          <AudioLines className="size-5 text-violet-500" />
        </div>

      </div>

      {/* Idle waveform */}
      <div aria-hidden="true" className="mt-1 flex h-6 items-center gap-[3px]">
        {[6, 10, 16, 12, 22, 14, 24, 14, 22, 12, 16, 10, 6].map((height, i) => (
          <span
            key={i}
            className="w-[3px] rounded-full bg-linear-to-t from-teal-300 via-sky-400 to-violet-400 motion-safe:animate-[voice-wave_1.6s_ease-in-out_infinite]"
            style={{ height, animationDelay: `${i * -0.12}s` }}
          />
        ))}
      </div>

      <p className="text-lg font-semibold tracking-tight text-foreground">
        Preview will appear here
      </p>
      <p className="max-w-64 text-center text-sm leading-relaxed text-muted-foreground">
        Once you generate, your audio result will appear here. Sit back and relax.
      </p>
    </div>

    <Button
      variant="outline"
      size="sm"
      className="relative rounded-full bg-white/70 px-4 shadow-xs backdrop-blur-md transition-all hover:bg-white hover:shadow-sm"
      nativeButton={false}
      render={<Link href="mailto:paulpriyanshu704@gmail.com" />}
    >
      <BookOpen />
      Don&apos;t know how?
    </Button>
  </div>
);
};