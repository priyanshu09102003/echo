import { TextToSpeechView } from "@/features/views/text-to-speech-view";
import type {Metadata} from "next";

export const metadata: Metadata = {title: "Echo | Text to Speech"}

export default function TextToSpeechPage(){
    return(
        <TextToSpeechView />
    )
}
