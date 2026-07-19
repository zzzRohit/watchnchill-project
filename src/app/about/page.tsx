import Link from 'next/link';
import { ArrowRight, Clapperboard, MessageCircle, MonitorPlay, Server } from 'lucide-react';
import Container from '@/components/global/container';
import { Button } from '@/components/ui/button';

const highlights = [
    {
        title: 'Synchronized rooms',
        description: 'Create a shared room and keep everyone aligned while watching YouTube together.',
        icon: MonitorPlay,
    },
    {
        title: 'Live chat',
        description: 'Talk with friends inside the room without switching apps during the watch session.',
        icon: MessageCircle,
    },
    {
        title: 'Cloud ready',
        description: 'Runs with a custom Node server, Docker deployment, and Redis-backed coordination.',
        icon: Server,
    },
];

export default function AboutPage() {
    return (
        <div className="relative min-h-screen overflow-hidden pt-28 md:pt-32">
            <div className="absolute left-1/2 top-12 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-500/20 blur-[7rem]" />

            <Container>
                <section className="mx-auto flex max-w-4xl flex-col items-center text-center">
                    <div className="mb-6 flex size-12 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-300 shadow-lg shadow-blue-950/20">
                        <Clapperboard className="size-6" />
                    </div>
                    <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
                        WatchNChill makes remote movie nights feel shared.
                    </h1>
                    <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground/90 md:text-lg">
                        WatchNChill is a real-time watch party app built for friends who want to enjoy videos together from different places. Create a room, share the link, sync playback, and keep the conversation going in one focused space.
                    </p>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <Button asChild size="lg" className="rounded-xl">
                            <Link href="/create">
                                Create a room
                                <ArrowRight className="size-4" />
                            </Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="rounded-xl border-white/10 bg-white/5">
                            <Link href="/#features">View features</Link>
                        </Button>
                    </div>
                </section>
            </Container>

            <Container delay={0.15}>
                <section className="mx-auto mt-16 grid max-w-6xl gap-5 md:grid-cols-3">
                    {highlights.map((item) => (
                        <div key={item.title} className="rounded-2xl border border-white/10 bg-card/50 p-6 shadow-lg shadow-blue-950/10 transition-all duration-300 hover:-translate-y-1 hover:border-white/15 hover:bg-card/70">
                            <div className="mb-5 flex size-10 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-500/10 text-blue-300">
                                <item.icon className="size-5" />
                            </div>
                            <h2 className="text-lg font-semibold tracking-tight">{item.title}</h2>
                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground/90">{item.description}</p>
                        </div>
                    ))}
                </section>
            </Container>

            <Container delay={0.25}>
                <section className="mx-auto mt-12 max-w-4xl rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-xl shadow-blue-950/10 md:p-8">
                    <h2 className="text-2xl font-semibold tracking-tight">Why I built it</h2>
                    <p className="mt-4 leading-relaxed text-muted-foreground/90">
                        The project focuses on the real problems behind watch party apps: shared session state, reliable playback coordination, production deployment, and cloud service configuration. It uses Next.js, a custom Node server, Redis, Docker, and Render to move from a local app to a deployed experience.
                    </p>
                </section>
            </Container>
        </div>
    );
}