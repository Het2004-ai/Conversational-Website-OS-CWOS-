import { MessageSquare, Zap, Brain, BarChart3, Puzzle, Globe, Mic, Sparkles } from 'lucide-react';

const features = [
  { icon: MessageSquare, title: 'Conversational UI', desc: 'Chat-first interface that understands natural language instantly.', color: '#6C63FF' },
  { icon: Brain, title: 'Intent Detection', desc: 'AI-powered engine maps user intent to actions in milliseconds.', color: '#38B2AC' },
  { icon: Zap, title: 'Dynamic Rendering', desc: 'Pages, forms, and UI generate on-demand based on intent.', color: '#F59E0B' },
  { icon: BarChart3, title: 'Deep Analytics', desc: 'Real-time insights into conversations, intents, and conversions.', color: '#EF4444' },
  { icon: Mic, title: 'Voice Input', desc: 'Speak naturally — CWOS listens and responds intelligently.', color: '#8B84FF' },
  { icon: Globe, title: 'Multi-language', desc: 'Supports 40+ languages out of the box for global reach.', color: '#38B2AC' },
  { icon: Puzzle, title: 'Plugin System', desc: 'Extend CWOS with 100+ ready-made plugins and integrations.', color: '#6C63FF' },
  { icon: Sparkles, title: 'AI-Generated UI', desc: 'Layouts adapt and evolve based on user behavior patterns.', color: '#F59E0B' },
];

export default function FeatureGrid() {
  return (
    <div className="w-full dynamic-card-enter">
      <div className="grid grid-cols-2 gap-3">
        {features.map((f) => {
          const Icon = f.icon;
          return (
            <div
              key={f.title}
              className="rounded-[20px] p-4 transition-all duration-300 hover:-translate-y-0.5 group"
              style={{ background: '#E0E5EC', boxShadow: '7px 7px 14px rgb(163,177,198,0.6), -7px -7px 14px rgba(255,255,255,0.5)' }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center mb-2"
                style={{ boxShadow: 'inset 6px 6px 10px rgb(163,177,198,0.6), inset -6px -6px 10px rgba(255,255,255,0.5)' }}
              >
                <Icon size={16} style={{ color: f.color }} />
              </div>
              <p className="font-bold text-[#3D4852] font-display text-xs mb-1">{f.title}</p>
              <p className="text-xs text-[#6B7280] leading-snug">{f.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
