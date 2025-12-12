import { Cat } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface WelcomeProps {
    onNewChat: () => void;
}

export function Welcome({ onNewChat }: WelcomeProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-4">
      <div className="flex flex-col items-center gap-4">
        <div className="p-4 bg-primary/10 rounded-full">
            <Cat size={64} className="text-primary" />
        </div>
        <h1 className="text-4xl font-headline font-bold text-primary">
          kitten chat
        </h1>
        <p className="max-w-md text-muted-foreground">
          Start a conversation with Kitten, your witty and helpful AI assistant.
          Click the button below to begin.
        </p>
        <Button onClick={onNewChat} size="lg">
          Start New Chat
        </Button>
      </div>
    </div>
  );
}
