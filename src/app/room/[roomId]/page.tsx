'use client';

import { useRef, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useSocket } from '@/hooks/use-socket';
import { useRoom } from '@/hooks/use-room';
import { useVideoSync } from '@/hooks/use-video-sync';
import { YouTubePlayerRef } from '@/components/video/youtube-player';
import { VideoSetup } from '@/components/video/video-setup';
import { Chat, ChatOverlay } from '@/components/chat';
import { UserList } from '@/components/room/user-list';
import { ErrorDisplay, LoadingDisplay, SyncError, GuestInfoBanner } from '@/components/room/room-status';
import { VideoPlayerContainer } from '@/components/room/video-player-container';
import { HostControlDialog } from '@/components/room/host-control-dialog';
import { useFullscreenChatOverlay } from '@/hooks/use-fullscreen-chat-overlay';
import { parseVideoUrl } from '@/lib/video-utils';
 
const DEFAULT_VIDEO_URL = 'https://youtu.be/ZmKy_fnRM_E?si=cnh00XdfEKlWm_zs';
  
export default function RoomPage() {
  const params = useParams();
  const router = useRouter();
  const roomId = params.roomId as string;
  const { socket } = useSocket();

  // Player refs
  const youtubePlayerRef = useRef<YouTubePlayerRef>(null);
  const hasSyncedOnJoinRef = useRef<string | null>(null);

  // Use room hook for state and basic room operations
  const {
    room,
    currentUser,
    messages,
    typingUsers,
    error,
    syncError,
    showGuestInfoBanner,
    showHostDialog,
    setShowGuestInfoBanner,
    setShowHostDialog,
    handlePromoteUser,
    handleSendMessage,
    handleTypingStart,
    handleTypingStop,
    markMessagesAsRead,
  } = useRoom({ roomId });

  // Use video sync hook for video synchronization
  const {
    syncVideo,
    startSyncCheck,
    stopSyncCheck,
    handleVideoPlay,
    handleVideoPause,
    handleVideoSeek,
    handleYouTubeStateChange,
    handleSetVideo,
  } = useVideoSync({
    room,
    currentUser,
    roomId,
    youtubePlayerRef,
  });

  // Voice chat hook (must be before any early returns)

  // Handle video control attempts by guests
  const handleVideoControlAttempt = () => {
    if (!currentUser?.isHost) {
      setShowHostDialog(true);
      setShowGuestInfoBanner(false);
    }
  };

  // Use fullscreen chat overlay hook
  const { showChatOverlay, isChatMinimized, toggleChatMinimize, closeChatOverlay, showChatOverlayManually } =
    useFullscreenChatOverlay();

  // Handle video sync events from socket
  useEffect(() => {
    if (!socket) return;

    const handleVideoPlayed = ({ currentTime, timestamp }: { currentTime: number; timestamp: number }) => {
      syncVideo(currentTime, true, timestamp);
    };

    const handleVideoPaused = ({ currentTime, timestamp }: { currentTime: number; timestamp: number }) => {
      syncVideo(currentTime, false, timestamp);
    };

    const handleVideoSeeked = ({ currentTime, timestamp }: { currentTime: number; timestamp: number }) => {
      syncVideo(currentTime, null, timestamp);
    };

    const handleSyncUpdate = ({
      currentTime,
      isPlaying,
      timestamp,
    }: {
      currentTime: number;
      isPlaying: boolean;
      timestamp: number;
    }) => {
      if (currentUser?.isHost) {
        // Hosts don't sync to sync-updates to avoid conflicts
        return;
      }
      console.log('Received sync update from host:', {
        currentTime: currentTime.toFixed(2),
        isPlaying,
        timestamp,
      });
      syncVideo(currentTime, isPlaying, timestamp);
    };

    socket.on('video-played', handleVideoPlayed);
    socket.on('video-paused', handleVideoPaused);
    socket.on('video-seeked', handleVideoSeeked);
    socket.on('sync-update', handleSyncUpdate);

    return () => {
      socket.off('video-played', handleVideoPlayed);
      socket.off('video-paused', handleVideoPaused);
      socket.off('video-seeked', handleVideoSeeked);
      socket.off('sync-update', handleSyncUpdate);
    };
  }, [socket, syncVideo, currentUser?.isHost]);

  // Start/stop sync check based on host status
  useEffect(() => {
    if (currentUser?.isHost && room?.videoUrl) {
      console.log('Starting sync check - user is host');
      startSyncCheck();
    } else {
      console.log('Stopping sync check - user is not host or no video');
      stopSyncCheck();
    }

    return () => {
      stopSyncCheck();
    };
  }, [currentUser?.isHost, room?.videoUrl, startSyncCheck, stopSyncCheck]);

  // Auto-set a default video when a host enters a room without a video
  useEffect(() => {
    if (currentUser?.isHost && room && !room.videoUrl) {
      handleSetVideo(DEFAULT_VIDEO_URL);
    }
  }, [currentUser?.isHost, room, handleSetVideo]);

  // Sync video state immediately when joining a room with a playing video
  useEffect(() => {
    if (!room || !currentUser || currentUser.isHost || !room.videoUrl || !room.videoState) {
      return;
    }

    // Create a unique key for this room+user combination
    const syncKey = `${room.id}-${currentUser.id}`;
    
    // Skip if we've already synced for this join
    if (hasSyncedOnJoinRef.current === syncKey) {
      return;
    }

    // Sync regardless of play state - we want to sync paused videos too
    if (room.videoState.currentTime >= 0) {
      console.log('Initial sync on join:', {
        currentTime: room.videoState.currentTime,
        isPlaying: room.videoState.isPlaying,
        lastUpdateTime: room.videoState.lastUpdateTime,
      });
      
      // Call syncVideo which will queue if player not ready
      syncVideo(
        room.videoState.currentTime,
        room.videoState.isPlaying,
        room.videoState.lastUpdateTime
      );
      hasSyncedOnJoinRef.current = syncKey;
    }
  }, [room?.id, room?.videoUrl, room?.videoState?.isPlaying, room?.videoState?.currentTime, room?.videoState?.lastUpdateTime, currentUser?.id, currentUser?.isHost, syncVideo]);

  // Reset sync flag when room or user changes
  useEffect(() => {
    if (room && currentUser) {
      const syncKey = `${room.id}-${currentUser.id}`;
      if (hasSyncedOnJoinRef.current !== syncKey) {
        hasSyncedOnJoinRef.current = null;
      }
    }
  }, [room?.id, currentUser?.id]);

  // Handle errors
  if (error) {
    return <ErrorDisplay error={error} onRetry={() => router.push('/')} />;
  }

  // Handle loading state
  if (!room || !currentUser) {
    return <LoadingDisplay roomId={roomId} />;
  }

  const parsedVideo = room?.videoUrl ? parseVideoUrl(room.videoUrl) : null;

  return (
    <div className="relative min-h-screen pt-24 md:pt-28">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute top-1/4 left-1/6 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/6 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 space-y-6 p-6">

        {/* Sync Error */}
        {syncError && (
          <div className="backdrop-blur-sm bg-destructive/10 border border-destructive/20 rounded-2xl p-4">
            <SyncError error={syncError} />
          </div>
        )}

        {/* Guest Info Banner */}
        {showGuestInfoBanner && !currentUser.isHost && room.videoUrl && (
          <div className="backdrop-blur-sm bg-blue-500/10 border border-blue-500/20 rounded-2xl p-4">
            <GuestInfoBanner onLearnMore={() => setShowHostDialog(true)} onDismiss={() => setShowGuestInfoBanner(false)} />
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
          {/* Main Content */}
          <div className="space-y-6">
            {/* Video Player */}
            {room.videoUrl && parsedVideo && room.videoType ? (
              <div className="backdrop-blur-sm bg-background/80 border border-border/50 rounded-2xl overflow-hidden shadow-lg shadow-black/5">
                <VideoPlayerContainer
                  videoUrl={room.videoUrl}
                  videoType={room.videoType}
                  videoId={parsedVideo.embedUrl.split('/embed/')[1]?.split('?')[0]}
                  isHost={currentUser.isHost}
                  onPlay={handleVideoPlay}
                  onPause={handleVideoPause}
                  onSeeked={handleVideoSeek}
                  onYouTubeStateChange={handleYouTubeStateChange}
                  onControlAttempt={handleVideoControlAttempt}
                  onVideoChange={handleSetVideo}
                  onShowChatOverlay={showChatOverlayManually}
                  currentVideoTitle={undefined}
                  youtubePlayerRef={youtubePlayerRef}
                />
              </div>
            ) : (
              <div className="backdrop-blur-sm bg-background/80 border border-border/50 rounded-2xl p-8 md:p-10 max-w-3xl mx-auto shadow-lg shadow-black/5">
                <VideoSetup
                  onVideoSet={handleSetVideo}
                  isHost={currentUser.isHost}
                  hasVideo={!!room.videoUrl}
                  videoUrl={room.videoUrl}
                />
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6 lg:sticky lg:top-28 self-start">
            <div className="backdrop-blur-sm bg-background/80 border border-border/50 rounded-2xl p-6 shadow-md shadow-black/5">
              <UserList
                users={room.users}
                currentUserId={currentUser.id}
                currentUserIsHost={currentUser.isHost}
                onPromoteUser={handlePromoteUser}
              />
            </div>

            <div className="backdrop-blur-sm bg-background/80 border border-border/50 rounded-2xl overflow-hidden shadow-md shadow-black/5">
              <Chat
                mode="sidebar"
                messages={messages}
                currentUserId={currentUser.id}
                onSendMessage={handleSendMessage}
                onTypingStart={handleTypingStart}
                onTypingStop={handleTypingStop}
                typingUsers={typingUsers}
              />
            </div>
          </div>
        </div>

        {/* Host Control Dialog */}
        <HostControlDialog open={showHostDialog} onOpenChange={setShowHostDialog} />

        {/* Chat Overlay for Fullscreen */}
        {(() => {
          console.log('About to render ChatOverlay with:', {
            showChatOverlay: !!showChatOverlay,
            isChatMinimized: !!isChatMinimized,
            messagesLength: messages.length,
          });
          return null;
        })()}
        <ChatOverlay
          messages={messages}
          currentUserId={currentUser.id}
          onSendMessage={handleSendMessage}
          onTypingStart={handleTypingStart}
          onTypingStop={handleTypingStop}
          typingUsers={typingUsers}
          isVisible={showChatOverlay}
          isMinimized={isChatMinimized}
          onToggleMinimize={toggleChatMinimize}
          onClose={closeChatOverlay}
          onMarkMessagesAsRead={markMessagesAsRead}
        />
      </div>
    </div>
  );
}
