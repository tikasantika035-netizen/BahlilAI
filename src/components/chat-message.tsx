'use client';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { Bot, Loader2, User } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import Image from 'next/image';

export type Message = {
  role: 'user' | 'assistant';
  content: string;
  imageUrl?: string;
  imageHint?: string;
};

interface ChatMessageProps {
  message: Message;
  isLoading?: boolean;
}

export function ChatMessage({ message, isLoading = false }: ChatMessageProps) {
  const { role, content, imageUrl, imageHint } = message;
  const isUser = role === 'user';

  return (
    <div
      className={cn('flex items-end gap-3', isUser ? 'justify-end' : 'justify-start')}
    >
      {!isUser && (
        <Avatar className="w-8 h-8 border shrink-0">
          <AvatarFallback className="bg-primary text-primary-foreground">
            <Bot className="w-5 h-5" />
          </AvatarFallback>
        </Avatar>
      )}
      <Card
        className={cn(
          'max-w-[75%] rounded-2xl w-fit shadow-sm',
          isUser
            ? 'bg-primary text-primary-foreground rounded-br-none'
            : 'bg-card rounded-bl-none'
        )}
      >
        {isLoading ? (
          <div className="p-3">
            <Loader2 className="w-5 h-5 animate-spin text-primary" />
          </div>
        ) : (
          <>
            {imageUrl && (
              <div className="p-2 pb-0">
                <Image
                  src={imageUrl}
                  alt={imageHint || content.substring(0, 50)}
                  width={400}
                  height={250}
                  className="object-cover rounded-xl aspect-video"
                  data-ai-hint={imageHint}
                />
              </div>
            )}
            <CardContent className={cn('p-3 text-sm', isUser ? 'text-primary-foreground' : 'text-foreground')}>
              <p className="whitespace-pre-wrap">{content}</p>
            </CardContent>
          </>
        )}
      </Card>
      {isUser && (
        <Avatar className="w-8 h-8 border shrink-0">
          <AvatarFallback>
            <User className="w-5 h-5" />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
