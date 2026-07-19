import { Video } from "lucide-react"

export const Logo = () => {
    return (
        <span className="inline-flex items-center justify-center size-9 rounded-xl bg-white/5 border border-white/10 shadow-sm shadow-blue-500/10 transition-all duration-300 group-hover:bg-white/[0.08] group-hover:border-blue-500/25 group-hover:shadow-blue-500/20">
            <Video className="h-4 w-4 text-blue-400" aria-label="WatchNChill logo" />
        </span>
    )
}
