"use client";

import { SettingsPanel } from "../text-to-speech/view/settings-panel";
import { TextInputPanel } from "../text-to-speech/view/text-input-panel";
import { VoicePreviewPlaceholder } from "../text-to-speech/view/voice-preview-placeholder";

import { TextToSpeechForm, defaultTTSValues } from "../text-to-speech/view/text-to-speech-form";




export function TextToSpeechView(){
    return(

        <TextToSpeechForm defaultValues={defaultTTSValues}>
            <div className="flex min-h-0 flex-1 overflow-hidden">
                <div className="flex min-h-0 flex-1 flex-col">

                    <TextInputPanel />
                    <VoicePreviewPlaceholder/>

                </div>

                {/* Settings panel */}
                <SettingsPanel/>

            </div>
        </TextToSpeechForm>
    )
}