export default function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 message-enter">
      {/* Avatar */}
      <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-bold text-white"
        style={{
          background: 'linear-gradient(135deg, #6C63FF, #38B2AC)',
          boxShadow: '5px 5px 10px rgb(163,177,198,0.6), -5px -5px 10px rgba(255,255,255,0.5)',
        }}>
        C
      </div>

      {/* Bubble */}
      <div className="px-4 py-3 rounded-[20px] rounded-bl-md"
        style={{
          background: '#E0E5EC',
          boxShadow: '6px 6px 12px rgb(163,177,198,0.6), -6px -6px 12px rgba(255,255,255,0.5)',
        }}>
        <div className="flex gap-1.5 items-center h-4">
          <div className="w-2 h-2 rounded-full bg-[#6C63FF] typing-dot-1" />
          <div className="w-2 h-2 rounded-full bg-[#6C63FF] typing-dot-2" />
          <div className="w-2 h-2 rounded-full bg-[#6C63FF] typing-dot-3" />
        </div>
      </div>
    </div>
  );
}
