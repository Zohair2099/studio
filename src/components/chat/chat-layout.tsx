'use client';

import React, { useState, useEffect } from 'react';
import { SidebarProvider, Sidebar, SidebarInset, useSidebar } from '@/components/ui/sidebar';
import { SidebarContent } from './sidebar-content';
import { ChatConversation } from './chat-conversation';
import { ChatInput } from './chat-input';
import { Welcome } from './welcome';
import type { Chat, Message } from '@/lib/types';
import { useLocalStorage } from '@/lib/hooks/use-local-storage';
import { generateChatResponse } from '@/ai/flows/generate-chat-response';
import { generateChatTitle } from '@/ai/flows/generate-chat-title';
import { useToast } from '@/hooks/use-toast';

export function ChatLayout() {
  const [chats, setChats] = useLocalStorage<Chat[]>('chats', []);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const activeChat = chats.find(chat => chat.id === activeChatId);

  const handleNewChat = () => {
    const newChat: Chat = {
      id: crypto.randomUUID(),
      title: 'New Chat',
      createdAt: Date.now(),
      messages: [],
    };
    setChats([newChat, ...chats]);
    setActiveChatId(newChat.id);
  };

  const handleSelectChat = (chatId: string) => {
    setActiveChatId(chatId);
  };

  const handleSendMessage = async (prompt: string) => {
    if (!activeChat) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: prompt,
    };

    const updatedMessages = [...activeChat.messages, userMessage];
    const updatedChat = { ...activeChat, messages: updatedMessages };

    const updatedChats = chats.map(chat =>
      chat.id === activeChatId ? updatedChat : chat
    );
    setChats(updatedChats);
    setIsGenerating(true);

    try {
      const { response } = await generateChatResponse({ messages: updatedMessages.map(({role, content}) => ({role, content})) });
      
      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: response,
      };

      const finalMessages = [...updatedMessages, assistantMessage];
      const finalChat = { ...updatedChat, messages: finalMessages };
      
      let finalChats = chats.map(chat =>
        chat.id === activeChatId ? finalChat : chat
      );

      // Generate title for new chats
      if (finalMessages.length === 2) {
        const { title } = await generateChatTitle({ messages: finalMessages.map(m => m.content) });
        const titledChat = { ...finalChat, title };
        finalChats = finalChats.map(chat =>
          chat.id === activeChatId ? titledChat : chat
        );
      }
      
      setChats(finalChats);

    } catch (error) {
      console.error("Error generating response:", error);
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: "There was a problem getting a response from the AI.",
      });
      // Revert user message on error
       const revertedMessages = activeChat.messages;
       const revertedChat = { ...activeChat, messages: revertedMessages };
       const revertedChats = chats.map(chat =>
         chat.id === activeChatId ? revertedChat : chat
       );
       setChats(revertedChats);
    } finally {
      setIsGenerating(false);
    }
  };
  
  // Automatically select the first chat on load if none is active
  useEffect(() => {
    if (!activeChatId && chats.length > 0) {
      setActiveChatId(chats[0].id);
    }
  }, [chats, activeChatId]);


  return (
    <SidebarProvider defaultOpen>
        <div className="flex min-h-screen">
            <Sidebar className="w-[var(--sidebar-width)]" collapsible="icon">
                <SidebarContent
                    chats={chats}
                    activeChatId={activeChatId}
                    onNewChat={handleNewChat}
                    onSelectChat={handleSelectChat}
                />
            </Sidebar>
            <SidebarInset className="flex-1 flex flex-col h-screen">
                {activeChat ? (
                <div className="flex flex-col h-full">
                    <ChatConversation 
                        messages={activeChat.messages}
                        isGenerating={isGenerating}
                    />
                    <ChatInput 
                        onSendMessage={handleSendMessage}
                        isGenerating={isGenerating}
                    />
                </div>
                ) : (
                <Welcome onNewChat={handleNewChat}/>
                )}
            </SidebarInset>
        </div>
    </SidebarProvider>
  );
}
