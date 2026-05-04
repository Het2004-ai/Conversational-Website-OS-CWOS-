import type { Message } from '../../store/useCWOSStore';
import DynamicRenderer from '../dynamic/DynamicRenderer';

interface Props {
  message: Message;
  onSuggestion: (text: string) => void;
}

// Simple markdown-like renderer
function renderContent(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-bold text-[#3D4852]">{part.slice(2, -2)}</strong>;
    }
    // Handle newlines
    return part.split('\n').map((line, j) => (
      <span key={`${i}-${j}`}>
        {j > 0 && <br />}
        {line}
      </span>
    ));
  });
}

export default function MessageBubble({ message, onSuggestion }: Props) {
  const isUser = message.role === 'user';

  if (isUser) {
    return (
      <div className="flex justify-end message-enter">
        <div
          className="max-w-[80%] px-4 py-3 rounded-[20px] rounded-br-md"
          style={{
            background: '#6C63FF',
            boxShadow: '6px 6px 12px rgb(163,177,198,0.6), -6px -6px 12px rgba(255,255,255,0.5)',
          }}
        >
          <p className="text-sm text-white leading-relaxed">{message.content}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-2 message-enter">
      {/* Avatar */}
      <div
        className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-bold text-white mt-1"
        style={{
          background: 'linear-gradient(135deg, #6C63FF, #38B2AC)',
          boxShadow: '5px 5px 10px rgb(163,177,198,0.6), -5px -5px 10px rgba(255,255,255,0.5)',
        }}
      >
        C
      </div>

      <div className="flex-1 min-w-0 space-y-2">
        {/* Text bubble */}
        <div
          className="inline-block px-4 py-3 rounded-[20px] rounded-tl-md max-w-full"
          style={{
            background: '#E0E5EC',
            boxShadow: '6px 6px 12px rgb(163,177,198,0.6), -6px -6px 12px rgba(255,255,255,0.5)',
          }}
        >
          <p className="text-sm text-[#3D4852] leading-relaxed">{renderContent(message.content)}</p>
        </div>

        {/* Dynamic Component */}
        {message.dynamicComponent && (
          <div className="w-full">
            <DynamicRenderer component={message.dynamicComponent} />
          </div>
        )}

        {/* Suggestion chips */}
        {message.suggestions && message.suggestions.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {message.suggestions.map((s) => (
              <button
                key={s}
                onClick={() => onSuggestion(s)}
                className="px-3 py-1.5 rounded-2xl text-xs font-medium text-[#6C63FF] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0.5"
                style={{
                  background: '#E0E5EC',
                  boxShadow: '5px 5px 10px rgb(163,177,198,0.6), -5px -5px 10px rgba(255,255,255,0.5)',
                }}
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Timestamp */}
        <p className="text-[10px] text-[#A0AEC0] pl-1">
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </div>
  );
}
