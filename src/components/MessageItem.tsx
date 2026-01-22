import { User, Bot, Copy } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { Message } from '../types/chat';

interface MessageItemProps {
  message: Message;
  index: number;
}

export default function MessageItem({ message, index }: MessageItemProps) {
  const isUser = message.role === 'user';
  
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div 
      className={`flex gap-5 opacity-0 animate-enter ${isUser ? 'flex-row-reverse' : ''}`}
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      {/* Avatar */}
      <div className={`w-8 h-8 flex items-center justify-center rounded-lg shrink-0 border shadow-sm transition-colors duration-300 ${
        isUser 
          ? 'bg-white text-black border-white' 
          : 'bg-zinc-900 text-zinc-400 border-zinc-800'
      }`}>
        {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
      </div>

      {/* Content Bubble */}
      <div className={`flex-1 max-w-2xl overflow-hidden ${isUser ? 'text-right' : 'text-left'}`}>
        <div className="flex items-center gap-2 mb-1.5 opacity-60">
           <span className={`text-[11px] font-medium tracking-wide uppercase ${isUser ? 'ml-auto' : ''}`}>
             {isUser ? 'You' : 'Assistant'}
           </span>
        </div>

        {isUser ? (
          <div className="inline-block px-5 py-3 bg-zinc-800 text-zinc-100 rounded-2xl rounded-tr-sm text-sm leading-relaxed shadow-md transition-all duration-300 hover:bg-zinc-700 text-left">
            {message.content}
          </div>
        ) : (
          <div className="prose prose-invert prose-zinc prose-sm max-w-none leading-7 transition-all duration-300">
            <ReactMarkdown 
              remarkPlugins={[remarkGfm]}
              components={{
                code({ inline, className, children, ...props }: any) {
                  const match = /language-(\w+)/.exec(className || '');
                  return !inline ? (
                    <div className="my-4 border border-zinc-800/60 rounded-xl overflow-hidden bg-zinc-950/50 shadow-sm group">
                      <div className="flex justify-between items-center bg-zinc-900/30 px-4 py-2 border-b border-zinc-800/60">
                         <span className="text-xs text-zinc-500 font-mono">{match?.[1] || 'text'}</span>
                         <button 
                           onClick={() => copyToClipboard(String(children))} 
                           className="text-zinc-500 hover:text-zinc-200 opacity-0 group-hover:opacity-100 transition-all duration-200"
                         >
                           <Copy className="w-3.5 h-3.5" />
                         </button>
                      </div>
                      <code className="block p-4 font-mono text-xs overflow-x-auto text-zinc-300" {...props}>
                        {children}
                      </code>
                    </div>
                  ) : (
                    <code className="bg-zinc-800/80 px-1.5 py-0.5 rounded text-zinc-200 font-mono text-[0.85em] border border-zinc-700/50" {...props}>
                      {children}
                    </code>
                  );
                }
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
}