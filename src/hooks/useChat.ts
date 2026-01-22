import { useState, useCallback, useEffect } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import type { Message } from '../types/chat';

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load from localStorage on mount (BONUS)
  useEffect(() => {
    const saved = localStorage.getItem('ai-chat-messages');
    if (saved) {
      setMessages(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage (BONUS)
  useEffect(() => {
    localStorage.setItem('ai-chat-messages', JSON.stringify(messages));
  }, [messages]);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || !import.meta.env.VITE_GEMINI_API_KEY) {
      setError('Please add your Gemini API key to .env');
      return;
    }

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY!);
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-lite" });
      
      const result = await model.generateContentStream(text);
      
      const aiMessage: Message = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: '',
        timestamp: Date.now(),
      };
      
      setMessages(prev => [...prev, aiMessage]);

      for await (const chunk of result.stream) {
        const content = chunk.text();
        setMessages(prev => prev.map(msg => 
          msg.id === aiMessage.id 
            ? { ...msg, content: msg.content + content }
            : msg
        ));
      }
    } catch (err: any) {
      setError(`AI Error: ${err.message || 'Please check your API key'}`);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearChat = () => setMessages([]);

  return { messages, isLoading, error, sendMessage, clearChat };
}
