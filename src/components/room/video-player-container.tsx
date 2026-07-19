import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { YouTubePlayer, YouTubePlayerRef } from '@/components/video/youtube-player';
import { VideoControls } from '@/components/video/video-controls';
import { Video, ExternalLink, Search } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { parseVideoUrl } from '@/lib/video-utils';
import { toast } from 'sonner';

interface VideoPlayerContainerProps {
  videoUrl: string;
  videoType: 'youtube';
  videoId?: string;
  isHost: boolean;
  onPlay: () => void;
  onPause: () => void;
  onSeeked: () => void;
  onYouTubeStateChange: (state: number) => void;
  onControlAttempt: () => void;
  onVideoChange?: (url: string) => void;
  onShowChatOverlay?: () => void;
  currentVideoTitle?: string;
  youtubePlayerRef: React.RefObject<YouTubePlayerRef | null>;
}

export function VideoPlayerContainer({
  videoUrl,
  videoType,
  videoId,
  isHost,
  onPlay,
  onPause,
  onSeeked,
  onYouTubeStateChange,
  onControlAttempt,
  onVideoChange,
  onShowChatOverlay,
  currentVideoTitle,
  youtubePlayerRef,
}: VideoPlayerContainerProps) {
  const [newUrl, setNewUrl] = useState(videoUrl);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [videoRefReady, setVideoRefReady] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Sync newUrl when videoUrl prop changes
  useEffect(() => {
    setNewUrl(videoUrl);
  }, [videoUrl]);

  // Check if video ref is ready
  useEffect(() => {
    const checkVideoRef = () => {
      if (youtubePlayerRef.current) {
        setVideoRefReady(true);
      } else {
        setVideoRefReady(false);
      }
    };

    checkVideoRef();
    const interval = setInterval(checkVideoRef, 100);
    return () => clearInterval(interval);
  }, [youtubePlayerRef]);

  const getVideoTypeName = () => {
    return 'YouTube';
  };

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!newUrl.trim()) {
      setError('Please enter a video URL');
      return;
    }

    if (newUrl.trim() === videoUrl) {
      return;
    }

    const parsed = parseVideoUrl(newUrl.trim());
    if (!parsed) {
      setError('Please enter a valid YouTube video URL');
      return;
    }

    if (!onVideoChange) return;

    setIsLoading(true);
    onVideoChange(newUrl.trim());

    setTimeout(() => {
      toast.success('Video changed successfully!');
      setIsLoading(false);
      setError('');
    }, 500);
  };

  // Get video element ref for guest controls - YouTube only
  const getVideoElementRef = () => {
    return null; // YouTube player doesn't expose video element
  };

  const renderPlayer = () => {
    return (
      <YouTubePlayer
        ref={youtubePlayerRef}
        videoId={videoId || ''}
        onStateChange={onYouTubeStateChange}
        className="h-full w-full"
      />
    );
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div
          className={`relative aspect-video overflow-hidden rounded-lg bg-black ${
            controlsVisible ? 'video-container-with-controls' : ''
          } ${isFullscreen ? 'video-container-fullscreen' : ''}`}
          data-video-container
        >
          {renderPlayer()}

          {/* Unified video controls for non-YouTube videos */}
          {videoType !== 'youtube' && videoRefReady && (
            <VideoControls
              videoRef={getVideoElementRef()}
              isHost={isHost}
              isLoading={isLoading}
              onPlay={onPlay}
              onPause={onPause}
              onSeek={() => {
                if (isHost) {
                  onSeeked();
                }
              }}
              onShowChatOverlay={onShowChatOverlay}
              currentVideoTitle={currentVideoTitle}
              className="z-20"
              onControlsVisibilityChange={setControlsVisible}
              onFullscreenChange={setIsFullscreen}
            />
          )}

          {/* Block video controls for non-hosts on YouTube */}
          {!isHost && videoType === 'youtube' && (
            <div
              className="absolute inset-0 z-10"
              onClick={onControlAttempt}
              title="Only hosts can control video playback"
            />
          )}
        </div>

        <div className="mt-4 space-y-2">
          {isHost && onVideoChange ? (
            <form onSubmit={handleUrlSubmit} className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Paste a new YouTube URL..."
                  value={newUrl}
                  onChange={e => { setNewUrl(e.target.value); setError(''); }}
                  className="pl-10 bg-background/50 border-border/50 text-sm"
                />
              </div>
              {newUrl.trim() !== videoUrl && newUrl.trim() !== '' && (
                <Button type="submit" size="sm" disabled={isLoading} className="bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 border-0">
                  {isLoading ? 'Changing...' : 'Change'}
                </Button>
              )}
              <Button type="button" variant="ghost" size="sm" onClick={() => window.open(videoUrl, '_blank')}>
                <ExternalLink className="h-4 w-4" />
              </Button>
            </form>
          ) : (
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Video className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{getVideoTypeName()}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={() => window.open(videoUrl, '_blank')}>
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          )}
          {error && (
            <div className="rounded-md bg-destructive/10 border border-destructive/20 p-2 text-xs text-destructive">
              {error}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
