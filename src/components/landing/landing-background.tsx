"use client";

import Particles from "@/components/ui/particles";

const LandingBackground = () => {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
            {/* Base gradient */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(59,130,246,0.18),transparent_70%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(37,99,235,0.12),transparent_60%)]" />
            <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />

            {/* Blurred blobs */}
            <div className="absolute top-[10%] left-[15%] size-[28rem] rounded-full bg-blue-600/10 blur-[120px]" />
            <div className="absolute top-[20%] right-[10%] size-[24rem] rounded-full bg-sky-500/8 blur-[100px]" />
            <div className="absolute bottom-[20%] left-[40%] size-[20rem] rounded-full bg-blue-700/8 blur-[90px]" />

            {/* Grid pattern */}
            <div
                className="absolute inset-0 opacity-[0.025] dark:opacity-[0.04]"
                style={{
                    backgroundImage:
                        "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)",
                    backgroundSize: "72px 72px",
                    maskImage:
                        "radial-gradient(ellipse 80% 60% at 50% 30%, black 20%, transparent 80%)",
                    WebkitMaskImage:
                        "radial-gradient(ellipse 80% 60% at 50% 30%, black 20%, transparent 80%)",
                }}
            />

            {/* Vignette */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.4)_100%)] dark:bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.55)_100%)]" />

            {/* Subtle particles */}
            <Particles
                quantity={40}
                ease={90}
                staticity={60}
                size={0.3}
                color="#93c5fd"
                className="absolute inset-0 opacity-40"
            />
        </div>
    );
};

export default LandingBackground;
