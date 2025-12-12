'use client';

import {
  SidebarHeader,
  SidebarContent as UiSidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { MessageSquarePlus, Cat, Settings } from 'lucide-react';
import type { Chat } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import { ThemeSettings } from './theme-settings';
import { useState, useEffect } from 'react';

interface SidebarContentProps {
  chats: Chat[];
  activeChatId: string | null;
  onNewChat: () => void;
  onSelectChat: (id: string) => void;
}

export function SidebarContent({ chats, activeChatId, onNewChat, onSelectChat }: SidebarContentProps) {
  const sortedChats = [...chats].sort((a, b) => b.createdAt - a.createdAt);
  const [isThemeSettingsOpen, setIsThemeSettingsOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center justify-between p-2">
          <div className="flex items-center gap-2">
            <Cat className="text-primary"/>
            <h1 className="text-xl font-headline font-semibold">kitten chat</h1>
          </div>
          <div className="flex items-center">
            <ThemeSettings open={isThemeSettingsOpen} onOpenChange={setIsThemeSettingsOpen} />
            <Button variant="ghost" size="icon" onClick={onNewChat} aria-label="New Chat">
              <MessageSquarePlus />
            </Button>
          </div>
        </div>
      </SidebarHeader>
      <UiSidebarContent>
        <SidebarMenu>
          {isClient && sortedChats.map(chat => (
            <SidebarMenuItem key={chat.id}>
              <SidebarMenuButton
                onClick={() => onSelectChat(chat.id)}
                isActive={chat.id === activeChatId}
                className="flex-col items-start h-auto py-2"
                tooltip={chat.title}
              >
                <span className="w-full truncate">{chat.title}</span>
                <span className="text-xs text-muted-foreground w-full">
                  {formatDistanceToNow(new Date(chat.createdAt), { addSuffix: true })}
                </span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </UiSidebarContent>
    </>
  );
}
