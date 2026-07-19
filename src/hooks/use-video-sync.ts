'use client';

import { useRef, useCallback, useEffect } from 'react';
import { useSocket } from '@/hooks/use-socket';
import { YouTubePlayerRef, YT_STATES } from '@/components/video/youtube-player';
import { calculateCurrentTime } from '@/lib/video-utils';
import { Room, User } from '@/types';

interface UseVideoSyncOptions {
  room: Room | null;
  currentUser: User | null;
  roomId: string;
  youtubePlayerRef: React.RefObject<YouTubePlayerRef | null>;
}

interface UseVideoSyncReturn {
  syncVideo: (targetTime: number, isPlaying: boolean | null, timestamp: number) => void;
  startSyncCheck: () => void;
  stopSyncCheck: () => void;
  handleVideoPlay: () => void;
  handleVideoPause: () => void;
  handleVideoSeek: () => void;
  handleYouTubeStateChange: (state: number) => void;
  handleSetVideo: (videoUrl: string) => void;
  handleVideoControlAttempt: () => void;
}

export function useVideoSync({
  room,
  currentUser,
  roomId,
  youtubePlayerRef,
}: UseVideoSyncOptions): UseVideoSyncReturn {
  const { socket, isConnected } = useSocket();

  const lastSyncTimeRef = useRef<number>(0);
  const lastControlActionRef = useRef<{ timestamp: number; type: string; userId: string | null }>({
    timestamp: 0,
    type: '',
    userId: null,
  });
  const lastPlayerTimeRef = useRef<number>(0);
  const syncCheckIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const queuedSyncRef = useRef<{ targetTime: number; isPlaying: boolean | null; timestamp: number } | null>(null);
  const playerReadyCheckRef = useRef<NodeJS.Timeout | null>(null);

  // Get current player - only YouTube supported
  const getCurrentPlayer = useCallback(() => {
    if (!room) return null;

    return youtubePlayerRef.current;
  }, [room, youtubePlayerRef]);

  // Check if player is ready and can be controlled
  const isPlayerReady = useCallback(() => {
    const player = getCurrentPlayer();
    if (!player) return false;
    
    // Check if player methods are callable - this verifies the YouTube API is loaded
    try {
      const time = player.getCurrentTime();
      const duration = player.getDuration();
      // Player is ready if we can get valid responses from methods
      // Duration > 0 means video metadata is loaded
      return duration > 0 || time > 0;
    } catch {
      return false;
    }
  }, [getCurrentPlayer]);

  // Execute sync immediately
  const executeSync = useCallback(
    (targetTime: number, isPlaying: boolean | null, timestamp: number, isQueuedSync: boolean = false) => {
      if (!room || !currentUser) return false;

      const player = getCurrentPlayer();
      if (!player) return false;

      // Don't sync if this user just performed the action (prevent feedback loop)
      const now = Date.now();
      const timeSinceLastAction = now - lastControlActionRef.current.timestamp;
      if (lastControlActionRef.current.userId === currentUser.id && timeSinceLastAction < 500) {
        console.log(' Skipping sync - user just performed this action');
        return true; // Return true to indicate we processed it (even if skipped)
      }

      const adjustedTime = calculateCurrentTime({
        currentTime: targetTime,
        isPlaying: isPlaying ?? false,
        lastUpdateTime: timestamp,
      });

      // Check if we need to sync time
      const currentTime = player.getCurrentTime();
      const syncDiff = Math.abs(currentTime - adjustedTime);

      // For queued syncs (initial sync on join) or large differences, always sync
      const shouldSyncTime = syncDiff > 1.5 || isQueuedSync;

      if (shouldSyncTime) {
        console.log(`Syncing video: ${syncDiff.toFixed(2)}s difference, seeking to ${adjustedTime.toFixed(2)}s`);
        player.seekTo(adjustedTime);
        lastSyncTimeRef.current = now;
        lastPlayerTimeRef.current = adjustedTime;
      }

      // Handle play/pause state - always sync state, even if time is close
      if (isPlaying !== null) {
        if (room.videoType === 'youtube') {
          const ytPlayer = player as YouTubePlayerRef;
          const currentState = ytPlayer.getPlayerState();

          // For UNSTARTED or CUED states, we need to seek first, then play
          if (currentState === YT_STATES.UNSTARTED || currentState === YT_STATES.CUED) {
            if (isPlaying) {
              // Seek first, then play after a short delay to ensure video is loaded
              console.log('Player not started, seeking then playing');
              player.seekTo(adjustedTime);
              setTimeout(() => {
                if (ytPlayer.getPlayerState() !== YT_STATES.PLAYING) {
                  console.log('Syncing play state (after seek)');
                  ytPlayer.play();
                }
              }, 100);
            } else {
              // For paused state, just seek (video will be paused by default)
              console.log('Player not started, seeking to paused position');
              player.seekTo(adjustedTime);
            }
          } else {
            // Player is already loaded, sync state normally
            if (isPlaying && currentState !== YT_STATES.PLAYING) {
              console.log('Syncing play state');
              ytPlayer.play();
            } else if (!isPlaying && currentState === YT_STATES.PLAYING) {
              console.log('Syncing pause state');
              ytPlayer.pause();
            }
          }
        }
      }

      return true;
    },
    [room, currentUser, getCurrentPlayer]
  );

  // Sync video playback - queues sync if player not ready
  const syncVideo = useCallback(
    (targetTime: number, isPlaying: boolean | null, timestamp: number) => {
      if (!room || !currentUser) return;

      // Always update queued sync to latest (in case player takes time to be ready)
      queuedSyncRef.current = { targetTime, isPlaying, timestamp };

      // Queue sync if player is not ready
      if (!isPlayerReady()) {
        console.log('Player not ready, queuing sync request');
        
        // Start checking for player readiness if not already checking
        if (!playerReadyCheckRef.current) {
          let attempts = 0;
          const maxAttempts = 200; // Max 10 seconds (200 * 50ms)
          
          playerReadyCheckRef.current = setInterval(() => {
            attempts++;
            if (isPlayerReady()) {
              console.log('Player is now ready, executing queued sync');
              if (queuedSyncRef.current) {
                const queued = queuedSyncRef.current;
                queuedSyncRef.current = null;
                executeSync(queued.targetTime, queued.isPlaying, queued.timestamp, true);
              }
              if (playerReadyCheckRef.current) {
                clearInterval(playerReadyCheckRef.current);
                playerReadyCheckRef.current = null;
              }
            } else if (attempts >= maxAttempts) {
              console.log('Player ready check timed out');
              if (playerReadyCheckRef.current) {
                clearInterval(playerReadyCheckRef.current);
                playerReadyCheckRef.current = null;
              }
            }
          }, 50); // Check every 50ms
        }
        
        return;
      }

      // Player is ready, execute sync immediately
      console.log('Player ready, executing sync immediately');
      executeSync(targetTime, isPlaying, timestamp, false);
      queuedSyncRef.current = null; // Clear any queued sync
    },
    [room, currentUser, isPlayerReady, executeSync]
  );

  // Periodic sync check for hosts
  const startSyncCheck = useCallback(() => {
    if (syncCheckIntervalRef.current) {
      clearInterval(syncCheckIntervalRef.current);
    }

    syncCheckIntervalRef.current = setInterval(() => {
      // Only proceed if all conditions are met, including socket connection
      if (!room || !currentUser?.isHost || !socket || !isConnected || !currentUser?.id) {
        console.log('Sync check skipped:', {
          hasRoom: !!room,
          isHost: currentUser?.isHost,
          hasSocket: !!socket,
          isConnected,
          hasUserId: !!currentUser?.id,
        });
        return;
      }

      const player = getCurrentPlayer();
      if (!player) {
        console.log('Sync check skipped: no player');
        return;
      }

      const currentTime = player.getCurrentTime();
      const isPlaying = youtubePlayerRef.current?.getPlayerState() === YT_STATES.PLAYING;

      console.log(`Periodic sync check: ${currentTime.toFixed(2)}s, playing: ${isPlaying}`);
      socket.emit('sync-check', {
        roomId,
        currentTime,
        isPlaying,
        timestamp: Date.now(),
      });
    }, 5000);
  }, [room, currentUser, socket, isConnected, roomId, getCurrentPlayer, youtubePlayerRef]);

  const stopSyncCheck = useCallback(() => {
    if (syncCheckIntervalRef.current) {
      clearInterval(syncCheckIntervalRef.current);
      syncCheckIntervalRef.current = null;
    }
  }, []);

  // Cleanup player ready check on unmount
  useEffect(() => {
    return () => {
      if (playerReadyCheckRef.current) {
        clearInterval(playerReadyCheckRef.current);
        playerReadyCheckRef.current = null;
      }
    };
  }, []);
  
  // Stop sync check when socket disconnects
  useEffect(() => {
    if (!isConnected) {
      stopSyncCheck();
    }
  }, [isConnected, stopSyncCheck]);

  // Video control handlers for hosts
  const handleVideoPlay = useCallback(() => {
    console.log('handleVideoPlay called', { hasRoom: !!room, isHost: currentUser?.isHost, hasSocket: !!socket });
    if (!room || !currentUser?.isHost || !socket) return;

    const player = getCurrentPlayer();
    if (!player) {
      console.log('No player found');
      return;
    }

    const currentTime = player.getCurrentTime();
    console.log('Emitting play-video', { roomId, currentTime });

    lastControlActionRef.current = {
      timestamp: Date.now(),
      type: 'play',
      userId: currentUser.id,
    };

    socket.emit('play-video', { roomId, currentTime });
  }, [room, currentUser, socket, roomId, getCurrentPlayer]);

  const handleVideoPause = useCallback(() => {
    if (!room || !currentUser?.isHost || !socket) return;

    const player = getCurrentPlayer();
    if (!player) return;

    const currentTime = player.getCurrentTime();

    lastControlActionRef.current = {
      timestamp: Date.now(),
      type: 'pause',
      userId: currentUser.id,
    };

    socket.emit('pause-video', { roomId, currentTime });
  }, [room, currentUser, socket, roomId, getCurrentPlayer]);

  const handleVideoSeek = useCallback(() => {
    if (!room || !currentUser?.isHost || !socket) return;

    const player = getCurrentPlayer();
    if (!player) return;

    const currentTime = player.getCurrentTime();

    lastControlActionRef.current = {
      timestamp: Date.now(),
      type: 'seek',
      userId: currentUser.id,
    };

    socket.emit('seek-video', { roomId, currentTime });
  }, [room, currentUser, socket, roomId, getCurrentPlayer]);

  const handleYouTubeStateChange = useCallback(
    (state: number) => {
      if (!currentUser?.isHost || !socket) return;

      const player = youtubePlayerRef.current;
      if (!player) return;

      const currentTime = player.getCurrentTime();

      if (state === YT_STATES.PLAYING) {
        // Check if this is a seek by comparing with last known time
        const timeDiff = Math.abs(currentTime - lastPlayerTimeRef.current);
        if (timeDiff > 1) {
          console.log(`Detected seek to ${currentTime.toFixed(2)}s before play`);
          lastControlActionRef.current = {
            timestamp: Date.now(),
            type: 'seek',
            userId: currentUser.id,
          };
          socket.emit('seek-video', { roomId, currentTime });
        }

        lastControlActionRef.current = {
          timestamp: Date.now(),
          type: 'play',
          userId: currentUser.id,
        };
        lastPlayerTimeRef.current = currentTime;
        socket.emit('play-video', { roomId, currentTime });
      } else if (state === YT_STATES.PAUSED) {
        lastControlActionRef.current = {
          timestamp: Date.now(),
          type: 'pause',
          userId: currentUser.id,
        };
        lastPlayerTimeRef.current = currentTime;
        socket.emit('pause-video', { roomId, currentTime });
      } else if (state === YT_STATES.BUFFERING) {
        // Check for potential seek during buffering
        const timeDiff = Math.abs(currentTime - lastPlayerTimeRef.current);
        if (timeDiff > 1) {
          console.log(`Detected seek to ${currentTime.toFixed(2)}s during buffering`);
          lastControlActionRef.current = {
            timestamp: Date.now(),
            type: 'seek',
            userId: currentUser.id,
          };
          lastPlayerTimeRef.current = currentTime;
          socket.emit('seek-video', { roomId, currentTime });
        }
      }
    },
    [currentUser, socket, roomId, youtubePlayerRef]
  );

  const handleSetVideo = useCallback(
    (videoUrl: string) => {
      if (!socket || !currentUser?.isHost) return;
      socket.emit('set-video', { roomId, videoUrl });
    },
    [socket, currentUser?.isHost, roomId]
  );

  const handleVideoControlAttempt = useCallback(() => {
    // This will be handled by the component that uses this hook
    console.log('Video control attempted by non-host');
  }, []);

  return {
    syncVideo,
    startSyncCheck,
    stopSyncCheck,
    handleVideoPlay,
    handleVideoPause,
    handleVideoSeek,
    handleYouTubeStateChange,
    handleSetVideo,
    handleVideoControlAttempt,
  };
}
