AI Chatbot
Clean, responsive chat interface powered by Google Gemini Flash Lite model.

✨ Features
Real-time streaming responses from Gemini Flash Lite

Message persistence using localStorage

Copy messages to clipboard

Clear entire chat history

Animated typing indicator

Smooth entrance animations

Fully responsive (mobile + desktop)

Enter key to send messages

Comprehensive error handling

🛠 Tech Stack
text
Frontend: React 18 + TypeScript + Vite + Tailwind CSS
AI Backend: Google Gemini Flash Lite API (gemini-2.0-flash-lite)
Icons: Lucide React
Markdown: ReactMarkdown + remark-gfm
Persistence: localStorage API
📁 File Structure
text
src/
├── components/
│   ├── Chat.tsx              # Main orchestrator
│   ├── ChatError.tsx         # Error boundary
│   ├── ChatHeader.tsx        # Header + status
│   ├── ChatInput.tsx         # Input form
│   ├── MessageItem.tsx       # Individual messages
│   └── ThinkingIndicator.tsx # Typing animation
├── hooks/
│   └── useChat.ts            # Gemini Flash Lite + state
├── types/
│   └── chat.ts               # TypeScript interfaces
└── App.tsx                   # Root component
🚀 Quick Start
Clone & Install

bash
git clone <your-repo-url>
cd ai-chatbot
npm install
Setup Environment

bash
cp .env.example .env
Add Gemini API Key

text
VITE_GEMINI_API_KEY=your_api_key_here
Get free key: Google AI Studio

Run Development Server

bash
npm run dev
📱 Screenshots
Desktop	Mobile
🎮 Usage
Type message → Press Enter or Send button

Watch live streaming → Flash Lite response streams token-by-token

Copy messages → Hover → Click copy icon

Clear chat → Click trash button

Persistence → Refresh page, messages remain

🔧 Scripts
bash
npm run dev     # Development server (localhost:5173)
npm run build   # Production build
npm run preview # Preview production build
🎨 Design System
Colors: Slate-900 base, Blue-500 accents

Typography: System fonts, clean hierarchy

Animations: Tailwind animate-* utilities

Spacing: Consistent 4px scale

Shadows: Subtle depth on interaction

✅ Assignment Requirements
 Working chat interface

 Real-time AI responses (Gemini Flash Lite)

 Responsive design

 Clean, modular TypeScript code

 Bonus: Streaming responses

 Bonus: Message persistence

 Bonus: Copy functionality

 Bonus: Clear chat

 Bonus: Typing indicator

🔒 Notes
Uses Gemini 2.0 Flash Lite for fast, cost-effective responses

API key stored securely in .env

Client-side only (no backend required)

localStorage scoped to domain

Strict TypeScript throughout

📈 Production Ready
Optimized for production deployment

Code splitting enabled

Mobile-first responsive design

Lighthouse optimized