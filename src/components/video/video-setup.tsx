'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { parseVideoUrl } from '@/lib/video-utils';
import { Video, Youtube, ExternalLink, Play } from 'lucide-react';

interface VideoSetupProps {
  onVideoSet: (url: string) => void;
  isHost: boolean;
  hasVideo: boolean;
  videoUrl?: string;
}

export function VideoSetup({ onVideoSet, isHost, hasVideo, videoUrl }: VideoSetupProps) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!url.trim()) {
      setError('Please enter a video URL');
      return;
    }

    const parsed = parseVideoUrl(url.trim());
    if (!parsed) {
      setError('Please enter a valid YouTube video URL');
      return;
    }

    onVideoSet(url.trim());
    setUrl('');
    setError('');
    setIsDialogOpen(false);
  };

  const getVideoType = (url: string) => {
    return 'YouTube';
  };

  const getVideoIcon = (url: string) => {
    return <Youtube className="h-4 w-4 text-red-600 dark:text-red-400" />;
  };

  if (hasVideo && videoUrl) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-green-500/20 to-emerald-500/20 dark:from-green-500/20 dark:to-emerald-500/20 border border-green-500/30 dark:border-green-500/30">
            <Video className="h-4 w-4 text-green-600 dark:text-green-400" />
          </div>
          <h3 className="text-lg font-semibold">Current Video</h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-center space-x-3 rounded-xl bg-background/30 dark:bg-background/30 border border-border/30 dark:border-border/30 p-4 backdrop-blur-sm">
            {getVideoIcon(videoUrl)}
            <div className="min-w-0 flex-1">
              <div className="text-sm font-medium">{getVideoType(videoUrl)}</div>
              <div className="truncate text-xs text-muted-foreground">{videoUrl}</div>
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => window.open(videoUrl, '_blank')}
              className="hover:bg-background/50"
            >
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>

          {isHost && (
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button 
                  variant="outline" 
                  className="w-full bg-background/50 border-border/50 backdrop-blur-sm hover:bg-blue-500/10 hover:border-blue-500/30 transition-all duration-200"
                >
                  Change Video
                </Button>
              </DialogTrigger>
              <DialogContent className="backdrop-blur-sm bg-background/95 border border-border/50">
                <DialogHeader>
                  <DialogTitle className="flex items-center space-x-2">
                    <Video className="h-5 w-5 text-blue-400" />
                    <span>Change Video</span>
                  </DialogTitle>
                  <DialogDescription>
                    Enter a new YouTube video URL to change what everyone is watching.
                  </DialogDescription>
                </DialogHeader>
                <VideoUrlForm url={url} setUrl={setUrl} error={error} onSubmit={handleSubmit} />
              </DialogContent>
            </Dialog>
          )}
        </div>
      </div>
    );
  }

  if (!isHost) {
    return (
      <div className="text-center space-y-6">
        <div className="flex flex-col items-center space-y-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-muted/20 to-muted/30 border border-border/30">
            <Video className="h-8 w-8 text-muted-foreground" />
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">Waiting for Video</h3>
            <p className="text-muted-foreground">The host will set up a video for everyone to watch together.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
        <div className="flex items-center space-x-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-blue-500/20 to-sky-500/20 dark:from-blue-500/20 dark:to-sky-500/20 border border-blue-500/30 dark:border-blue-500/30">
            <Play className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">Set Up Video</h3>
            <p className="text-sm text-muted-foreground">Add a YouTube video URL to start watching together</p>
          </div>
        </div>

      <VideoUrlForm url={url} setUrl={setUrl} error={error} onSubmit={handleSubmit} />
    </div>
  );
}

function VideoUrlForm({
  url,
  setUrl,
  error,
  onSubmit,
}: {
  url: string;
  setUrl: (url: string) => void;
  error: string;
  onSubmit: (e: React.FormEvent) => void;
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="videoUrl" className="text-sm font-medium">Video URL</Label>
        <Input
          id="videoUrl"
          placeholder="https://www.youtube.com/watch?v=..."
          value={url}
          onChange={e => setUrl(e.target.value)}
          className="bg-background/50 border-border/50 backdrop-blur-sm focus:border-blue-500/50"
        />
      </div>

      {error && (
        <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-3 text-sm text-destructive backdrop-blur-sm">
          {error}
        </div>
      )}

      <Button 
        type="submit" 
        className="w-full bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 border-0 shadow-lg"
      >
        <Play className="mr-2 h-4 w-4" />
        Set Video
      </Button>
    </form>
  );
}
