'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send } from 'lucide-react';



interface ChatInputProps {
  inputMessage: string;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  mode?: 'sidebar' | 'overlay';
}

export function ChatInput({ inputMessage, onInputChange, onSubmit, mode = 'sidebar' }: ChatInputProps) {

  const inputSize = mode === 'overlay' ? 'h-8' : '';
  const buttonSize = mode === 'overlay' ? 'h-8 w-8' : '';
  const iconSize = mode === 'overlay' ? 'h-3 w-3' : 'h-4 w-4';
  const spacing = mode === 'overlay' ? 'gap-2' : 'space-x-2';

  return (
    <div className={`border-t ${mode === 'overlay' ? 'border-border p-3' : 'p-4'}`}>
      <form onSubmit={onSubmit} className={`flex ${spacing}`}>
        <Input
          placeholder="Type a message..."
          value={inputMessage}
          onChange={onInputChange}
          className={`flex-1 ${inputSize} ${mode === 'overlay' ? 'text-sm' : ''}`}
          maxLength={500}
        />


        <Button
          type="submit"
          size={mode === 'overlay' ? 'sm' : 'icon'}
          disabled={!inputMessage.trim()}
          className={buttonSize ? `${buttonSize} p-0` : ''}
        >
          <Send className={iconSize} />
        </Button>
      </form>
    </div>
  );
}
