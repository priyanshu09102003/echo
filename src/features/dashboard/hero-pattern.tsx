import { WavyBackground } from "@/components/ui/wavy-background";

export function HeroPattern(){
    return(
        <div className="pointer-events-none absolute inset-0 hidden overflow-hidden [mask-image:linear-gradient(to_bottom,black_40%,transparent_70%)] md:block">
            <WavyBackground
                colors={["#A5F3FC", "#5EEAD4", "#7DD3FC", "#818CF8", "#A78BFA"]}
                backgroundFill="hsl(0 0% 100%)"
                blur={10}
                speed="fast"
                waveOpacity={0.2}
                waveWidth={130}
                waveYOffset={270}
                containerClassName="h-full"
                className="hidden"
            />
        </div>
    )
}