"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Coins } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";


import { TEXT_MAX_LENGTH, COST_PER_UNIT } from "@/features/text-to-speech/data/constants";

export function TextInputPanel(){
    const [text, setText] = useState("")
    const router = useRouter();

    const handleGenerate = () => {
        const trimmed = text.trim();
        if(!trimmed) return;

        router.push(`/text-to-speech?text=${encodeURIComponent(trimmed)}`)
    }

    return(
        <div className="rounded-[22px] bg-linear-185 from-sky-300 via-cyan-200 to-slate-200 p-px shadow-[0_0_0_4px_rgba(255,255,255,0.65),0_24px_48px_-24px_rgba(37,99,235,0.35)] transition-shadow duration-300 focus-within:shadow-[0_0_0_4px_rgba(191,219,254,0.6),0_24px_56px_-22px_rgba(37,99,235,0.45)]">

            <div className="rounded-[21px] bg-slate-50/95 p-1">
                <div className="space-y-4 rounded-[17px] bg-white p-5 shadow-xs">

                    <Textarea
                        placeholder="Start typing or paste your text here..."
                        className="min-h-35 resize-none border-0 bg-transparent p-0 text-base leading-relaxed text-slate-800 shadow-none placeholder:text-slate-400 focus-visible:ring-0"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        maxLength={TEXT_MAX_LENGTH}
                    />

                    {/* Bottom info */}
                    <div className="flex items-center justify-between">
                        <Badge variant="outline" className="gap-1.5 border-dashed">
                            <Coins className="size-3 text-chart-5" />
                            <span className="text-xs">
                                {text.length === 0 ? (
                                "Start typing to estimate"
                                ) : (
                                <>
                                    <span className="tabular-nums">
                                    ${(text.length * COST_PER_UNIT).toFixed(4)}
                                    </span>{" "}
                                    estimated
                                </>
                                )}
                            </span>
                        </Badge>

                        <span className="text-xs text-muted-foreground">
                            {text.length.toLocaleString()} / {TEXT_MAX_LENGTH.toLocaleString()} characters
                        </span>

                    </div>

                </div>


                {/* Action bar */}

                <div className="flex items-center justify-end p-3">
                    <Button
                        size="sm"
                        disabled={!text.trim()}
                        onClick={handleGenerate}
                        className="w-full lg:w-auto"
                    >
                        Generate speech
                    </Button>
                </div>
            </div>
        </div>


    )
}