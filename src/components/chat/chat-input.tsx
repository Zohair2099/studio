'use client';

import React, { useRef } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { ArrowUp } from 'lucide-react';

const formSchema = z.object({
  prompt: z.string().min(1, 'Message cannot be empty.'),
});

type FormValues = z.infer<typeof formSchema>;

interface ChatInputProps {
  onSendMessage: (prompt: string) => void;
  isGenerating: boolean;
}

export function ChatInput({ onSendMessage, isGenerating }: ChatInputProps) {
  const { register, handleSubmit, reset, formState, watch } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { prompt: '' },
  });
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    onSendMessage(data.prompt);
    reset();
    if(textareaRef.current) {
        textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(onSubmit)();
    }
  };
  
  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    e.target.style.height = 'auto';
    const scrollHeight = e.target.scrollHeight;
    const maxHeight = 200; // Corresponds to max-h-[200px]
    e.target.style.height = `${Math.min(scrollHeight, maxHeight)}px`;
  };

  const promptValue = watch('prompt');

  return (
    <div className="p-4 bg-background/50 border-t">
      <form onSubmit={handleSubmit(onSubmit)} className="relative flex items-end gap-2">
        <Textarea
          {...register('prompt')}
          ref={textareaRef}
          rows={1}
          placeholder="Message Kitten..."
          className="flex-1 resize-none pr-12 text-base max-h-[200px]"
          onKeyDown={handleKeyDown}
          onInput={handleInput}
          disabled={isGenerating}
          aria-label="Chat input"
        />
        <Button
          type="submit"
          size="icon"
          className="absolute bottom-2 right-2 h-8 w-8"
          disabled={isGenerating || !promptValue.trim()}
          aria-label="Send message"
        >
          <ArrowUp className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
}
