'use client';

import { Button } from '@/components/ui/button';
import { AlertCircle, Video, Loader2 } from 'lucide-react';

interface ErrorDisplayProps {
  error: string;
  onRetry: () => void;
}

export function ErrorDisplay({ error, onRetry }: ErrorDisplayProps) {
  return (
    <div className="mx-auto mt-16 max-w-md">
      <div className="backdrop-blur-sm bg-background/80 border border-destructive/20 rounded-2xl p-8">
        <div className="flex flex-col items-center space-y-6 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10 border border-destructive/20">
            <AlertCircle className="h-8 w-8 text-destructive" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-semibold">Connection Error</h2>
            <p className="text-muted-foreground">{error}</p>
          </div>
          <Button 
            onClick={onRetry}
            className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 border-0 shadow-lg"
          >
            Try Again
          </Button>
        </div>
      </div>
    </div>
  );
}

interface LoadingDisplayProps {
  roomId: string;
}

export function LoadingDisplay({ roomId }: LoadingDisplayProps) {
  return (
    <div className="mx-auto mt-16 max-w-md">
      <div className="backdrop-blur-sm bg-background/80 border border-border/50 rounded-2xl p-8">
        <div className="flex flex-col items-center space-y-6 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-blue-500/20 to-sky-500/20 border border-blue-500/30">
            <Loader2 className="h-8 w-8 animate-spin text-blue-400" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-semibold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              Joining Room
            </h2>
            <p className="text-muted-foreground">Connecting to room {roomId}...</p>
          </div>
        </div>
      </div>
    </div>
  );
}

interface SyncErrorProps {
  error: string;
}

export function SyncError({ error }: SyncErrorProps) {
  return (
    <div className="backdrop-blur-sm bg-destructive/10 border border-destructive/20 rounded-2xl p-4">
      <div className="flex items-center space-x-3 text-destructive">
        <AlertCircle className="h-5 w-5 flex-shrink-0" />
        <span className="text-sm font-medium">{error}</span>
      </div>
    </div>
  );
}

interface GuestInfoBannerProps {
  onLearnMore: () => void;
  onDismiss: () => void;
}

export function GuestInfoBanner({ onLearnMore, onDismiss }: GuestInfoBannerProps) {
  return (
    <div className="backdrop-blur-sm bg-blue-500/10 border border-blue-500/20 rounded-2xl p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3 text-blue-300">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500/20 border border-blue-500/30">
            <Video className="h-4 w-4" />
          </div>
          <span className="text-sm font-medium">
            You&apos;re watching as a guest - only hosts can control playback
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onLearnMore}
            className="text-blue-300 hover:text-blue-200 hover:bg-blue-500/10"
          >
            Learn More
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onDismiss}
            className="text-blue-300 hover:text-blue-200 hover:bg-blue-500/10"
          >
            ✕
          </Button>
        </div>
      </div>
    </div>
  );
}
