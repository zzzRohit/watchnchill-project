"use client";

import Container from "@/components/global/container";
import { Button } from "@/components/ui/button";
import Particles from "../ui/particles";
import { CreateRoomDialog } from "@/components/landing/create-room-dialog";
import { JoinRoomDialog } from "@/components/landing/join-room-dialog";
import { cn } from "@/lib/utils";

const ctaButtonPrimary =
    "h-12 px-8 rounded-xl shadow-lg shadow-blue-500/10 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/20 active:translate-y-0 active:scale-[0.98] transition-all duration-300 ease-out focus-visible:ring-2 focus-visible:ring-blue-500/40";

const ctaButtonOutline =
    "h-12 px-8 rounded-xl border-white/10 bg-white/5 backdrop-blur-sm shadow-sm hover:bg-white/10 hover:-translate-y-0.5 hover:shadow-md hover:shadow-blue-500/10 active:translate-y-0 active:scale-[0.98] transition-all duration-300 ease-out focus-visible:ring-2 focus-visible:ring-blue-500/30";

const CTA = () => {
    return (
        <div className="relative flex flex-col items-center justify-center w-full py-24 md:py-28">
            <Container className="py-4 max-w-6xl mx-auto">
                <div className="relative flex flex-col items-center justify-center py-14 lg:py-20 px-6 lg:px-12 rounded-2xl lg:rounded-3xl bg-white/[0.03] text-center border border-white/10 overflow-hidden shadow-xl shadow-blue-950/20 transition-all duration-300 ease-out hover:border-white/15">
                    <Particles
                        refresh
                        ease={80}
                        quantity={50}
                        color="#93c5fd"
                        className="hidden lg:block absolute inset-0 z-0 opacity-40"
                    />
                    <Particles
                        refresh
                        ease={80}
                        quantity={25}
                        color="#93c5fd"
                        className="block lg:hidden absolute inset-0 z-0 opacity-30"
                    />

                    <div
                        className="absolute -bottom-1/4 left-1/2 -translate-x-1/2 w-2/3 h-1/2 rounded-full blur-[5rem] lg:blur-[8rem] -z-10 animate-glow-pulse"
                        style={{
                            background: 'radial-gradient(ellipse at center, rgba(59, 130, 246, 0.2) 0%, rgba(37, 99, 235, 0.08) 50%, transparent 70%)',
                        }}
                    />
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading font-semibold leading-tight tracking-tight">
                        Ready to host a <br /> <span className="font-subheading italic text-foreground/90">watch party</span>?
                    </h2>
                    <p className="text-sm md:text-lg text-center text-muted-foreground/85 max-w-2xl mx-auto mt-5 leading-relaxed">
                        Start a room in seconds. Share a YouTube link, invite friends, and watch together with synced playback and chat.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mt-10">
                        <CreateRoomDialog>
                            <Button size="lg" className={cn(ctaButtonPrimary)}>
                                Create a room
                            </Button>
                        </CreateRoomDialog>
                        <JoinRoomDialog>
                            <Button size="lg" variant="outline" className={cn(ctaButtonOutline)}>
                                Join a room
                            </Button>
                        </JoinRoomDialog>
                    </div>
                </div>
            </Container>
        </div>
    )
};

export default CTA
