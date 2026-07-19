'use client'

import React, { useState } from 'react'
import { usePathname } from 'next/navigation'
import { Navbar } from '@/components/landing/navbar'
import { Button } from '@/components/ui/button'
import { Copy, Share2, ArrowLeft, Check } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { ThemeToggler } from '@/components/ui/theme-toggler'
import { toast } from 'sonner'

/**
 * AppNavbar: Shows the marketing navbar for public pages and a
 * room-focused header (with room controls) for /room/[roomId].
 */
function RoomNavbar({ roomId }: { roomId: string }) {
  const router = useRouter()
  const [showCopied, setShowCopied] = useState(false)
  
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(roomId)
      setShowCopied(true)
      toast.success('Room ID copied to clipboard!')
      setTimeout(() => setShowCopied(false), 2000)
    } catch (err) {
      toast.error('Failed to copy room ID')
    }
  }
  
  const handleShare = async () => {
    const url = `${window.location.origin}/room/${roomId}`
    try {
      if (navigator.share) {
        await navigator.share({ 
          title: 'Join my WatchNChill room', 
          text: `Join me to watch videos together! Room ID: ${roomId}`,
          url 
        })
      } else {
        // Fallback to clipboard if Web Share API is not available
        await navigator.clipboard.writeText(url)
        toast.success('Room link copied to clipboard!')
      }
    } catch (err: any) {
      // User cancelled the share dialog or error occurred
      if (err.name !== 'AbortError') {
        // Only show error if it's not a user cancellation
        try {
          // Try clipboard as fallback
          await navigator.clipboard.writeText(url)
          toast.success('Room link copied to clipboard!')
        } catch (clipboardErr) {
          toast.error('Failed to share room link')
        }
      }
    }
  }

  return (
    <header>
      <nav className="fixed z-20 w-full px-2">
        <div className="mx-auto mt-2 max-w-6xl px-6 lg:px-12">
          <div className="backdrop-blur-sm bg-background/80 border border-border/50 rounded-2xl p-4 lg:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="icon" onClick={() => router.back()} aria-label="Go Back">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
                <div>
                  <h1 className="text-xl font-semibold">Room {roomId}</h1>
                  <p className="text-sm text-muted-foreground">Invite friends using the buttons on the right</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <ThemeToggler />
                <Button variant="outline" size="sm" onClick={handleCopy}>
                  {showCopied ? <Check className="mr-2 h-4 w-4 text-green-600 dark:text-green-400" /> : <Copy className="mr-2 h-4 w-4" />}
                  {showCopied ? 'Copied!' : 'Copy ID'}
                </Button>
                <Button variant="outline" size="sm" onClick={handleShare}>
                  <Share2 className="mr-2 h-4 w-4" /> Share
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}

export function AppNavbar() {
  const pathname = usePathname()
  const isRoomRoute = pathname?.startsWith('/room/')

  if (!isRoomRoute) {
    return <Navbar />
  }

  const roomId = pathname?.split('/room/')[1]?.split('/')[0] || ''
  return <RoomNavbar roomId={roomId} />
}

export default AppNavbar


