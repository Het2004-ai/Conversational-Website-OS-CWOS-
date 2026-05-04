import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  { q: 'What is CWOS?', a: 'CWOS (Conversational Website OS) is a next-generation platform that transforms static websites into intelligent, conversational experiences. Users interact via natural language instead of traditional navigation.' },
  { q: 'Do I need coding skills?', a: 'Not at all! CWOS has a no-code admin panel where you can define intents, responses, and UI templates. Tech-savvy users can extend via our API.' },
  { q: 'How does intent detection work?', a: 'Our AI engine analyzes user messages in real-time to detect intent (e.g., "pricing", "demo", "support") and maps them to the appropriate dynamic UI component automatically.' },
  { q: 'What languages are supported?', a: 'CWOS supports 40+ languages out of the box, with auto-detection and response in the user\'s preferred language.' },
  { q: 'Can I use my own AI model?', a: 'Yes! Enterprise plans support custom AI model integration via our API. You can plug in OpenAI, Anthropic, or your own fine-tuned model.' },
  { q: 'Is there a free trial?', a: 'Absolutely! Every plan comes with a 14-day free trial, no credit card required. You get full access to all Pro features during the trial.' },
];

export default function HelpFAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="w-full space-y-2 dynamic-card-enter">
      <p className="font-bold text-sm text-[#3D4852] font-display mb-1">❓ Frequently Asked Questions</p>
      {faqs.map((faq, i) => (
        <div key={i} className="rounded-[18px] overflow-hidden transition-all duration-300"
          style={{ background: '#E0E5EC', boxShadow: open === i ? 'inset 6px 6px 10px rgb(163,177,198,0.6), inset -6px -6px 10px rgba(255,255,255,0.5)' : '6px 6px 12px rgb(163,177,198,0.6), -6px -6px 12px rgba(255,255,255,0.5)' }}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between px-4 py-3 text-left transition-all duration-300"
          >
            <p className="font-bold text-xs text-[#3D4852] pr-2">{faq.q}</p>
            <ChevronDown size={14} className="text-[#6C63FF] flex-shrink-0 transition-transform duration-300" style={{ transform: open === i ? 'rotate(180deg)' : 'rotate(0deg)' }} />
          </button>
          {open === i && (
            <div className="px-4 pb-3 animate-fade-in">
              <p className="text-xs text-[#6B7280] leading-relaxed">{faq.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
