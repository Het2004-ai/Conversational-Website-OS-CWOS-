import { useEffect, useRef } from 'react';
import { Trash2, Download } from 'lucide-react';
import { useCWOSStore } from '../../store/useCWOSStore';
import { detectIntent, simulateTypingDelay } from '../../engine/intentEngine';
import MessageBubble from '../chat/MessageBubble';
import TypingIndicator from '../chat/TypingIndicator';
import ChatInput from '../chat/ChatInput';

export default function ChatView() {
  const {
    sessions, activeSessionId, isTyping, suggestionsEnabled,
    addMessage, setTyping, logIntent, createSession,
    setActiveSession, clearSession, customIntents,
  } = useCWOSStore();

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const session = sessions.find((s) => s.id === activeSessionId);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [session?.messages, isTyping]);

  const handleSend = async (text: string) => {
    if (!activeSessionId) return;

    // Add user message
    addMessage(activeSessionId, { role: 'user', content: text });
    setTyping(true);

    // Detect intent
    const result = detectIntent(text, customIntents);
    logIntent(result.intent, text);

    // Simulate AI processing delay
    const delay = simulateTypingDelay(result.response);
    await new Promise((r) => setTimeout(r, delay));

    setTyping(false);

    // Add assistant response
    addMessage(activeSessionId, {
      role: 'assistant',
      content: result.response,
      intent: result.intent,
      dynamicComponent: result.component
        ? { id: Math.random().toString(36).slice(2), type: result.component }
        : undefined,
      suggestions: suggestionsEnabled ? result.suggestions : undefined,
    });
  };

  const handleNewChat = () => {
    const id = createSession();
    setActiveSession(id);
  };

  if (!session) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <button onClick={handleNewChat}
          className="px-6 py-3 rounded-2xl font-bold text-sm text-white transition-all duration-300"
          style={{ background: '#6C63FF', boxShadow: '9px 9px 16px rgb(163,177,198,0.6),-9px -9px 16px rgba(255,255,255,0.5)' }}>
          Start New Conversation
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Chat Header */}
      <div className="px-4 py-3 flex items-center justify-between flex-shrink-0"
        style={{ boxShadow: '0 4px 8px rgb(163,177,198,0.3)' }}>
        <div className="flex items-center gap-3">
          {/* Status indicator */}
          <div className="relative">
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white"
              style={{ background: 'linear-gradient(135deg, #6C63FF, #38B2AC)', boxShadow: '5px 5px 10px rgb(163,177,198,0.6), -5px -5px 10px rgba(255,255,255,0.5)' }}>
              C
            </div>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#38B2AC] border-2 border-[#E0E5EC]" />
          </div>
          <div>
            <p className="font-bold text-sm text-[#3D4852] font-display">CWOS Assistant</p>
            <p className="text-xs text-[#38B2AC] font-medium">● Online · Intent detection active</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => activeSessionId && clearSession(activeSessionId)}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0.5"
            style={{ boxShadow: '5px 5px 10px rgb(163,177,198,0.6), -5px -5px 10px rgba(255,255,255,0.5)' }}
            title="Clear conversation"
          >
            <Trash2 size={14} className="text-[#6B7280]" />
          </button>
          <button
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0.5"
            style={{ boxShadow: '5px 5px 10px rgb(163,177,198,0.6), -5px -5px 10px rgba(255,255,255,0.5)' }}
            title="Export conversation"
          >
            <Download size={14} className="text-[#6B7280]" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4"
        style={{ scrollbarWidth: 'thin' }}>
        {session.messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} onSuggestion={handleSend} />
        ))}

        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="px-4 pb-4 pt-2 flex-shrink-0"
        style={{ boxShadow: '0 -4px 8px rgb(163,177,198,0.2)' }}>
        <ChatInput onSend={handleSend} disabled={isTyping} />
      </div>
    </div>
  );
}
