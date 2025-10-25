import { ChatInterface } from '@/components/chat-interface';
import { Logo } from '@/components/icons';

export default function Home() {
  return (
    <div className="flex flex-col h-screen bg-background">
      <header className="flex items-center justify-center p-4 border-b shrink-0">
        <Logo className="w-8 h-8 text-primary" />
        <h1 className="ml-3 text-2xl font-semibold tracking-tight text-foreground">
          Bahlih AI
        </h1>
      </header>
      <main className="flex-1 overflow-hidden">
        <ChatInterface />
      </main>
    </div>
  );
}
