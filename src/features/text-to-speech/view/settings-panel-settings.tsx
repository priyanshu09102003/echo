"use client";

import { useStore } from "@tanstack/react-form";

import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Slider } from "@/components/ui/slider";
import { useTypedAppFormContext } from "@/hooks/use-app-form";

import { sliders } from "@/features/text-to-speech/data/sliders";
import { ttsFormOptions } from "./text-to-speech-form";

import { Info } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";


export function SettingsPanelSettings() {
  const form = useTypedAppFormContext(ttsFormOptions);
  const isSubmitting = useStore(form.store, (s) => s.isSubmitting);

  const sliderDescriptions: Record<(typeof sliders)[number]["id"], string> = {
    temperature:
        "Controls how much randomness goes into the speech. Lower is steadier and more predictable. Higher is livelier, but too high can sound unstable.",
    topP:
        "Controls how willing the voice is to use less likely sounds. Lower sticks to the safest choices. Higher allows more variation.",
    topK:
        "Limits how many possible sounds the model picks from at each step. Lower is more restrained. Higher allows more variety, though the effect may be subtle.",
    repetitionPenalty:
        "Discourages the model from repeating the same sounds. Raising it can reduce stuttering or loops, but too high can make speech sound unnatural.",
    };

  return (
    <>
      {/* Voice Style Dropdown Section */}
      <div className="border-b border-dashed p-4">
        <p className="text-sm text-muted-foreground">
            Voice selector will be here
        </p>
      </div>

      {/* Voice Adjustments Section */}
      <div className="p-4 flex-1">
        <FieldGroup className="gap-8">
          {sliders.map((slider) => (
            <form.Field key={slider.id} name={slider.id}>
              {(field) => (
                <Field>
                  <div className="flex items-center gap-1.5">
                        <FieldLabel>{slider.label}</FieldLabel>
                        <Popover>
                            <PopoverTrigger
                            type="button"
                            aria-label={`About ${slider.label}`}
                            className="text-muted-foreground hover:text-foreground"
                            >
                            <Info className="size-3.5" />
                            </PopoverTrigger>
                            <PopoverContent side="top" className="w-64 text-xs">
                            {sliderDescriptions[slider.id]}
                            </PopoverContent>
                        </Popover>
                    </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {slider.leftLabel}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {slider.rightLabel}
                    </span>
                  </div>
                  <Slider
                    value={[field.state.value]}
                    onValueChange={(value) => field.handleChange(typeof value === "number" ? value : value[0])}
                    min={slider.min}
                    max={slider.max}
                    step={slider.step}
                    disabled={isSubmitting}
                    className="**:data-[slot=slider-thumb]:size-3 **:data-[slot=slider-thumb]:bg-foreground **:data-[slot=slider-track]:h-1"
                  />
                </Field>
              )}
            </form.Field>
          ))}
        </FieldGroup>
      </div>
    </>
  );
};