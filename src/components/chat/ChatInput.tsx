import { useState, useRef, useEffect } from 'react';
import { Send, Mic, MicOff, Sparkles } from 'lucide-react';

interface Props {
  onSend: (text: string) => void;
  disabled?: boolean;
}

const quickPrompts = [
  'Show me pricing',
  'What are your features?',
  'Book a demo',
  'Compare plans',
  'Sign up free',
  'Contact support',
];

export default function ChatInput({ onSend, disabled }: Props) {
  const [value, setValue] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [showPrompts, setShowPrompts] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
    }
  }, [value]);

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue('');
    setShowPrompts(false);
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const toggleVoice = () => {
    setIsListening(!isListening);
    // In production, integrate Web Speech API here
    if (!isListening) {
      setTimeout(() => {
        setIsListening(false);
        setValue('Show me pricing');
      }, 2000);
    }
  };

  return (
    <div className="space-y-2">
      {/* Quick Prompts */}
      {showPrompts && (
        <div className="flex flex-wrap gap-2 animate-slide-in-up">
          {quickPrompts.map((p) => (
            <button
              key={p}
              onClick={() => { onSend(p); setShowPrompts(false); }}
              className="px-3 py-1.5 rounded-2xl text-xs font-medium text-[#6C63FF] transition-all duration-300 hover:-translate-y-0.5"
              style={{ background: '#E0E5EC', boxShadow: '5px 5px 10px rgb(163,177,198,0.6), -5px -5px 10px rgba(255,255,255,0.5)' }}
            >
              {p}
            </button>
          ))}
        </div>
      )}

      {/* Input Row */}
      <div className="flex items-end gap-2">
        {/* Sparkles button */}
        <button
          onClick={() => setShowPrompts(!showPrompts)}
          className="w-11 h-11 flex-shrink-0 rounded-2xl flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0.5"
          style={{
            background: showPrompts ? '#6C63FF' : '#E0E5EC',
            boxShadow: showPrompts
              ? 'inset 4px 4px 8px rgba(0,0,0,0.15)'
              : '6px 6px 12px rgb(163,177,198,0.6), -6px -6px 12px rgba(255,255,255,0.5)',
          }}
          title="Quick prompts"
        >
          <Sparkles size={16} style={{ color: showPrompts ? 'white' : '#6C63FF' }} />
        </button>

        {/* Textarea */}
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            placeholder="Ask me anything… 'Show me pricing', 'Book a demo'…"
            rows={1}
            className="w-full px-4 py-3 pr-12 rounded-2xl text-sm text-[#3D4852] placeholder-[#A0AEC0] bg-[#E0E5EC] outline-none resize-none leading-relaxed transition-all duration-300 focus:ring-2 focus:ring-[#6C63FF] focus:ring-offset-2 focus:ring-offset-[#E0E5EC] disabled:opacity-50"
            style={{ boxShadow: 'inset 8px 8px 16px rgb(163,177,198,0.65), inset -8px -8px 16px rgba(255,255,255,0.55)' }}
          />
        </div>

        {/* Voice button */}
        <button
          onClick={toggleVoice}
          className="w-11 h-11 flex-shrink-0 rounded-2xl flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0.5"
          style={{
            background: isListening ? '#EF4444' : '#E0E5EC',
            boxShadow: isListening
              ? 'inset 4px 4px 8px rgba(0,0,0,0.2), 0 0 0 3px rgba(239,68,68,0.3)'
              : '6px 6px 12px rgb(163,177,198,0.6), -6px -6px 12px rgba(255,255,255,0.5)',
          }}
          title="Voice input"
        >
          {isListening
            ? <MicOff size={16} className="text-white animate-pulse" />
            : <Mic size={16} className="text-[#6B7280]" />
          }
        </button>

        {/* Send button */}
        <button
          onClick={handleSend}
          disabled={!value.trim() || disabled}
          className="w-11 h-11 flex-shrink-0 rounded-2xl flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0.5 disabled:opacity-40"
          style={{
            background: value.trim() ? '#6C63FF' : '#E0E5EC',
            boxShadow: value.trim()
              ? '6px 6px 12px rgb(163,177,198,0.5), -6px -6px 12px rgba(255,255,255,0.4)'
              : 'inset 4px 4px 8px rgb(163,177,198,0.55), inset -4px -4px 8px rgba(255,255,255,0.45)',
          }}
          title="Send message"
        >
          <Send size={16} style={{ color: value.trim() ? 'white' : '#A0AEC0' }} />
        </button>
      </div>

      <p className="text-[10px] text-center text-[#A0AEC0]">
        Press <kbd className="px-1 py-0.5 rounded text-[9px]" style={{ boxShadow: '2px 2px 4px rgb(163,177,198,0.5),-2px -2px 4px rgba(255,255,255,0.4)' }}>Enter</kbd> to send · <kbd className="px-1 py-0.5 rounded text-[9px]" style={{ boxShadow: '2px 2px 4px rgb(163,177,198,0.5),-2px -2px 4px rgba(255,255,255,0.4)' }}>Shift+Enter</kbd> for new line
      </p>
    </div>
  );
}
