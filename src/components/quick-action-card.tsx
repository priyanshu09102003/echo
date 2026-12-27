import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { QuickAction } from "@/features/dashboard/quick-actions";
import { cn } from "@/lib/utils";

type QuickActionCardProps = QuickAction;

export function QuickActionCard({
  title,
  description,
  gradient,
  href,
}: QuickActionCardProps) {
  return (
  <div className="group flex gap-4 rounded-xl border bg-card p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_14px_30px_-18px_rgba(37,99,235,0.4)]">
    {/* Visual */}
    <div
      aria-hidden="true"
      className={cn(
        "relative h-31 w-41 shrink-0 overflow-hidden rounded-xl bg-linear-to-br",
        gradient,
      )}
    >
      {/* Soft light */}
      <div className="absolute -top-8 -left-6 size-28 rounded-full bg-white/40 blur-2xl transition-transform duration-700 group-hover:translate-x-10 group-hover:translate-y-6" />

      {/* Voice orb */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative flex size-14 items-center justify-center gap-[3px] rounded-full bg-white/75 shadow-lg ring-6 ring-white/30 backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
          {[8, 16, 24, 14, 10].map((height, i) => (
            <span
              key={i}
              className="w-[3px] rounded-full bg-slate-800/80 motion-safe:group-hover:animate-[voice-wave_1s_ease-in-out_infinite]"
              style={{ height, animationDelay: `${i * -0.15}s` }}
            />
          ))}
        </div>
      </div>
    </div>

    {/* Content */}
    <div className="flex flex-col justify-between py-1">
      <div className="space-y-1">
        <h3 className="text-sm font-semibold tracking-tight">{title}</h3>
        <p className="text-xs text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
      <Button
        variant="outline"
        size="xs"
        className="w-fit rounded-full px-3"
        nativeButton={false}
        render={<Link href={href} />}
      >
        Try now
        <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
      </Button>
    </div>
  </div>
);
};