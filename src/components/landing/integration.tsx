import { cn } from "@/lib/utils";
import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Container from "@/components/global/container";
import Icons from "@/components/global/icons";
import Images from "@/components/global/images";
import { Button } from "@/components/ui/button";
import Ripple from "@/components/ui/ripple";
import { CreateRoomDialog } from "@/components/landing/create-room-dialog";

const SOCIAL_PLATFORMS = [
    { icon: Icons.linkedin, position: "left-3", size: "small", iconSize: "small", className: "hidden lg:flex" },
    { icon: Icons.tiktok, position: "left-2", size: "medium", iconSize: "medium" },
    { icon: Icons.insta, position: "left-1", size: "large", iconSize: "large" },
    { icon: Icons.youtube, position: "right-1", size: "large", iconSize: "large" },
    { icon: Icons.x, position: "right-2", size: "medium", iconSize: "medium" },
    { icon: Icons.facebook, position: "right-3", size: "small", iconSize: "small", className: "hidden lg:flex" }
];

const Integration = () => {

    const getPositionClasses = (position: string) => {
        switch (position) {
            case "left-3": return "-translate-x-[285px]";
            case "left-2": return "-translate-x-[210px]";
            case "left-1": return "-translate-x-[125px]";
            case "right-1": return "translate-x-[125px]";
            case "right-2": return "translate-x-[210px]";
            case "right-3": return "translate-x-[285px]";
            default: return "";
        }
    };

    const getSizeClasses = (size: string) => {
        switch (size) {
            case "large": return "size-20";
            case "medium": return "size-16";
            case "small": return "size-12";
            default: return "size-20";
        }
    };

    const getIconSizeClasses = (size: string) => {
        switch (size) {
            case "large": return "size-10";
            case "medium": return "size-7";
            case "small": return "size-5";
            default: return "size-10";
        }
    };

    return (
        <div className="relative flex flex-col items-center justify-center w-full py-24 md:py-28 scale-">
            <Container className="relative">
                <div className="relative flex flex-col lg:hidden items-center justify-center overflow-visible">
                    <div className="absolute top-1/2 -translate-y-1/2 right-1/4 w-3/5 h-14 lg:h-20 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full -rotate-12 blur-[6.5rem] -z-10"></div>

                    <div className="max-w-sm w-full h-auto mx-auto mt-8">
                        <Image
                            src="/images/integration.svg"
                            alt="Integration"
                            width={1000}
                            height={1000}
                            className="w-full h-auto"
                        />
                    </div>

                </div>
            </Container>

            <div className="flex flex-col items-center text-center max-w-3xl mx-auto lg:absolute lg:top-1/4 inset-x-0 mt-12 lg:mt-0">
                <h2 className="text-2xl md:text-4xl lg:text-6xl font-heading font-semibold leading-tight tracking-tight">
                    Paste a link. Watch together.
                </h2>
            </div>
            <div className="flex flex-col items-center text-center max-w-3xl mx-auto lg:absolute lg:bottom-1/4 inset-x-0 z-20 mt-8 lg:mt-0">
                <CreateRoomDialog>
                    <Button size="lg" className="h-12 px-8 rounded-xl shadow-lg shadow-blue-500/10 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/20 active:translate-y-0 active:scale-[0.98] transition-all duration-300 ease-out focus-visible:ring-2 focus-visible:ring-blue-500/40">
                        Create a room
                        <ArrowRightIcon className="size-4" />
                    </Button>
                </CreateRoomDialog>
            </div>

            <Container delay={0.3}>
                <div className="relative hidden lg:flex items-center justify-center overflow-visible">
                    <div className="absolute top-1/2 -translate-y-1/2 right-1/4 w-3/5 h-14 lg:h-20 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full -rotate-12 blur-[6.5rem] -z-10"></div>

                    <div className="relative flex h-dvh w-full flex-col items-center justify-center overflow-visible">
                        <Ripple />
                    </div>

                    <div className="absolute z-20 flex items-center justify-center group">
                        <Images.logo className="size-24 group-hover:scale-110 transition-all duration-500" />
                    </div>

                    {SOCIAL_PLATFORMS.map((platform, index) => (
                        <div
                            key={index}
                            className={cn(
                                "absolute z-20 size-16 p-3 rounded-full flex items-center justify-center bg-white/5 border border-white/10 shadow-xl shadow-blue-950/15 backdrop-blur-lg transition-all duration-300 ease-out hover:scale-110 hover:border-white/20 hover:shadow-blue-500/10",
                                getPositionClasses(platform.position),
                                getSizeClasses(platform.size),
                                platform.className
                            )}
                        >
                            <platform.icon
                                className={cn(
                                    "size-auto text-foreground",
                                    getIconSizeClasses(platform.iconSize)
                                )}
                            />
                        </div>
                    ))}

                </div>
            </Container>
        </div>
    )
};

export default Integration;
