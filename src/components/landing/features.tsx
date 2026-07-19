import { FEATURES } from "@/constants";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Container from "@/components/global/container";
import { MagicCard } from "@/components/ui/magic-card";

const Features = () => {
    return (
        <div id="features" className="relative flex scroll-mt-28 flex-col items-center justify-center w-full py-24 md:py-28">
            <Container>
                <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
                    <h2 className="text-2xl md:text-4xl lg:text-5xl font-heading font-semibold leading-tight tracking-tight mt-4">
                        Watch parties <br /> made <span className="font-subheading italic text-foreground/90">effortless</span>
                    </h2>
                    <p className="text-base md:text-lg text-center text-muted-foreground/85 mt-6 leading-relaxed max-w-xl">
                        Create a room, drop a YouTube link, and watch in perfect sync with chat, reactions, and subtitles.
                    </p>
                </div>
            </Container>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-12 lg:mt-16 relative overflow-visible">

                {FEATURES.map((feature, index) => (
                    <Container key={feature.title} delay={0.1 + index * 0.1} className={cn(
                        "relative flex flex-col rounded-2xl lg:rounded-3xl bg-card/50 border border-white/10",
                        "shadow-lg shadow-blue-950/10 transition-all duration-300 ease-out",
                        "hover:border-white/15 hover:shadow-xl hover:shadow-blue-500/5 hover:-translate-y-1",
                        index === 3 && "lg:col-span-2",
                        index === 2 && "md:col-span-2 lg:col-span-1",
                    )}>
                        <MagicCard
                            gradientFrom="#38bdf8"
                            gradientTo="#3b82f6"
                            className="p-5 lg:p-7 lg:rounded-3xl"
                            gradientColor="rgba(59,130,246,0.08)"
                        >
                            <div className="flex items-center space-x-3 mb-5">
                                <div className="flex items-center justify-center size-9 rounded-xl bg-blue-500/10 border border-blue-500/15">
                                    <feature.icon className="size-4 text-blue-400" />
                                </div>
                                <h3 className="text-lg lg:text-xl font-semibold tracking-tight">
                                    {feature.title}
                                </h3>
                            </div>
                            <p className="text-sm text-muted-foreground/90 leading-relaxed">
                                {feature.description}
                            </p>

                            <div className="mt-6 w-full bg-card/30 overflow-hidden rounded-xl border border-white/5">
                                <Image
                                    src={feature.image}
                                    alt={feature.title}
                                    width={500}
                                    height={500}
                                    className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-[1.02]"
                                />
                            </div>
                        </MagicCard>
                    </Container>
                ))}
            </div>
        </div>
    )
};

export default Features
