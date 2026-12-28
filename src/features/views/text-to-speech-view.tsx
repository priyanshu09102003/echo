import { TextInputPanel } from "../text-to-speech/view/text-input-panel";


export function TextToSpeechView(){
    return(
        <div className="flex min-h-0 flex-1 overflow-hidden">
            <div className="flex min-h-0 flex-1 flex-col">

                <TextInputPanel />
                {/* <VoicePreviewPlaceholder/> */}

            </div>

            {/* Settings panel */}

        </div>
    )
}