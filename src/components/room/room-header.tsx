'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Users, Copy, Share2, Check, Crown } from 'lucide-react';

interface RoomHeaderProps {
  roomId: string;
  hostName: string;
  hostCount: number;
  isHost: boolean;
  showCopied: boolean;
  onCopyRoomId: () => void;
  onShareRoom: () => void;
}

export function RoomHeader({
  roomId,
  hostName,
  hostCount,
  isHost,
  showCopied,
  onCopyRoomId,
  onShareRoom,
}: RoomHeaderProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-blue-500/20 to-sky-500/20 dark:from-blue-500/20 dark:to-sky-500/20 backdrop-blur-sm border border-blue-500/30 dark:border-blue-500/30">
                <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h1 className="text-xl font-semibold bg-gradient-to-r from-gray-900 to-blue-600 dark:from-white dark:to-blue-100 bg-clip-text text-transparent">
                  Room {roomId}
                </h1>
                <p className="text-sm text-muted-foreground">
                  Created by {hostName} • {hostCount} host{hostCount !== 1 ? 's' : ''}
                </p>
              </div>
            </div>
            {isHost && (
              <Badge className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 dark:from-yellow-500/20 dark:to-orange-500/20 border border-yellow-500/30 dark:border-yellow-500/30 text-yellow-700 dark:text-yellow-300 backdrop-blur-sm">
                <Crown className="mr-1 h-3 w-3" />
                Host
              </Badge>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onCopyRoomId} 
            className="relative overflow-hidden bg-background/50 border-border/50 backdrop-blur-sm hover:bg-blue-500/10 hover:border-blue-500/30 dark:hover:bg-blue-500/10 dark:hover:border-blue-500/30 transition-all duration-200"
          >
            {showCopied ? <Check className="mr-2 h-4 w-4 text-green-600 dark:text-green-400" /> : <Copy className="mr-2 h-4 w-4" />}
            {showCopied ? 'Copied!' : 'Copy ID'}
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onShareRoom}
            className="bg-background/50 border-border/50 backdrop-blur-sm hover:bg-sky-500/10 hover:border-sky-500/30 dark:hover:bg-sky-500/10 dark:hover:border-sky-500/30 transition-all duration-200"
          >
            <Share2 className="mr-2 h-4 w-4" />
            Share
          </Button>
        </div>
      </div>
    </div>
  );
}
