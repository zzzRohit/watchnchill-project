import { ArrowRightIcon, Users } from "lucide-react";
import Container from "../global/container";
import Icons from "@/components/global/icons";
import { Button } from "@/components/ui/button";
import { OrbitingCircles } from "../ui/orbiting-circles";
import { CreateRoomDialog } from "@/components/landing/create-room-dialog";
import { JoinRoomDialog } from "@/components/landing/join-room-dialog";
import { cn } from "@/lib/utils";

const heroButtonPrimary =
    "h-12 px-8 rounded-xl shadow-lg shadow-blue-500/10 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/20 active:translate-y-0 active:scale-[0.98] transition-all duration-300 ease-out focus-visible:ring-2 focus-visible:ring-blue-500/40";

const heroButtonOutline =
    "h-12 px-8 rounded-xl border-white/10 bg-white/5 backdrop-blur-sm shadow-sm hover:bg-white/10 hover:-translate-y-0.5 hover:shadow-md hover:shadow-blue-500/10 active:translate-y-0 active:scale-[0.98] transition-all duration-300 ease-out focus-visible:ring-2 focus-visible:ring-blue-500/30";

const Hero = () => {
    return (
        <div className="relative flex flex-col items-center justify-center w-full py-24 md:py-28 lg:py-32">

            <div className="absolute flex lg:hidden size-48 rounded-full bg-blue-500/20 blur-[10rem] top-0 left-1/2 -translate-x-1/2 -z-10" />

            <div className="flex flex-col items-center justify-center gap-y-10 lg:gap-y-12 relative">
                <Container className="hidden lg:flex absolute inset-0 top-0 mb-auto flex-col items-center justify-center w-full min-h-screen -z-10">
                    <OrbitingCircles
                        speed={0.5}
                        radius={300}
                    >
                        <Icons.circle1 className="size-4 text-foreground/70" />
                        <Icons.circle2 className="size-1 text-foreground/80" />
                    </OrbitingCircles>
                    <OrbitingCircles
                        speed={0.25}
                        radius={400}
                    >
                        <Icons.circle2 className="size-1 text-foreground/50" />
                        <Icons.circle1 className="size-4 text-foreground/60" />
                        <Icons.circle2 className="size-1 text-foreground/90" />
                    </OrbitingCircles>
                    <OrbitingCircles
                        speed={0.1}
                        radius={500}
                    >
                        <Icons.circle2 className="size-1 text-foreground/50" />
                        <Icons.circle2 className="size-1 text-foreground/90" />
                        <Icons.circle1 className="size-4 text-foreground/60" />
                        <Icons.circle2 className="size-1 text-foreground/90" />
                    </OrbitingCircles>
                </Container>

                <div className="flex flex-col items-center justify-center text-center gap-y-6 lg:gap-y-7 bg-background/0">
                    <Container className="relative hidden lg:block overflow-hidden">
                        <button className="group relative grid overflow-hidden rounded-full px-3 py-1.5 border border-blue-500/20 bg-white/5 shadow-sm shadow-blue-500/5 transition-all duration-300 ease-out mx-auto hover:border-blue-500/35 hover:bg-white/[0.08] hover:shadow-blue-500/15 hover:scale-[1.02]">
                            <span>
                                <span className="spark mask-gradient absolute inset-0 h-[100%] w-[100%] animate-flip overflow-hidden rounded-full [mask:linear-gradient(white,_transparent_50%)] before:absolute before:aspect-square before:w-[200%] before:rotate-[-90deg] before:animate-rotate before:bg-[conic-gradient(from_0deg,transparent_0_340deg,rgba(147,197,253,0.8)_360deg)] before:content-[''] before:[inset:0_auto_auto_50%] before:[translate:-50%_-15%]" />
                            </span>
                            <span className="backdrop absolute inset-[1px] rounded-full bg-background/80 transition-colors duration-300 group-hover:bg-neutral-900/90" />
                            <span className="z-10 py-0.5 text-sm text-neutral-200 flex items-center tracking-wide">
                                <span className="px-2 py-[0.5px] h-[18px] tracking-wide flex items-center justify-center rounded-full bg-gradient-to-r from-sky-400/90 to-blue-600/90 text-[9px] font-medium mr-2.5 text-white shadow-sm shadow-blue-500/20">
                                    NEW
                                </span>
                                Watch together, from anywhere
                            </span>
                        </button>
                    </Container>
                    <Container delay={0.15}>
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-center max-w-4xl mx-auto tracking-tight leading-[1.08] lg:leading-[1.05]">
                            Host synchronized{" "}
                            <span className="bg-gradient-to-r from-sky-300 via-blue-400 to-blue-500 bg-clip-text text-transparent">
                                watch parties
                            </span>{" "}
                            with friends
                        </h1>
                    </Container>
                    <Container delay={0.2}>
                        <p className="max-w-2xl mx-auto mt-1 text-base lg:text-lg text-center text-muted-foreground/90 leading-relaxed tracking-wide">
                            Share a link, sync playback, chat live, and enjoy YouTube together. No installs.
                        </p>
                    </Container>
                    <Container delay={0.25} className="z-20">
                        <div className="flex flex-col sm:flex-row items-center justify-center mt-4 lg:mt-6 gap-3 sm:gap-x-4">
                            <CreateRoomDialog>
                                <Button size="lg" className={cn("group", heroButtonPrimary)}>
                                    Create a room
                                    <ArrowRightIcon className="size-4 group-hover:translate-x-1 transition-transform duration-300 ease-out" />
                                </Button>
                            </CreateRoomDialog>
                            <JoinRoomDialog>
                                <Button size="lg" variant="outline" className={cn("group", heroButtonOutline)}>
                                    Join a room
                                    <Users className="size-4 transition-transform duration-300 ease-out group-hover:scale-110" />
                                </Button>
                            </JoinRoomDialog>
                        </div>
                    </Container>
                    <Container delay={0.3} className="relative w-full">
                        <div className="group/screenshot relative rounded-2xl lg:rounded-3xl border border-white/10 bg-white/[0.03] p-2 lg:p-2.5 backdrop-blur-sm mt-12 lg:mt-16 max-w-6xl mx-auto shadow-2xl shadow-blue-950/30 transition-[box-shadow,border-color] duration-500 ease-out hover:border-white/15 hover:shadow-blue-500/10 animate-float">
                            <div className="absolute top-1/8 left-1/2 -z-10 bg-gradient-to-r from-sky-500/60 to-blue-600/60 w-1/2 lg:w-3/4 -translate-x-1/2 h-1/4 -translate-y-1/2 inset-0 blur-[4rem] lg:blur-[10rem] animate-image-glow" />
                            <div className="hidden lg:block absolute -top-1/8 left-1/2 -z-20 bg-blue-600/40 w-1/4 -translate-x-1/2 h-1/4 -translate-y-1/2 inset-0 blur-[10rem] animate-image-glow" />

                            <div className="rounded-xl lg:rounded-[22px] border border-white/10 bg-background/50 overflow-hidden ring-1 ring-white/5 shadow-inner">
                                {/* Light mode image */}
                                <img
                                    src="https://ik.imagekit.io/3phdnlhoo3/Screenshot%20from%202026-02-03%2014-32-37.png"
                                    alt="WatchNChill dashboard (light mode)"
                                    className="rounded-xl lg:rounded-[20px] block dark:hidden w-full h-auto transition-transform duration-500 ease-out group-hover/screenshot:scale-[1.005]"
                                />
                                {/* Dark mode image */}
                                <img
                                    src="https://ik.imagekit.io/3phdnlhoo3/Screenshot%20from%202026-02-03%2014-30-48.png"
                                    alt="WatchNChill dashboard (dark mode)"
                                    className="rounded-xl lg:rounded-[20px] hidden dark:block w-full h-auto transition-transform duration-500 ease-out group-hover/screenshot:scale-[1.005]"
                                />
                            </div>

                        </div>
                        <div className="bg-gradient-to-t from-background via-background/80 to-transparent absolute bottom-0 inset-x-0 w-full h-1/2 pointer-events-none" />
                    </Container>

                </div>
            </div>
        </div>
    )
};

export default Hero
