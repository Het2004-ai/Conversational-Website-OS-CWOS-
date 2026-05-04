import { useState } from 'react';
import { Palette, Bell, Globe, Zap } from 'lucide-react';

const Toggle = ({ value, onChange }: { value: boolean; onChange: () => void }) => (
  <button onClick={onChange}
    className="relative w-11 h-6 rounded-full transition-all duration-300"
    style={{ background: value ? '#6C63FF' : '#E0E5EC', boxShadow: 'inset 3px 3px 6px rgb(163,177,198,0.6), inset -3px -3px 6px rgba(255,255,255,0.5)' }}>
    <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-all duration-300 ${value ? 'translate-x-5' : ''}`}
      style={{ boxShadow: '2px 2px 4px rgb(163,177,198,0.6)' }} />
  </button>
);

export default function SettingsPanel() {
  const [notifications, setNotifications] = useState(true);
  const [sound, setSound] = useState(false);
  const [autoSuggest, setAutoSuggest] = useState(true);
  const [voiceInput, setVoiceInput] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const sections = [
    {
      icon: Bell, label: 'Notifications', color: '#6C63FF',
      items: [
        { label: 'Push notifications', sub: 'Get alerts for new conversations', value: notifications, onChange: () => setNotifications(!notifications) },
        { label: 'Sound effects', sub: 'Play sounds on messages', value: sound, onChange: () => setSound(!sound) },
      ],
    },
    {
      icon: Zap, label: 'AI Behavior', color: '#38B2AC',
      items: [
        { label: 'Smart suggestions', sub: 'Show follow-up prompt chips', value: autoSuggest, onChange: () => setAutoSuggest(!autoSuggest) },
        { label: 'Voice input', sub: 'Enable microphone for speech', value: voiceInput, onChange: () => setVoiceInput(!voiceInput) },
      ],
    },
    {
      icon: Palette, label: 'Appearance', color: '#F59E0B',
      items: [
        { label: 'Dark mode', sub: 'Switch to dark theme', value: darkMode, onChange: () => setDarkMode(!darkMode) },
      ],
    },
  ];

  return (
    <div className="w-full space-y-3 dynamic-card-enter">
      {sections.map(({ icon: Icon, label, color, items }) => (
        <div key={label} className="rounded-[20px] overflow-hidden"
          style={{ background: '#E0E5EC', boxShadow: '7px 7px 14px rgb(163,177,198,0.6), -7px -7px 14px rgba(255,255,255,0.5)' }}>
          <div className="flex items-center gap-2 px-4 py-3 border-b border-[rgba(163,177,198,0.25)]">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ boxShadow: 'inset 4px 4px 8px rgb(163,177,198,0.6), inset -4px -4px 8px rgba(255,255,255,0.5)' }}>
              <Icon size={13} style={{ color }} />
            </div>
            <p className="font-bold text-xs text-[#3D4852] font-display">{label}</p>
          </div>
          {items.map(({ label: il, sub, value, onChange }) => (
            <div key={il} className="flex items-center justify-between px-4 py-2.5">
              <div>
                <p className="text-xs font-medium text-[#3D4852]">{il}</p>
                <p className="text-[10px] text-[#6B7280]">{sub}</p>
              </div>
              <Toggle value={value} onChange={onChange} />
            </div>
          ))}
        </div>
      ))}

      {/* Integrations */}
      <div className="rounded-[20px] p-4"
        style={{ background: '#E0E5EC', boxShadow: '7px 7px 14px rgb(163,177,198,0.6), -7px -7px 14px rgba(255,255,255,0.5)' }}>
        <div className="flex items-center gap-2 mb-3">
          <Globe size={13} className="text-[#6C63FF]" />
          <p className="font-bold text-xs text-[#3D4852] font-display">Active Integrations</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {['Slack', 'HubSpot', 'Salesforce', 'Zapier'].map(app => (
            <span key={app} className="px-3 py-1 rounded-full text-xs font-medium text-[#6C63FF]"
              style={{ boxShadow: 'inset 3px 3px 6px rgb(163,177,198,0.6), inset -3px -3px 6px rgba(255,255,255,0.5)' }}>{app}</span>
          ))}
          <button className="px-3 py-1 rounded-full text-xs font-bold text-[#38B2AC]"
            style={{ boxShadow: '4px 4px 8px rgb(163,177,198,0.55), -4px -4px 8px rgba(255,255,255,0.45)' }}>+ Add</button>
        </div>
      </div>
    </div>
  );
}
