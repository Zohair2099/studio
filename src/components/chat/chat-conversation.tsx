'use client';

import React, { useEffect, useRef } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import type { Message } from '@/lib/types';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Loader2 } from 'lucide-react';

interface ChatConversationProps {
  messages: Message[];
  isGenerating: boolean;
}

const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar');
const aiAvatar = PlaceHolderImages.find(img => img.id === 'ai-avatar');

export function ChatConversation({ messages, isGenerating }: ChatConversationProps) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isGenerating]);

  return (
    <ScrollArea className="flex-1" ref={scrollAreaRef}>
      <div className="p-4 md:p-6 space-y-6">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        {isGenerating && <LoadingMessage />}
        <div ref={endOfMessagesRef} />
      </div>
    </ScrollArea>
  );
}

function ChatMessage({ message }: { message: Message }) {
  const isUser = message.role === 'user';
  const avatar = isUser ? userAvatar : aiAvatar;

  return (
    <div className={cn('flex items-start gap-4', isUser && 'justify-end')}>
      {!isUser && (
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarImage src={avatar?.imageUrl} alt={avatar?.description} data-ai-hint={avatar?.imageHint} />
          <AvatarFallback>{isUser ? 'U' : 'AI'}</AvatarFallback>
        </Avatar>
      )}
      <Card className={cn(
        'max-w-[75%] rounded-2xl p-0', 
        isUser ? 'bg-primary text-primary-foreground rounded-br-none' : 'bg-card rounded-bl-none'
      )}>
        <CardContent className="p-3 text-sm">
          <p>{message.content}</p>
        </CardContent>
      </Card>
      {isUser && (
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarImage src={avatar?.imageUrl} alt={avatar?.description} data-ai-hint={avatar?.imageHint} />
          <AvatarFallback>{isUser ? 'U' : 'AI'}</AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}

function LoadingMessage() {
  const avatar = aiAvatar;
  return (
    <div className="flex items-start gap-4">
      <Avatar className="h-8 w-8 shrink-0">
        <AvatarImage src={avatar?.imageUrl} alt={avatar?.description} data-ai-hint={avatar?.imageHint} />
        <AvatarFallback>AI</AvatarFallback>
      </Avatar>
      <Card className="max-w-[75%] rounded-2xl p-0 bg-card rounded-bl-none">
        <CardContent className="p-3 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Kitten is thinking...</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
