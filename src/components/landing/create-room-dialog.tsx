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
import { useCreateRoom } from '@/hooks/use-create-room';

interface CreateRoomDialogProps {
  children: ReactNode;
}

export function CreateRoomDialog({ children }: CreateRoomDialogProps) {
  const { hostName, setHostName, isLoading, error, isConnected, isInitialized, handleCreateRoom } = useCreateRoom();

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create Room</DialogTitle>
          <DialogDescription>
            Start a new room and invite friends to watch videos together in perfect sync.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleCreateRoom} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="createHostName" className="text-sm font-medium">Your Name</Label>
            <Input
              id="createHostName"
              placeholder="Enter your name"
              value={hostName}
              onChange={e => setHostName(e.target.value)}
              disabled={isLoading}
              maxLength={50}
              className="bg-background/50 border-border/50 focus:border-blue-500/50"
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
            disabled={isLoading || !isConnected}
          >
            {isLoading ? (
              <>
                <div className="mr-2 h-4 w-4 animate-spin rounded-full border-b-2 border-current" />
                Creating Room...
              </>
            ) : (
              'Create Room'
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
