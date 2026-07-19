'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useSocket } from '@/hooks/use-socket';
import { Room, User, ChatMessage, TypingUser } from '@/types';
import { toast } from 'sonner';
import { roomSessionStorage } from '@/lib/session-storage';

interface UseRoomOptions {
  roomId: string;
}

interface UseRoomReturn {
  // State
  room: Room | null;
  currentUser: User | null;
  messages: ChatMessage[];
  typingUsers: TypingUser[];
  error: string;
  syncError: string;
  isJoining: boolean;
  showGuestInfoBanner: boolean;
  showHostDialog: boolean;
  showCopied: boolean;

  // Actions
  setShowGuestInfoBanner: (show: boolean) => void;
  setShowHostDialog: (show: boolean) => void;
  setShowCopied: (show: boolean) => void;
  handlePromoteUser: (userId: string) => void;
  handleSendMessage: (message: string) => void;
  handleTypingStart: () => void;
  handleTypingStop: () => void;
  markMessagesAsRead: () => void;
  copyRoomId: () => void;
  shareRoom: () => void;
}

export function useRoom({ roomId }: UseRoomOptions): UseRoomReturn {
  const router = useRouter();
  const { socket, isConnected } = useSocket();

  const [room, setRoom] = useState<Room | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [typingUsers, setTypingUsers] = useState<TypingUser[]>([]);
  const [error, setError] = useState('');
  const [syncError, setSyncError] = useState('');
  const [isJoining, setIsJoining] = useState(false);
  const [showGuestInfoBanner, setShowGuestInfoBanner] = useState(false);
  const [showHostDialog, setShowHostDialog] = useState(false);
  const [showCopied, setShowCopied] = useState(false);
  const [lastJoinAttempt, setLastJoinAttempt] = useState<number>(0);

  const hasAttemptedJoinRef = useRef<boolean>(false);
  const hasShownClosureToastRef = useRef<boolean>(false);
  const lastErrorRef = useRef<{ error: string; timestamp: number } | null>(null);
  const errorCountRef = useRef<Map<string, number>>(new Map());
  const cleanupDataRef = useRef<{
    socket: typeof socket;
    isConnected: boolean;
    roomId: string;
    room: Room | null;
    currentUser: User | null;
  }>({
    socket: null,
    isConnected: false,
    roomId: '',
    room: null,
    currentUser: null,
  });

  // Socket event handlers
  useEffect(() => {
    if (!socket || !isConnected) return;

    const handleRoomJoined = ({ room: joinedRoom, user }: { room: Room; user: User }) => {
      console.log('Room joined successfully:', {
        room: joinedRoom.id,
        user: user.name,
        isHost: user.isHost,
        userId: user.id,
      });
      setRoom(joinedRoom);
      setCurrentUser(user);
      setError('');
      setSyncError(''); // Clear any sync errors when successfully joining
      setIsJoining(false);
      hasAttemptedJoinRef.current = false;
      
      // Clear error tracking when successfully joining
      lastErrorRef.current = null;
      errorCountRef.current.clear();

      // Show info banner for guests when joining a room with video
      if (!user.isHost && joinedRoom.videoUrl) {
        setShowGuestInfoBanner(true);
        setTimeout(() => setShowGuestInfoBanner(false), 5000);
      }
    };

    const handleUserJoined = ({ user }: { user: User }) => {
      setRoom(prev => {
        if (!prev) return null;
        const existingUserIndex = prev.users.findIndex(u => u.id === user.id);
        if (existingUserIndex >= 0) {
          console.log('User already exists, updating:', user.name);
          const updatedUsers = [...prev.users];
          updatedUsers[existingUserIndex] = user;
          return { ...prev, users: updatedUsers };
        }
        console.log('New user joined:', user.name);
        return { ...prev, users: [...prev.users, user] };
      });
    };

    const handleUserLeft = ({ userId }: { userId: string }) => {
      setTypingUsers(prev => prev.filter(user => user.userId !== userId));
      setRoom(prev => {
        if (!prev) return null;
        const updatedUsers = prev.users.filter(u => u.id !== userId);
        return { ...prev, users: updatedUsers };
      });
    };

    const handleUserPromoted = ({ userId, userName }: { userId: string; userName: string }) => {
      setRoom(prev => {
        if (!prev) return null;
        const updatedUsers = prev.users.map(user => (user.id === userId ? { ...user, isHost: true } : user));
        return { ...prev, users: updatedUsers };
      });

      setCurrentUser(prev => {
        if (prev && prev.id === userId) {
          console.log('You have been promoted to host!');
          return { ...prev, isHost: true };
        }
        return prev;
      });

      console.log(`${userName} has been promoted to host`);
    };

    const handleVideoSet = ({ videoUrl, videoType }: { videoUrl: string; videoType: 'youtube' }) => {
      setRoom(prev =>
        prev
          ? {
              ...prev,
              videoUrl,
              videoType,
              videoState: {
                isPlaying: false,
                currentTime: 0,
                duration: 0,
                lastUpdateTime: Date.now(),
              },
            }
          : null
      );

      if (currentUser && !currentUser.isHost) {
        setShowGuestInfoBanner(true);
        setTimeout(() => setShowGuestInfoBanner(false), 5000);
      }
    };

    const handleNewMessage = ({ message }: { message: ChatMessage }) => {
      // Mark messages as read if they're from the current user, unread otherwise
      const messageWithReadStatus = {
        ...message,
        isRead: message.userId === currentUser?.id || false,
      };
      setMessages(prev => [...prev, messageWithReadStatus]);
    };

    const handleUserTyping = ({ userId, userName }: { userId: string; userName: string }) => {
      if (userId === currentUser?.id) return;

      setTypingUsers(prev => {
        const existing = prev.find(user => user.userId === userId);
        if (existing) {
          return prev.map(user => (user.userId === userId ? { ...user, timestamp: Date.now() } : user));
        }
        return [...prev, { userId, userName, timestamp: Date.now() }];
      });
    };

    const handleUserStoppedTyping = ({ userId }: { userId: string }) => {
      setTypingUsers(prev => prev.filter(user => user.userId !== userId));
    };

    const handleRoomError = ({ error }: { error: string }) => {
      console.error('Room error:', error);

      if (error.includes('All hosts have left') || error.includes('Redirecting to home page')) {
        console.log('Room closed by host departure, redirecting to home...');

        if (hasShownClosureToastRef.current) {
          console.log('Closure toast already shown, skipping duplicate');
          return;
        }
        hasShownClosureToastRef.current = true;

        toast.error('Room Closed', {
          description: 'All hosts have left the room. You will be redirected to the home page.',
          duration: 4000,
        });

        setTimeout(() => {
          router.push('/');
        }, 1500);
        return;
      }

      if (room && currentUser) {
        console.log('Ignoring room error - already successfully in room');
        return;
      }

      setError(error);
      setIsJoining(false);
      hasAttemptedJoinRef.current = false;
      setLastJoinAttempt(0);
    };

    const handleSocketError = ({ error }: { error: string }) => {
      // Ignore errors if user is already successfully in room and is host
      // This prevents false positives from temporary socket state issues
      if (room && currentUser?.isHost) {
        // For "Not authenticated" errors, check if we actually have a user
        if (error.includes('Not authenticated') && currentUser?.id) {
          console.log('Ignoring "Not authenticated" error - user is authenticated:', currentUser.id);
          return;
        }
        
        // For "Only hosts can control" errors, check if user is actually host
        if (error.includes('Only hosts can') && currentUser.isHost) {
          console.log('Ignoring host permission error - user is host:', currentUser.id);
          return;
        }
      }

      // Deduplicate errors - don't show same error multiple times within 5 seconds
      const now = Date.now();
      const errorKey = error.toLowerCase();
      const lastError = lastErrorRef.current;
      
      if (lastError && lastError.error === errorKey && now - lastError.timestamp < 5000) {
        const count = errorCountRef.current.get(errorKey) || 0;
        errorCountRef.current.set(errorKey, count + 1);
        console.log(`Suppressing duplicate error: ${error} (${count + 1} times)`);
        return;
      }
      
      lastErrorRef.current = { error: errorKey, timestamp: now };
      errorCountRef.current.set(errorKey, 1);

      // Check if this is a video-related error
      if (error.toLowerCase().includes('video')) {
        toast.error('Video Error', {
          description: error,
          duration: 3000,
        });
      } else if (error.includes('Not authenticated')) {
        // Only show authentication errors if we're not already in a room
        if (!room || !currentUser) {
          setSyncError(error);
          setTimeout(() => setSyncError(''), 5000);
        }
      } else {
        setSyncError(error);
        setTimeout(() => setSyncError(''), 5000);
      }
    };

    socket.on('room-joined', handleRoomJoined);
    socket.on('user-joined', handleUserJoined);
    socket.on('user-left', handleUserLeft);
    socket.on('user-promoted', handleUserPromoted);
    socket.on('video-set', handleVideoSet);
    socket.on('new-message', handleNewMessage);
    socket.on('user-typing', handleUserTyping);
    socket.on('user-stopped-typing', handleUserStoppedTyping);
    socket.on('room-error', handleRoomError);
    socket.on('error', handleSocketError);

    return () => {
      socket.off('room-joined', handleRoomJoined);
      socket.off('user-joined', handleUserJoined);
      socket.off('user-left', handleUserLeft);
      socket.off('user-promoted', handleUserPromoted);
      socket.off('video-set', handleVideoSet);
      socket.off('new-message', handleNewMessage);
      socket.off('user-typing', handleUserTyping);
      socket.off('user-stopped-typing', handleUserStoppedTyping);
      socket.off('room-error', handleRoomError);
      socket.off('error', handleSocketError);
    };
  }, [socket, isConnected, router, currentUser, room]);

  // Join room logic
  useEffect(() => {
    if (!socket || !isConnected || !roomId) {
      console.log('Not ready to join:', { socket: !!socket, isConnected, roomId });
      return;
    }

    if (room && currentUser) {
      console.log('Already in room, skipping join');
      return;
    }

    if (isJoining || hasAttemptedJoinRef.current) {
      console.log('Join already in progress or attempted, skipping');
      return;
    }

    if ((socket as unknown as { rooms?: Set<string> }).rooms?.has(roomId)) {
      console.log('Socket already in room, skipping join');
      hasAttemptedJoinRef.current = true;
      return;
    }

    const now = Date.now();
    if (now - lastJoinAttempt < 2000) {
      console.log('Too soon since last join attempt, skipping');
      return;
    }

    console.log('Starting room join process...');
    setIsJoining(true);
    setLastJoinAttempt(now);
    hasAttemptedJoinRef.current = true;

    // Check if this user is the room creator first
    const creatorData = roomSessionStorage.getRoomCreator(roomId);
    if (creatorData) {
      console.log('Room creator detected, joining as host:', creatorData.hostName);
      roomSessionStorage.clearRoomCreator();
      socket.emit('join-room', {
        roomId,
        userName: creatorData.hostName,
        hostToken: creatorData.hostToken,
      });
      return;
    }

    // Check if user came from join page
    const joinData = roomSessionStorage.getJoinData(roomId);
    if (joinData) {
      roomSessionStorage.clearJoinData();
      console.log('Joining with stored data:', joinData.userName);
      socket.emit('join-room', { roomId, userName: joinData.userName });
      return;
    }

    // Prompt for name if no stored data
    console.log('No stored user data, prompting for name');
    const userName = prompt('Enter your name to join the room:');
    if (!userName || !userName.trim()) {
      console.log('No name provided, redirecting to home');
      setIsJoining(false);
      hasAttemptedJoinRef.current = false;
      router.push('/');
      return;
    }

    const trimmedName = userName.trim();
    if (trimmedName.length < 2) {
      alert('Name must be at least 2 characters long. Please try again.');
      setIsJoining(false);
      hasAttemptedJoinRef.current = false;
      router.push('/');
      return;
    }

    if (trimmedName.length > 50) {
      alert('Name must be 50 characters or less. Please try again.');
      setIsJoining(false);
      hasAttemptedJoinRef.current = false;
      router.push('/');
      return;
    }

    if (!/^[a-zA-Z0-9\s\-_.!?]+$/.test(trimmedName)) {
      alert('Name can only contain letters, numbers, spaces, and basic punctuation (- _ . ! ?). Please try again.');
      setIsJoining(false);
      hasAttemptedJoinRef.current = false;
      router.push('/');
      return;
    }

    console.log('Joining room with prompted name:', trimmedName);
    socket.emit('join-room', { roomId, userName: trimmedName });
  }, [socket, isConnected, roomId, router, room, currentUser, isJoining, lastJoinAttempt]);

  // Update cleanup data ref
  useEffect(() => {
    cleanupDataRef.current = {
      socket,
      isConnected,
      roomId,
      room,
      currentUser,
    };
  }, [socket, isConnected, roomId, room, currentUser]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      const { socket, isConnected, roomId, room, currentUser } = cleanupDataRef.current;
      if (socket && isConnected && room && currentUser) {
        console.log('Component unmounting, leaving room...');
        socket.emit('leave-room', { roomId });
      }
    };
  }, []);

  // Actions
  const handlePromoteUser = useCallback(
    (userId: string) => {
      if (!socket || !currentUser?.isHost) return;
      socket.emit('promote-host', { roomId, userId });
    },
    [socket, currentUser?.isHost, roomId]
  );

  const handleSendMessage = useCallback(
    (message: string) => {
      if (!socket) return;
      socket.emit('send-message', { roomId, message });
    },
    [socket, roomId]
  );

  const handleTypingStart = useCallback(() => {
    if (!socket) return;
    socket.emit('typing-start', { roomId });
  }, [socket, roomId]);

  const handleTypingStop = useCallback(() => {
    if (!socket) return;
    socket.emit('typing-stop', { roomId });
  }, [socket, roomId]);

  const copyRoomId = useCallback(() => {
    navigator.clipboard.writeText(roomId);
    setShowCopied(true);
    setTimeout(() => setShowCopied(false), 2000);
  }, [roomId]);

  const shareRoom = useCallback(() => {
    const url = `${window.location.origin}/room/${roomId}`;
    if (navigator.share) {
      navigator.share({
        title: 'Join my Watch.With room',
        text: `Join me to watch videos together! Room ID: ${roomId}`,
        url,
      });
    } else {
      navigator.clipboard.writeText(url);
    }
  }, [roomId]);

  const markMessagesAsRead = useCallback(() => {
    setMessages(prev => prev.map(message => ({ ...message, isRead: true })));
  }, []);

  return {
    // State
    room,
    currentUser,
    messages,
    typingUsers,
    error,
    syncError,
    isJoining,
    showGuestInfoBanner,
    showHostDialog,
    showCopied,

    // Actions
    setShowGuestInfoBanner,
    setShowHostDialog,
    setShowCopied,
    handlePromoteUser,
    handleSendMessage,
    handleTypingStart,
    handleTypingStop,
    markMessagesAsRead,
    copyRoomId,
    shareRoom,
  };
}
