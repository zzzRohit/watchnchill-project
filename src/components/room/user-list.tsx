'use client';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Users, Crown, User } from 'lucide-react';
import { User as UserType } from '@/types';

interface UserListProps {
  users: UserType[];
  currentUserId: string;
  currentUserIsHost?: boolean;
  onPromoteUser?: (userId: string) => void;
  className?: string;
  speakingUserIds?: Set<string>;
}

export function UserList({
  users,
  currentUserId,
  currentUserIsHost,
  onPromoteUser,
  className,
  speakingUserIds,
}: UserListProps) {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const sortedUsers = [...users].sort((a, b) => {
    // Host first, then alphabetical
    if (a.isHost !== b.isHost) {
      return a.isHost ? -1 : 1;
    }
    return a.name.localeCompare(b.name);
  });

  return (
    <div className={className}>
      <div className="mb-6">
        <div className="flex items-center space-x-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-blue-500/20 to-sky-500/20 dark:from-blue-500/20 dark:to-sky-500/20 border border-blue-500/30 dark:border-blue-500/30">
            <Users className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          </div>
          <h3 className="text-lg font-semibold">Participants</h3>
          <Badge className="ml-auto bg-gradient-to-r from-blue-500/20 to-sky-500/20 dark:from-blue-500/20 dark:to-sky-500/20 border border-blue-500/30 dark:border-blue-500/30 text-blue-700 dark:text-blue-300 backdrop-blur-sm">
            {users.length}
          </Badge>
        </div>
      </div>

      <div className="space-y-3">
        {sortedUsers.map(user => (
          <div
            key={user.id}
            className={`flex items-center space-x-3 rounded-xl p-3 transition-all duration-200 backdrop-blur-sm ${
              user.id === currentUserId 
                ? 'border border-blue-500/30 dark:border-blue-500/30 bg-blue-500/10 dark:bg-blue-500/10' 
                : 'border border-border/30 dark:border-border/30 bg-background/30 dark:bg-background/30 hover:bg-background/50 hover:border-border/50 dark:hover:bg-background/50 dark:hover:border-border/50'
            }`}
          >
            <Avatar
              className={`h-10 w-10 ${speakingUserIds?.has(user.id) ? 'ring-2 ring-green-500 ring-offset-2' : ''}`}
            >
              <AvatarFallback className="text-xs bg-gradient-to-r from-blue-500/20 to-sky-500/20 dark:from-blue-500/20 dark:to-sky-500/20 border border-blue-500/30 dark:border-blue-500/30">
                {getInitials(user.name)}
              </AvatarFallback>
            </Avatar>

            <div className="min-w-0 flex-1">
              <div className="flex items-center space-x-2">
                <span className="truncate text-sm font-medium">
                  {user.name}
                  {user.id === currentUserId && <span className="ml-1 text-blue-600 dark:text-blue-300">(You)</span>}
                </span>
                {user.isHost && <Crown className="h-3 w-3 flex-shrink-0 text-yellow-600 dark:text-yellow-400" />}
              </div>

              <div className="mt-1 flex items-center space-x-1">
                <User className="h-3 w-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{user.isHost ? 'Host' : 'Guest'}</span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              {/* Promote button for hosts to promote guests */}
              {currentUserIsHost && !user.isHost && user.id !== currentUserId && onPromoteUser && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onPromoteUser(user.id)}
                    className="h-7 px-2 text-xs bg-background/50 border-border/50 backdrop-blur-sm hover:bg-yellow-500/10 hover:border-yellow-500/30 dark:hover:bg-yellow-500/10 dark:hover:border-yellow-500/30 transition-all duration-200"
                    title={`Promote ${user.name} to host`}
                  >
                    <Crown className="h-3 w-3" />
                  </Button>
              )}

              <div className="h-2 w-2 rounded-full bg-green-500 dark:bg-green-400 shadow-sm" title="Online" />
            </div>
          </div>
        ))}

        {users.length === 0 && (
          <div className="py-8 text-center text-muted-foreground">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-muted/20">
              <Users className="h-6 w-6 opacity-50" />
            </div>
            <p>No participants yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
