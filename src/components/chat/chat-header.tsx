'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MessageCircle, X, MinusIcon } from 'lucide-react';


interface ChatHeaderProps {
  mode: 'sidebar' | 'overlay';
  messageCount?: number;
  unreadCount?: number;
  onToggleMinimize?: () => void;
  onClose?: () => void;
}

export function ChatHeader({
  mode,
  messageCount = 0,
  unreadCount = 0,
  onToggleMinimize,
  onClose,
}: ChatHeaderProps) {
  if (mode === 'sidebar') {
    return (
      <div className="flex items-center space-x-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-blue-500/20 to-sky-500/20 dark:from-blue-500/20 dark:to-sky-500/20 border border-blue-500/30 dark:border-blue-500/30">
          <MessageCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
        </div>
        <h3 className="text-lg font-semibold">Chat</h3>
        <div className="ml-auto flex items-center space-x-2">
          <Badge className="bg-gradient-to-r from-blue-500/20 to-sky-500/20 dark:from-blue-500/20 dark:to-sky-500/20 border border-blue-500/30 dark:border-blue-500/30 text-blue-700 dark:text-blue-300 backdrop-blur-sm">
            {messageCount}
          </Badge>
        </div>
      </div>
    );
  }

  // Overlay mode header
  return (
    <div className="flex items-center justify-between border-b border-border p-3">
      <div className="flex items-center gap-2">
        <MessageCircle className="h-4 w-4" />
        <span className="text-sm font-medium">Chat</span>
        {unreadCount > 0 && (
          <Badge variant="destructive" className="text-xs">
            {unreadCount}
          </Badge>
        )}
      </div>
      <div className="flex items-center gap-1">
        {onToggleMinimize && (
          <Button variant="ghost" size="sm" onClick={onToggleMinimize} className="h-8 w-8 p-0">
            <MinusIcon className="h-3 w-3" />
          </Button>
        )}
        {onClose && (
          <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0">
            <X className="h-3 w-3" />
          </Button>
        )}
      </div>
    </div>
  );
}
