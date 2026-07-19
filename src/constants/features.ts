import {
    MessageCircleIcon,
    PlayCircleIcon,
    SubtitlesIcon,
    UsersIcon,
    WifiIcon
} from "lucide-react";

export const FEATURES = [
    {
        title: "Perfect sync playback",
        description: "Everyone stays in sync. Play, pause, and seek are mirrored instantly.",
        icon: PlayCircleIcon,
        image: "/images/feature-one.svg",
    },
    {
        title: "Live chat and reactions",
        description: "Chat, emote, and keep the conversation flowing right beside the video.",
        icon: MessageCircleIcon,
        image: "/images/feature-two.svg",
    },
    {
        title: "Subtitle support",
        description: "Upload SRT/VTT files and toggle subtitles for everyone in the room.",
        icon: SubtitlesIcon,
        image: "/images/feature-three.svg",
    },
    {
        title: "Easy invites",
        description: "Share a link to invite friends—no account or installs required.",
        icon: UsersIcon,
        image: "/images/feature-four.svg",
    },
    {
        title: "Works anywhere",
        description: "Optimized for low-latency syncing across devices and networks.",
        icon: WifiIcon,
        image: "/images/feature-five.svg",
    }
]