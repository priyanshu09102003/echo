import { WavyBackground } from "@/components/ui/wavy-background";

export function HeroPattern(){
    return(
        <div className="pointer-events-none absolute inset-0 hidden overflow-hidden [mask-image:linear-gradient(to_bottom,black_40%,transparent_70%)] md:block">
            <WavyBackground
                colors={["#60A5FA", "#38BDF8", "#22D3EE", "#818CF8", "#93C5FD"]}
                backgroundFill="hsl(0 0% 100%)"
                blur={18}
                speed="fast"
                waveOpacity={0.25}
                waveWidth={130}
                waveYOffset={270}
                containerClassName="h-full"
                className="hidden"
            />
        </div>
    )
}