import { DownloadIcon, FilterIcon, TrendingUpIcon } from "lucide-react";
import Container from "@/components/global/container";
import { Button } from "@/components/ui/button";
import { MagicCard } from "@/components/ui/magic-card";

const   Analysis = () => {
    return (
        <div className="relative flex flex-col items-center justify-center w-full py-20">
            <Container>
                <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-2xl md:text-4xl lg:text-5xl font-heading font-medium !leading-snug">
                        Room activity <br /><span className="font-subheading italic">at a glance</span>
                    </h2>
                    <p className="text-base md:text-lg text-accent-foreground/80 mt-4">
                        See who&apos;s watching, track playback sync, and spot network hiccups so everyone enjoys a smooth session.
                    </p>
                </div>
            </Container>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative w-full">

                <Container delay={0.2}>
                    <div className="rounded-2xl bg-background/40 relative border border-border/50">
                        <MagicCard
                            gradientFrom="#38bdf8"
                            gradientTo="#3b82f6"
                            gradientColor="rgba(59,130,246,0.1)"
                            className="p-4 lg:p-8 w-full overflow-hidden"
                        >
                            <div className="absolute bottom-0 right-0 bg-blue-500 w-1/4 h-1/4 blur-[8rem] z-20"></div>
                            <div className="space-y-4">
                                <h3 className="text-xl font-semibold">
                                    Playback health
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                    Monitor latency, drift, and buffer to keep everyone in sync.
                                </p>

                                <div className="space-y-4">
                                    <div className="flex justify-between items-baseline">
                                        <div>
                                            <div className="text-3xl font-semibold">
                                                $12,834
                                            </div>
                                            <div className="text-sm text-green-500 flex items-center gap-1 mt-2">
                                                <TrendingUpIcon className="w-4 h-4" />
                                                +25% from last month
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button size="icon" variant="ghost">
                                                <FilterIcon className="w-5 h-5" />
                                            </Button>
                                            <Button size="icon" variant="ghost">
                                                <DownloadIcon className="w-5 h-5" />
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="grid grid-cols-4 text-sm text-muted-foreground py-2">
                                            <div>User</div>
                                            <div>Status</div>
                                            <div>Latency</div>
                                            <div>Drift</div>
                                        </div>
                                        {[
                                            { user: "Alex", status: "Watching", latency: "42ms", drift: "+0.03s" },
                                            { user: "Sam", status: "Buffering", latency: "68ms", drift: "+0.12s" },
                                            { user: "Jamie", status: "Watching", latency: "39ms", drift: "-0.01s" },
                                        ].map((row) => (
                                            <div key={row.user} className="grid grid-cols-4 text-sm py-2 border-t border-border/50">
                                                <div>{row.user}</div>
                                                <div>{row.status}</div>
                                                <div>{row.latency}</div>
                                                <div className="font-semibold">{row.drift}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </MagicCard>
                    </div>
                </Container>

                <Container delay={0.2}>
                    <div className="rounded-2xl bg-background/40 relative border border-border/50">
                        <MagicCard
                            gradientFrom="#38bdf8"
                            gradientTo="#3b82f6"
                            gradientColor="rgba(59,130,246,0.1)"
                            className="p-4 lg:p-8 w-full overflow-hidden"
                        >
                            <div className="absolute bottom-0 right-0 bg-sky-500 w-1/4 h-1/4 blur-[8rem] z-20"></div>
                            <div className="space-y-4">
                                <h3 className="text-xl font-semibold">
                                    Engagement
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                    Track chat messages, reactions, and joins at a glance.
                                </p>

                                <div className="space-y-4">
                                    <div className="flex justify-between items-baseline">
                                        <div>
                                            <div className="text-3xl font-semibold">84,392</div>
                                            <div className="text-sm text-green-500 flex items-center gap-1 mt-2">
                                                <TrendingUpIcon className="w-4 h-4" />
                                                +12% engagement rate
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button size="icon" variant="ghost">
                                                <FilterIcon className="w-5 h-5" />
                                            </Button>
                                            <Button size="icon" variant="ghost">
                                                <DownloadIcon className="w-5 h-5" />
                                            </Button>
                                        </div>
                                    </div>

                                    {/* Audience Table */}
                                    <div className="space-y-2">
                                        <div className="grid grid-cols-4 text-sm text-muted-foreground py-2">
                                            <div>Metric</div>
                                            <div>Count</div>
                                            <div>Last 10 min</div>
                                            <div>Trend</div>
                                        </div>
                                        {[
                                            { metric: "Messages", count: "284", last: "96", trend: "+18%" },
                                            { metric: "Reactions", count: "742", last: "211", trend: "+12%" },
                                            { metric: "Joins", count: "38", last: "12", trend: "+5%" },
                                        ].map((m) => (
                                            <div key={m.metric} className="grid grid-cols-4 text-sm py-2 border-t border-border/50">
                                                <div>{m.metric}</div>
                                                <div>{m.count}</div>
                                                <div>{m.last}</div>
                                                <div className="font-semibold">{m.trend}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </MagicCard>
                    </div>
                </Container>
            </div>
        </div>
    )
};

export default Analysis;
