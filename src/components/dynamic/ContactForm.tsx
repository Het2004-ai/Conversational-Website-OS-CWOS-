import { useState } from 'react';
import { MessageCircle, Mail, Phone, CheckCircle } from 'lucide-react';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  if (success) {
    return (
      <div className="w-full rounded-[24px] p-6 text-center dynamic-card-enter"
        style={{ background: '#E0E5EC', boxShadow: '9px 9px 16px rgb(163,177,198,0.6), -9px -9px 16px rgba(255,255,255,0.5)' }}>
        <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3"
          style={{ boxShadow: 'inset 6px 6px 10px rgb(163,177,198,0.6), inset -6px -6px 10px rgba(255,255,255,0.5)' }}>
          <CheckCircle size={28} className="text-[#38B2AC]" />
        </div>
        <h3 className="font-extrabold text-lg text-[#3D4852] font-display mb-1">Message Sent! ✉️</h3>
        <p className="text-sm text-[#6B7280]">We'll respond to <strong>{email}</strong> within 2 hours.</p>
      </div>
    );
  }

  return (
    <div className="w-full rounded-[24px] p-5 dynamic-card-enter space-y-3"
      style={{ background: '#E0E5EC', boxShadow: '9px 9px 16px rgb(163,177,198,0.6), -9px -9px 16px rgba(255,255,255,0.5)' }}>
      <p className="font-bold text-sm text-[#3D4852] font-display">💬 Contact Support</p>
      
      {/* Quick options */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { icon: MessageCircle, label: 'Live Chat', sub: 'Online now' },
          { icon: Mail, label: 'Email', sub: '2h response' },
          { icon: Phone, label: 'Call', sub: 'Mon–Fri 9–5' },
        ].map(({ icon: Icon, label, sub }) => (
          <button key={label}
            className="flex flex-col items-center py-2.5 rounded-2xl transition-all duration-300 active:translate-y-0.5"
            style={{ boxShadow: 'inset 4px 4px 8px rgb(163,177,198,0.55), inset -4px -4px 8px rgba(255,255,255,0.45)' }}>
            <Icon size={16} className="text-[#6C63FF] mb-1" />
            <p className="text-xs font-bold text-[#3D4852]">{label}</p>
            <p className="text-[10px] text-[#38B2AC]">{sub}</p>
          </button>
        ))}
      </div>

      <div className="text-xs text-center text-[#6B7280]">— or send a message —</div>

      <input type="text" placeholder="Your name" value={name} onChange={e => setName(e.target.value)}
        className="w-full px-4 py-2.5 rounded-2xl text-sm text-[#3D4852] placeholder-[#A0AEC0] bg-[#E0E5EC] outline-none focus:ring-2 focus:ring-[#6C63FF] focus:ring-offset-2 focus:ring-offset-[#E0E5EC] transition-all duration-300"
        style={{ boxShadow: 'inset 6px 6px 10px rgb(163,177,198,0.6), inset -6px -6px 10px rgba(255,255,255,0.5)' }}
      />
      <input type="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)}
        className="w-full px-4 py-2.5 rounded-2xl text-sm text-[#3D4852] placeholder-[#A0AEC0] bg-[#E0E5EC] outline-none focus:ring-2 focus:ring-[#6C63FF] focus:ring-offset-2 focus:ring-offset-[#E0E5EC] transition-all duration-300"
        style={{ boxShadow: 'inset 6px 6px 10px rgb(163,177,198,0.6), inset -6px -6px 10px rgba(255,255,255,0.5)' }}
      />
      <textarea placeholder="How can we help?" value={message} onChange={e => setMessage(e.target.value)} rows={3}
        className="w-full px-4 py-2.5 rounded-2xl text-sm text-[#3D4852] placeholder-[#A0AEC0] bg-[#E0E5EC] outline-none focus:ring-2 focus:ring-[#6C63FF] focus:ring-offset-2 focus:ring-offset-[#E0E5EC] resize-none transition-all duration-300"
        style={{ boxShadow: 'inset 6px 6px 10px rgb(163,177,198,0.6), inset -6px -6px 10px rgba(255,255,255,0.5)' }}
      />
      <button disabled={!name || !email || !message} onClick={() => setSuccess(true)}
        className="w-full py-3 rounded-2xl font-bold text-sm text-white transition-all duration-300 disabled:opacity-40 active:translate-y-0.5"
        style={{ background: '#6C63FF', boxShadow: '6px 6px 12px rgb(163,177,198,0.5), -6px -6px 12px rgba(255,255,255,0.4)' }}>
        Send Message
      </button>
    </div>
  );
}
