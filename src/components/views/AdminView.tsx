import { useState } from 'react';
import { Plus, Trash2, Edit3, Save, X, Brain, Layers, Zap } from 'lucide-react';
import { useCWOSStore, type DynamicComponentType } from '../../store/useCWOSStore';

const componentOptions: { value: DynamicComponentType; label: string }[] = [
  { value: 'pricing-table', label: '💰 Pricing Table' },
  { value: 'feature-grid', label: '✨ Feature Grid' },
  { value: 'demo-form', label: '📅 Demo Form' },
  { value: 'signup-form', label: '🚀 Signup Form' },
  { value: 'contact-form', label: '💬 Contact Form' },
  { value: 'comparison-table', label: '📊 Comparison Table' },
  { value: 'analytics-widget', label: '📈 Analytics Widget' },
  { value: 'help-faq', label: '❓ Help FAQ' },
  { value: 'settings-panel', label: '⚙️ Settings Panel' },
];

const tabs = [
  { id: 'intents', label: 'Custom Intents', icon: Brain },
  { id: 'templates', label: 'UI Templates', icon: Layers },
  { id: 'actions', label: 'Action Engine', icon: Zap },
];

export default function AdminView() {
  const { customIntents, addCustomIntent, removeCustomIntent } = useCWOSStore();
  const [activeTab, setActiveTab] = useState('intents');
  const [newTrigger, setNewTrigger] = useState('');
  const [newResponse, setNewResponse] = useState('');
  const [newComponent, setNewComponent] = useState<DynamicComponentType | ''>('');
  const [adding, setAdding] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const handleAdd = () => {
    if (!newTrigger.trim() || !newResponse.trim()) return;
    addCustomIntent({
      trigger: newTrigger.trim(),
      response: newResponse.trim(),
      component: newComponent || undefined,
    });
    setNewTrigger('');
    setNewResponse('');
    setNewComponent('');
    setAdding(false);
  };

  const inputStyle = { boxShadow: 'inset 6px 6px 10px rgb(163,177,198,0.6), inset -6px -6px 10px rgba(255,255,255,0.5)' };
  const cardStyle = { background: '#E0E5EC', boxShadow: '9px 9px 16px rgb(163,177,198,0.6), -9px -9px 16px rgba(255,255,255,0.5)' };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 flex-shrink-0" style={{ boxShadow: '0 4px 8px rgb(163,177,198,0.25)' }}>
        <h2 className="font-extrabold text-xl text-[#3D4852] font-display">Admin Panel</h2>
        <p className="text-xs text-[#6B7280] mt-0.5">Manage intents, templates, and action pipelines</p>
      </div>

      {/* Tabs */}
      <div className="px-6 pt-4 flex gap-2 flex-shrink-0">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setActiveTab(id)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold transition-all duration-300"
            style={{
              color: activeTab === id ? '#6C63FF' : '#6B7280',
              background: '#E0E5EC',
              boxShadow: activeTab === id
                ? 'inset 4px 4px 8px rgb(163,177,198,0.55), inset -4px -4px 8px rgba(255,255,255,0.45)'
                : '5px 5px 10px rgb(163,177,198,0.6), -5px -5px 10px rgba(255,255,255,0.5)',
            }}>
            <Icon size={13} />
            {label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {activeTab === 'intents' && (
          <>
            {/* Add button */}
            <div className="flex justify-between items-center">
              <p className="text-sm font-bold text-[#3D4852] font-display">
                {customIntents.length} Custom Intent{customIntents.length !== 1 ? 's' : ''}
              </p>
              <button onClick={() => setAdding(!adding)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold text-white transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0.5"
                style={{ background: '#6C63FF', boxShadow: '6px 6px 12px rgb(163,177,198,0.5), -6px -6px 12px rgba(255,255,255,0.4)' }}>
                {adding ? <X size={13} /> : <Plus size={13} />}
                {adding ? 'Cancel' : 'Add Intent'}
              </button>
            </div>

            {/* Add Form */}
            {adding && (
              <div className="rounded-[24px] p-5 space-y-3 animate-slide-in-up" style={cardStyle}>
                <p className="font-bold text-sm text-[#3D4852] font-display">New Custom Intent</p>
                <input
                  type="text" placeholder="Trigger phrase (e.g. 'get a quote')" value={newTrigger}
                  onChange={(e) => setNewTrigger(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl text-sm text-[#3D4852] placeholder-[#A0AEC0] bg-[#E0E5EC] outline-none focus:ring-2 focus:ring-[#6C63FF] focus:ring-offset-2 focus:ring-offset-[#E0E5EC] transition-all duration-300"
                  style={inputStyle}
                />
                <textarea
                  placeholder="AI response message…" value={newResponse}
                  onChange={(e) => setNewResponse(e.target.value)} rows={3}
                  className="w-full px-4 py-2.5 rounded-2xl text-sm text-[#3D4852] placeholder-[#A0AEC0] bg-[#E0E5EC] outline-none resize-none focus:ring-2 focus:ring-[#6C63FF] focus:ring-offset-2 focus:ring-offset-[#E0E5EC] transition-all duration-300"
                  style={inputStyle}
                />
                <select
                  value={newComponent}
                  onChange={(e) => setNewComponent(e.target.value as DynamicComponentType | '')}
                  className="w-full px-4 py-2.5 rounded-2xl text-sm text-[#3D4852] bg-[#E0E5EC] outline-none focus:ring-2 focus:ring-[#6C63FF] focus:ring-offset-2 focus:ring-offset-[#E0E5EC] transition-all duration-300"
                  style={inputStyle}
                >
                  <option value="">No dynamic component (text only)</option>
                  {componentOptions.map(({ value, label }) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
                <button onClick={handleAdd} disabled={!newTrigger.trim() || !newResponse.trim()}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-sm font-bold text-white transition-all duration-300 disabled:opacity-40"
                  style={{ background: '#6C63FF', boxShadow: '6px 6px 12px rgb(163,177,198,0.5), -6px -6px 12px rgba(255,255,255,0.4)' }}>
                  <Save size={14} /> Save Intent
                </button>
              </div>
            )}

            {/* Intent List */}
            {customIntents.map((intent, i) => (
              <div key={i} className="rounded-[24px] p-4 transition-all duration-300" style={cardStyle}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold text-[#6C63FF]"
                        style={{ boxShadow: 'inset 3px 3px 6px rgb(163,177,198,0.55),inset -3px -3px 6px rgba(255,255,255,0.45)' }}>
                        TRIGGER
                      </span>
                      <p className="text-xs font-bold text-[#3D4852]">"{intent.trigger}"</p>
                    </div>
                    <p className="text-xs text-[#6B7280] leading-relaxed truncate">{intent.response}</p>
                    {intent.component && (
                      <span className="inline-block mt-2 px-2 py-0.5 rounded-full text-[10px] font-medium text-[#38B2AC]"
                        style={{ boxShadow: 'inset 2px 2px 4px rgb(163,177,198,0.55),inset -2px -2px 4px rgba(255,255,255,0.45)' }}>
                        {componentOptions.find(c => c.value === intent.component)?.label ?? intent.component}
                      </span>
                    )}
                  </div>
                  <div className="flex gap-1.5 flex-shrink-0">
                    <button
                      onClick={() => setEditingIndex(editingIndex === i ? null : i)}
                      className="w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
                      style={{ boxShadow: '4px 4px 8px rgb(163,177,198,0.6),-4px -4px 8px rgba(255,255,255,0.5)' }}>
                      <Edit3 size={12} className="text-[#6C63FF]" />
                    </button>
                    <button
                      onClick={() => removeCustomIntent(i)}
                      className="w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
                      style={{ boxShadow: '4px 4px 8px rgb(163,177,198,0.6),-4px -4px 8px rgba(255,255,255,0.5)' }}>
                      <Trash2 size={12} className="text-[#EF4444]" />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {customIntents.length === 0 && !adding && (
              <div className="text-center py-10 text-[#6B7280] text-sm">
                <p className="font-bold text-[#3D4852] mb-1">No custom intents yet</p>
                <p className="text-xs">Click "Add Intent" to create your first custom conversation trigger.</p>
              </div>
            )}
          </>
        )}

        {activeTab === 'templates' && (
          <div className="space-y-3">
            <p className="text-sm font-bold text-[#3D4852] font-display">Available UI Templates</p>
            {componentOptions.map(({ value, label }) => (
              <div key={value} className="rounded-[20px] p-4 flex items-center justify-between" style={cardStyle}>
                <div>
                  <p className="text-sm font-bold text-[#3D4852]">{label}</p>
                  <p className="text-xs text-[#6B7280]">{value}</p>
                </div>
                <span className="px-2 py-1 rounded-full text-[10px] font-bold text-[#38B2AC]"
                  style={{ boxShadow: 'inset 3px 3px 6px rgb(163,177,198,0.55),inset -3px -3px 6px rgba(255,255,255,0.45)' }}>
                  Active
                </span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'actions' && (
          <div className="space-y-3">
            <p className="text-sm font-bold text-[#3D4852] font-display">Action Pipeline Configuration</p>
            {[
              { action: 'Form Submission → CRM Sync', status: 'Active', color: '#38B2AC' },
              { action: 'Demo Booking → Calendar Invite', status: 'Active', color: '#38B2AC' },
              { action: 'Signup → Welcome Email', status: 'Active', color: '#38B2AC' },
              { action: 'Contact → Slack Notification', status: 'Paused', color: '#F59E0B' },
              { action: 'Analytics → Weekly Report', status: 'Active', color: '#38B2AC' },
            ].map(({ action, status, color }) => (
              <div key={action} className="rounded-[20px] p-4 flex items-center justify-between" style={cardStyle}>
                <div className="flex items-center gap-3">
                  <Zap size={14} style={{ color }} />
                  <p className="text-xs font-medium text-[#3D4852]">{action}</p>
                </div>
                <span className="text-[10px] font-bold px-2 py-1 rounded-full"
                  style={{ color, boxShadow: 'inset 3px 3px 6px rgb(163,177,198,0.55),inset -3px -3px 6px rgba(255,255,255,0.45)' }}>
                  {status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
