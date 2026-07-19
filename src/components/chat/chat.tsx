'use client';

import { useState, useRef, useEffect } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MessageCircle } from 'lucide-react';
import { ChatMessage, TypingUser } from '@/types';
import { ChatHeader } from './chat-header';
import { ChatMessageItem } from './chat-message';
import { ChatInput } from './chat-input';
import { TypingIndicator } from './typing-indicator';


export interface ChatProps {
  messages: ChatMessage[];
  currentUserId: string;
  onSendMessage: (message: string) => void;
  onTypingStart?: () => void;
  onTypingStop?: () => void;
  typingUsers?: TypingUser[];
  className?: string;
  // Mode props
  mode?: 'sidebar' | 'overlay';
  unreadCount?: number;
  onToggleMinimize?: () => void;
  onClose?: () => void;
}

export function Chat({
  messages,
  currentUserId,
  onSendMessage,
  onTypingStart,
  onTypingStop,
  typingUsers = [],
  className,    
  mode = 'sidebar',
  unreadCount = 0,
  onToggleMinimize,
  onClose,
}: ChatProps) {
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [previousMessageCount, setPreviousMessageCount] = useState(0);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-scroll to bottom only when new messages arrive
  useEffect(() => {
    if (messages.length > 0 && messages.length > previousMessageCount) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
    setPreviousMessageCount(messages.length);
  }, [messages, previousMessageCount, currentUserId]);

  // Scroll to bottom when typing users change
  useEffect(() => {
    if (typingUsers.length > 0) {
      if (mode === 'sidebar') {
        // Use a more gentle scroll that doesn't affect the main page
        if (scrollAreaRef.current) {
          const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
          if (scrollContainer) {
            scrollContainer.scrollTop = scrollContainer.scrollHeight;
          }
        }
      } else {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [typingUsers, mode]);

  // Handle typing indicators
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputMessage(value);

    // Start typing indicator
    if (value.trim() && !isTyping) {
      setIsTyping(true);
      onTypingStart?.();
    }

    // Reset typing timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    // Stop typing after 1 second of inactivity
    typingTimeoutRef.current = setTimeout(() => {
      if (isTyping) {
        setIsTyping(false);
        onTypingStop?.();
      }
    }, 1000);

    // Stop typing immediately if input is empty
    if (!value.trim() && isTyping) {
      setIsTyping(false);
      onTypingStop?.();
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    }
  };

  // Cleanup typing timeout on unmount
  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, []);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();

    if (inputMessage.trim()) {
      onSendMessage(inputMessage.trim());
      setInputMessage('');

      // Stop typing indicator when message is sent
      if (isTyping) {
        setIsTyping(false);
        onTypingStop?.();
      }
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    }
  };

  // Empty state component
  const EmptyState = () => (
    <div className="py-8 text-center text-muted-foreground">
      <MessageCircle className="mx-auto mb-2 h-8 w-8 opacity-50" />
      <p>Start new conversation!</p>
    </div>
  );

  // Render sidebar mode
  if (mode === 'sidebar') {
    return (
      <div className={className}>
        <div className="mb-6">
          <ChatHeader
            mode="sidebar"
            messageCount={messages.length}
          />
        </div>

        <div className="space-y-4">
          <div className="h-96 rounded-xl border border-border/30 bg-background/30 backdrop-blur-sm overflow-hidden">
            <ScrollArea className="h-full px-4" ref={scrollAreaRef}>
              <div className="min-w-0 space-y-4 pb-4 pt-4">
                {messages.length === 0 ? (
                  <EmptyState />
                ) : (
                  messages.map(message => (
                    <ChatMessageItem key={message.id} message={message} currentUserId={currentUserId} mode="sidebar" />
                  ))
                )}

                <TypingIndicator typingUsers={typingUsers} mode="sidebar" />
                <div ref={bottomRef} />
              </div>
            </ScrollArea>
          </div>

          <ChatInput
            inputMessage={inputMessage}
            onInputChange={handleInputChange}
            onSubmit={handleSendMessage}
            mode="sidebar"
          />
        </div>
      </div>
    );
  }

  // Render overlay mode
  return (
    <>
      <ChatHeader
        mode="overlay"
        unreadCount={unreadCount}
        onToggleMinimize={onToggleMinimize}
        onClose={onClose}
      />

      {/* Messages */}
      <div ref={scrollAreaRef} className="h-64 flex-1 space-y-3 overflow-y-auto p-3">
        {messages.length === 0 ? (
          <div className="py-8 text-center text-sm text-muted-foreground">
            <MessageCircle className="mx-auto mb-2 h-8 w-8 opacity-50" />
            <p>Start new conversation!</p>
          </div>
        ) : (
          messages.map(message => (
            <ChatMessageItem key={message.id} message={message} currentUserId={currentUserId} mode="overlay" />
          ))
        )}

        <TypingIndicator typingUsers={typingUsers} mode="overlay" />
        <div ref={bottomRef} />
      </div>

      <ChatInput
        inputMessage={inputMessage}
        onInputChange={handleInputChange}
        onSubmit={handleSendMessage}
        mode="overlay"
      />
    </>
  );
}
