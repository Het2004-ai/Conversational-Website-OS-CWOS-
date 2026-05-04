import { useState } from 'react';
import { User, Bell, Shield, Key, Globe, Save, CheckCircle } from 'lucide-react';
import { useCWOSStore } from '../../store/useCWOSStore';

const Toggle = ({ value, onChange, label }: { value: boolean; onChange: () => void; label: string }) => (
  <div className="flex items-center justify-between py-2.5">
    <p className="text-xs font-medium text-[#3D4852]">{label}</p>
    <button onClick={onChange}
      className="relative w-11 h-6 rounded-full transition-all duration-300"
      style={{ background: value ? '#6C63FF' : '#E0E5EC', boxShadow: 'inset 3px 3px 6px rgb(163,177,198,0.6), inset -3px -3px 6px rgba(255,255,255,0.5)' }}>
      <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-all duration-300 ${value ? 'translate-x-5' : ''}`}
        style={{ boxShadow: '2px 2px 4px rgb(163,177,198,0.6)' }} />
    </button>
  </div>
);

export default function SettingsView() {
  const { userName, setUserName, soundEnabled, toggleSound, suggestionsEnabled, toggleSuggestions } = useCWOSStore();
  const [nameInput, setNameInput] = useState(userName);
  const [saved, setSaved] = useState(false);
  const [apiKey, setApiKey] = useState('sk-••••••••••••••••••••••••');
  const [language, setLanguage] = useState('en');
  const [twoFA, setTwoFA] = useState(false);

  const cardStyle = { background: '#E0E5EC', boxShadow: '9px 9px 16px rgb(163,177,198,0.6), -9px -9px 16px rgba(255,255,255,0.5)' };
  const inputStyle = { boxShadow: 'inset 6px 6px 10px rgb(163,177,198,0.6), inset -6px -6px 10px rgba(255,255,255,0.5)' };

  const handleSave = () => {
    setUserName(nameInput);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="px-6 py-4 flex-shrink-0" style={{ boxShadow: '0 4px 8px rgb(163,177,198,0.25)' }}>
        <h2 className="font-extrabold text-xl text-[#3D4852] font-display">Settings</h2>
        <p className="text-xs text-[#6B7280] mt-0.5">Configure your CWOS workspace</p>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {/* Profile */}
        <div className="rounded-[24px] p-5" style={cardStyle}>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ boxShadow: 'inset 5px 5px 10px rgb(163,177,198,0.6),inset -5px -5px 10px rgba(255,255,255,0.5)' }}>
              <User size={14} className="text-[#6C63FF]" />
            </div>
            <p className="font-bold text-sm text-[#3D4852] font-display">Profile</p>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-xs text-[#6B7280] mb-1 block">Display Name</label>
              <input type="text" value={nameInput} onChange={e => setNameInput(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl text-sm text-[#3D4852] bg-[#E0E5EC] outline-none focus:ring-2 focus:ring-[#6C63FF] focus:ring-offset-2 focus:ring-offset-[#E0E5EC] transition-all duration-300"
                style={inputStyle} />
            </div>
            <div>
              <label className="text-xs text-[#6B7280] mb-1 block">Email</label>
              <input type="email" defaultValue="user@example.com"
                className="w-full px-4 py-2.5 rounded-2xl text-sm text-[#3D4852] bg-[#E0E5EC] outline-none focus:ring-2 focus:ring-[#6C63FF] focus:ring-offset-2 focus:ring-offset-[#E0E5EC] transition-all duration-300"
                style={inputStyle} />
            </div>
            <button onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0.5"
              style={{ background: saved ? '#38B2AC' : '#6C63FF', boxShadow: '6px 6px 12px rgb(163,177,198,0.5),-6px -6px 12px rgba(255,255,255,0.4)' }}>
              {saved ? <CheckCircle size={14} /> : <Save size={14} />}
              {saved ? 'Saved!' : 'Save Profile'}
            </button>
          </div>
        </div>

        {/* Preferences */}
        <div className="rounded-[24px] p-5" style={cardStyle}>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ boxShadow: 'inset 5px 5px 10px rgb(163,177,198,0.6),inset -5px -5px 10px rgba(255,255,255,0.5)' }}>
              <Bell size={14} className="text-[#38B2AC]" />
            </div>
            <p className="font-bold text-sm text-[#3D4852] font-display">Preferences</p>
          </div>
          <div className="divide-y divide-[rgba(163,177,198,0.25)]">
            <Toggle value={soundEnabled} onChange={toggleSound} label="Sound effects" />
            <Toggle value={suggestionsEnabled} onChange={toggleSuggestions} label="Smart suggestions" />
            <Toggle value={twoFA} onChange={() => setTwoFA(!twoFA)} label="Two-factor authentication" />
          </div>
        </div>

        {/* Language */}
        <div className="rounded-[24px] p-5" style={cardStyle}>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ boxShadow: 'inset 5px 5px 10px rgb(163,177,198,0.6),inset -5px -5px 10px rgba(255,255,255,0.5)' }}>
              <Globe size={14} className="text-[#F59E0B]" />
            </div>
            <p className="font-bold text-sm text-[#3D4852] font-display">Language & Region</p>
          </div>
          <select value={language} onChange={e => setLanguage(e.target.value)}
            className="w-full px-4 py-2.5 rounded-2xl text-sm text-[#3D4852] bg-[#E0E5EC] outline-none focus:ring-2 focus:ring-[#6C63FF] focus:ring-offset-2 focus:ring-offset-[#E0E5EC] transition-all duration-300"
            style={inputStyle}>
            {['en', 'es', 'fr', 'de', 'pt', 'zh', 'ja', 'ar'].map(lang => (
              <option key={lang} value={lang}>
                {({ en: '🇺🇸 English', es: '🇪🇸 Spanish', fr: '🇫🇷 French', de: '🇩🇪 German', pt: '🇧🇷 Portuguese', zh: '🇨🇳 Chinese', ja: '🇯🇵 Japanese', ar: '🇸🇦 Arabic' } as Record<string,string>)[lang]}
              </option>
            ))}
          </select>
        </div>

        {/* API */}
        <div className="rounded-[24px] p-5" style={cardStyle}>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ boxShadow: 'inset 5px 5px 10px rgb(163,177,198,0.6),inset -5px -5px 10px rgba(255,255,255,0.5)' }}>
              <Key size={14} className="text-[#8B84FF]" />
            </div>
            <p className="font-bold text-sm text-[#3D4852] font-display">API Configuration</p>
          </div>
          <div className="space-y-2">
            <label className="text-xs text-[#6B7280]">OpenAI API Key</label>
            <input type="password" value={apiKey} onChange={e => setApiKey(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl text-sm text-[#3D4852] bg-[#E0E5EC] outline-none font-mono focus:ring-2 focus:ring-[#6C63FF] focus:ring-offset-2 focus:ring-offset-[#E0E5EC] transition-all duration-300"
              style={inputStyle} />
            <p className="text-[10px] text-[#6B7280]">Used for enhanced intent detection and response generation.</p>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="rounded-[24px] p-5 border-2 border-[rgba(239,68,68,0.2)]" style={{ background: '#E0E5EC', boxShadow: '9px 9px 16px rgb(163,177,198,0.6), -9px -9px 16px rgba(255,255,255,0.5)' }}>
          <div className="flex items-center gap-2 mb-3">
            <Shield size={14} className="text-[#EF4444]" />
            <p className="font-bold text-sm text-[#EF4444] font-display">Danger Zone</p>
          </div>
          <p className="text-xs text-[#6B7280] mb-3">These actions are irreversible. Proceed with caution.</p>
          <button className="px-4 py-2 rounded-2xl text-xs font-bold text-[#EF4444] transition-all duration-300 hover:-translate-y-0.5"
            style={{ boxShadow: '5px 5px 10px rgb(163,177,198,0.6),-5px -5px 10px rgba(255,255,255,0.5)' }}>
            Reset All Settings
          </button>
        </div>
      </div>
    </div>
  );
}
