"use client";
import { AudioLines, AudioWaveform, Clock } from "lucide-react";
export function SettingsPanelHistory(){
    return(
        <div className="flex h-full flex-col items-center justify-center gap-2 p-8">
            <div className="relative flex w-25 items-center justify-center">
                <div className="absolute left-0 -rotate-30 rounded-full bg-white/80 p-3 shadow-md ring-1 ring-teal-100 backdrop-blur">
                    <AudioLines className="size-4 text-teal-500" />
                </div>

                <div className="relative z-10 rounded-full bg-linear-to-br from-sky-400 via-blue-500 to-indigo-500 p-3 shadow-[0_10px_28px_-8px_rgba(59,130,246,0.7)] ring-4 ring-white">
                    <AudioWaveform className="size-4 text-white" />
                </div>

                <div className="absolute right-0 rotate-30 rounded-full bg-white/80 p-3 shadow-md ring-1 ring-violet-100 backdrop-blur">
                    <Clock className="size-4 text-violet-500" />
                </div>
            </div>

            <p className="font-semibold tracking-tight text-foreground">
                No generations yet
            </p>
            <p className="max-w-48 text-center text-xs text-muted-foreground">
                Generate some audio and it will appear here
            </p>
        </div>
    )
}
