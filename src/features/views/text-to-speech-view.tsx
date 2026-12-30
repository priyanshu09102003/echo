"use client";

import { useSuspenseQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";
import { SettingsPanel } from "../text-to-speech/view/settings-panel";
import { TextInputPanel } from "../text-to-speech/view/text-input-panel";
import { VoicePreviewPlaceholder } from "../text-to-speech/view/voice-preview-placeholder";

import { TextToSpeechForm, defaultTTSValues, type TTSFormValues } from "../text-to-speech/view/text-to-speech-form";

import { TTSVoicesProvider } from "../text-to-speech/contexts/tts-voices-context";




export function TextToSpeechView({
    initialValues
}:{
    initialValues?: Partial<TTSFormValues>
}){
    const trpc = useTRPC();
    const { 
        data: voices,
    } = useSuspenseQuery(trpc.voices.getAll.queryOptions());

    const { custom: customVoices, system: systemVoices } = voices;

    const allVoices = [...customVoices, ...systemVoices];
    const fallbackVoiceId = allVoices[0]?.id ?? "";

    // Requested voice may no longer exist (deleted); fall back to first available
    const resolvedVoiceId =
        initialValues?.voiceId &&
        allVoices.some((v) => v.id === initialValues.voiceId)
        ? initialValues.voiceId
        : fallbackVoiceId;

    const defaultValues: TTSFormValues = {
        ...defaultTTSValues,
        ...initialValues,
        voiceId: resolvedVoiceId,
    };

    return(
        <TTSVoicesProvider value={{ customVoices, systemVoices, allVoices }}>
            <TextToSpeechForm defaultValues={defaultValues}>
                <div className="flex min-h-0 flex-1 overflow-hidden">
                    <div className="flex min-h-0 flex-1 flex-col">

                        <TextInputPanel />
                        <VoicePreviewPlaceholder/>

                    </div>

                    {/* Settings panel */}
                    <SettingsPanel/>

                </div>
            </TextToSpeechForm>
        </TTSVoicesProvider>
    )
}