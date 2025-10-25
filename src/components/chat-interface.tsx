'use client';

import { getAiResponse } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ArrowUp, Loader2, Sparkles, Trash2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ChatMessage, type Message } from './chat-message';

const exampleQueries = [
  'Apa perkembangan terbaru dalam politik Indonesia?',
  'Ceritakan fakta tentang Candi Borobudur.',
  'Rangkum berita tentang ibu kota baru Indonesia.',
  'Apa itu Rendang?',
];

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const initialMessage: Message = {
    role: 'assistant',
    content: "Halo! Saya Bahlih AI. Apa yang bisa saya bantu untuk Anda pelajari tentang Indonesia hari ini?",
  };

  useEffect(() => {
    try {
      const storedMessages = localStorage.getItem('chatHistory');
      if (storedMessages) {
        setMessages(JSON.parse(storedMessages));
      } else {
        setMessages([initialMessage]);
      }
    } catch (error) {
      console.error("Gagal memuat riwayat obrolan:", error);
      setMessages([initialMessage]);
    }
  }, []);

  useEffect(() => {
    // Hindari menyimpan pesan awal jika tidak ada interaksi
    if (messages.length > 1) {
      try {
        localStorage.setItem('chatHistory', JSON.stringify(messages));
      } catch (error) {
        console.error("Gagal menyimpan riwayat obrolan:", error);
      }
    }
  }, [messages]);

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            setTimeout(() => {
              viewport.scrollTop = viewport.scrollHeight;
            }, 0);
        }
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);
  
  const handleQuery = async (query: string) => {
    if (isLoading) return;

    const userMessage: Message = { role: 'user', content: query };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    const aiResponse = await getAiResponse(userMessage.content);
    
    setMessages((prev) => [...prev, { role: 'assistant', ...aiResponse }]);
    setIsLoading(false);
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedInput = input.trim();
    if (!trimmedInput) return;
    
    setInput('');
    await handleQuery(trimmedInput);
  };

  const handleClearChat = () => {
    setMessages([initialMessage]);
    try {
      localStorage.removeItem('chatHistory');
    } catch (error) {
      console.error("Gagal menghapus riwayat obrolan:", error);
    }
  };
  
  return (
    <div className="relative flex flex-col h-full">
      <ScrollArea className="flex-1" ref={scrollAreaRef}>
        <div className="p-4 space-y-6 sm:p-6">
          {messages.map((message, index) => (
            <ChatMessage key={index} message={message} />
          ))}
          {isLoading && (
            <ChatMessage message={{ role: 'assistant', content: '...' }} isLoading={true} />
          )}
        </div>
      </ScrollArea>
      
      <div className="p-4 border-t bg-background">
        {messages.length <= 1 && !isLoading && (
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-3 text-sm font-medium text-muted-foreground">
                <Sparkles className="w-4 h-4 text-accent" />
                <span>Atau coba salah satu dari ini</span>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {exampleQueries.map((query) => (
                    <Button 
                      key={query} 
                      variant="outline" 
                      size="sm"
                      className="justify-start h-auto text-left whitespace-normal text-muted-foreground hover:text-foreground"
                      onClick={() => handleQuery(query)}
                    >
                      {query}
                    </Button>
                ))}
              </div>
            </div>
        )}
        <div className="flex items-center gap-2">
          <form onSubmit={handleSubmit} className="flex items-center flex-1 gap-2">
            <Input
              type="text"
              placeholder="Tanya tentang berita, budaya, sejarah Indonesia..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
              className="flex-1"
              autoFocus
            />
            <Button type="submit" size="icon" disabled={isLoading || !input.trim()} aria-label="Send message">
              <ArrowUp className="w-5 h-5" />
            </Button>
          </form>
          {messages.length > 1 && (
            <Button
              variant="outline"
              size="icon"
              onClick={handleClearChat}
              disabled={isLoading}
              aria-label="Hapus obrolan"
            >
              <Trash2 className="w-5 h-5" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
