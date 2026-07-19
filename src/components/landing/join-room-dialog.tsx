'use client';

import { ReactNode } from 'react';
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
import { useJoinRoom } from '@/hooks/use-join-room';
import { Users, Hash } from 'lucide-react';

interface JoinRoomDialogProps {
  children: ReactNode;
}

export function JoinRoomDialog({ children }: JoinRoomDialogProps) {
  const {
    roomId,
    userName,
    setUserName,
    isLoading,
    error,
    isConnected,
    isInitialized,
    handleJoinRoom,
    handleRoomIdChange,
  } = useJoinRoom();

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Join Room</DialogTitle>
          <DialogDescription>
            Enter a room ID to join friends and watch videos together in perfect sync.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleJoinRoom} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="joinRoomId" className="text-sm font-medium">Room ID</Label>
            <Input
              id="joinRoomId"
              placeholder="room_id"
              value={roomId}
              onChange={handleRoomIdChange}
              disabled={isLoading}
              className="text-center font-mono text-lg tracking-widest bg-background/50 border-border/50 focus:border-sky-500/50"
              maxLength={6}
            />
            <p className="text-xs text-muted-foreground">6-character room code (letters and numbers)</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="joinUserName" className="text-sm font-medium">Your Name</Label>
            <Input
              id="joinUserName"
              placeholder="Enter your name"
              value={userName}
              onChange={e => setUserName(e.target.value)}
              disabled={isLoading}
              maxLength={50}
              className="bg-background/50 border-border/50 focus:border-sky-500/50"
            />
          </div>

          {error && (
            <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-3 text-sm text-destructive">
              {error}
            </div>
          )}

          <Button
            type="submit"
            className="w-full bg-white text-black hover:bg-gray-100 border border-gray-200 shadow-lg"
            disabled={isLoading || !isConnected || !roomId || !userName}
          >
            {isLoading ? (
              <>
                <div className="mr-2 h-4 w-4 animate-spin rounded-full border-b-2 border-current" />
                Joining Room...
              </>
            ) : (
              'Join Room'
            )}
          </Button>

          {!isConnected && isInitialized && (
            <p className="text-center text-sm text-muted-foreground">Connecting to server...</p>
          )}
          {!isInitialized && (
            <p className="text-center text-sm text-muted-foreground">Initializing...</p>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}
