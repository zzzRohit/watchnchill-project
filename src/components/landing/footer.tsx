import Container from "../global/container";
import Icons from "../global/icons";
import { CreateRoomDialog } from "@/components/landing/create-room-dialog";
import { JoinRoomDialog } from "@/components/landing/join-room-dialog";

const Footer = () => {
    return (
        <footer className="relative flex flex-col items-center justify-center border-t border-white/10 pt-12 pb-8 px-6 lg:px-8 w-full max-w-6xl mx-auto mt-20 lg:mt-24">
            <Container>
                <div className="w-full flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-2.5">
                            <Icons.icon className="w-auto h-5" />
                            <span className="text-base md:text-lg font-semibold tracking-tight text-foreground">
                                WatchNChill
                            </span>
                        </div>
                        <p className="text-muted-foreground/85 text-sm leading-relaxed max-w-sm">
                            Watch YouTube in sync with friends, with chat and host controls.
                        </p>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground/80">
                            <span>Built by Rohit</span>
                            <a
                                href="mailto:the.rohit.tegginamath@gmail.com"
                                className="link hover:text-foreground transition-colors duration-300 ease-out"
                            >
                                the.rohit.tegginamath@gmail.com
                            </a>
                        </div>
                    </div>
                    <nav className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground/80">
                        <CreateRoomDialog>
                            <button className="link hover:text-foreground transition-colors duration-300 ease-out">
                                Create a room
                            </button>
                        </CreateRoomDialog>
                        <JoinRoomDialog>
                            <button className="link hover:text-foreground transition-colors duration-300 ease-out">
                                Join a room
                            </button>
                        </JoinRoomDialog>
                        <a
                            href="https://www.linkedin.com/in/rohitxcodes/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Rohit on LinkedIn"
                            className="rounded-lg p-1.5 transition-all duration-300 ease-out hover:bg-white/5 hover:text-foreground"
                        >
                            <Icons.linkedin className="size-4" />
                        </a>
                        <a
                            href="https://x.com/rohitxdev"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Rohit on X"
                            className="rounded-lg p-1.5 transition-all duration-300 ease-out hover:bg-white/5 hover:text-foreground"
                        >
                            <Icons.x className="size-4" />
                        </a>
                    </nav>
                </div>
            </Container>
            <Container className="w-full mt-8">
                <div className="flex justify-center">
                    <p className="text-xs text-muted-foreground/60">
                        &copy; {new Date().getFullYear()} WatchNChill. All rights reserved.
                    </p>
                </div>
            </Container>
        </footer>
    )
};

export default Footer
