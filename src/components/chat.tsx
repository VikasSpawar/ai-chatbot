import { useRef, useEffect, useCallback } from 'react';
import { Bot } from 'lucide-react';
import { useChat } from '../hooks/useChat';

// Components
import ChatHeader from './ChatHeader';
import MessageItem from './MessageItem';
import ChatInput from './ChatInput';
import ThinkingIndicator from './ThinkingIndicator';
import ChatError from './ChatError';

export default function Chat() {
  const { messages, isLoading, error, sendMessage, clearChat } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Smooth scroll logic
  const scrollToBottom = useCallback(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(scrollToBottom, 100);
    return () => clearTimeout(timeoutId);
  }, [messages, isLoading, scrollToBottom]);

  return (
    <div className="h-screen flex flex-col bg-zinc-950 text-zinc-200 font-sans selection:bg-zinc-800 selection:text-white overflow-hidden">
      
      <ChatHeader 
        isLoading={isLoading} 
        hasMessages={messages.length > 0} 
        onClear={clearChat} 
      />

      <div 
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto w-full scrollbar-minimal scroll-smooth"
      >
        <div className="max-w-3xl mx-auto px-6 py-8 pb-4">
          
          {/* Empty State */}
          {messages.length === 0 && !isLoading && (
            <div className="h-[60vh] flex flex-col items-center justify-center animate-enter">
              <div className="w-16 h-16 bg-zinc-900 rounded-2xl flex items-center justify-center mb-6 border border-zinc-800 shadow-xl shadow-black/20">
                <Bot className="w-8 h-8 text-zinc-500" />
              </div>
              <p className="text-zinc-500 text-sm font-medium">Start a new conversation</p>
            </div>
          )}

          {/* Message List */}
          <div className="space-y-8">
            {messages.map((message, index) => (
              <MessageItem key={message.id} message={message} index={index} />
            ))}
            
            {isLoading && <ThinkingIndicator />}
            {error && <ChatError error={error} />}
            
            {/* Scroll Anchor */}
            <div ref={messagesEndRef} className="h-4" />
          </div>
        </div>
      </div>

      <ChatInput isLoading={isLoading} onSend={sendMessage} />
    </div>
  );
}