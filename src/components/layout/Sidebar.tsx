import { MessageSquare, LayoutDashboard, BarChart3, Settings, Plus, ChevronRight, Bot, Trash2 } from 'lucide-react';
import { useCWOSStore, type View } from '../../store/useCWOSStore';

const navItems: { view: View; icon: typeof MessageSquare; label: string; badge?: string }[] = [
  { view: 'chat', icon: MessageSquare, label: 'Chat' },
  { view: 'admin', icon: LayoutDashboard, label: 'Admin Panel' },
  { view: 'analytics', icon: BarChart3, label: 'Analytics' },
  { view: 'settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  const {
    activeView, setActiveView, sessions, activeSessionId,
    setActiveSession, createSession, clearSession, sidebarOpen,
  } = useCWOSStore();

  const handleNewChat = () => {
    const id = createSession();
    setActiveSession(id);
    setActiveView('chat');
  };

  return (
    <aside
      className={`flex flex-col h-full transition-all duration-300 flex-shrink-0 ${sidebarOpen ? 'w-64' : 'w-16'}`}
      style={{ background: '#E0E5EC' }}
    >
      {/* Logo */}
      <div className="px-4 py-5 flex items-center gap-3 flex-shrink-0">
        <div
          className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
          style={{
            background: 'linear-gradient(135deg, #6C63FF, #38B2AC)',
            boxShadow: '6px 6px 12px rgb(163,177,198,0.6), -6px -6px 12px rgba(255,255,255,0.5)',
          }}
        >
          <Bot size={20} className="text-white" />
        </div>
        {sidebarOpen && (
          <div className="overflow-hidden">
            <p className="font-extrabold text-sm text-[#3D4852] font-display leading-tight">CWOS</p>
            <p className="text-[10px] text-[#6B7280]">Conversational OS</p>
          </div>
        )}
      </div>

      {/* New Chat button */}
      <div className="px-3 mb-4 flex-shrink-0">
        <button
          onClick={handleNewChat}
          className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-2xl font-bold text-xs text-white transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ${sidebarOpen ? '' : 'px-0'}`}
          style={{ background: '#6C63FF', boxShadow: '6px 6px 12px rgb(163,177,198,0.5), -6px -6px 12px rgba(255,255,255,0.4)', textShadow: '0 1px 2px rgba(0,0,0,0.2)' }}
        >
          <Plus size={14} />
          {sidebarOpen && 'New Chat'}
        </button>
      </div>

      {/* Navigation */}
      <nav className="px-3 space-y-1 flex-shrink-0">
        {navItems.map(({ view, icon: Icon, label }) => {
          const active = activeView === view;
          return (
            <button
              key={view}
              onClick={() => setActiveView(view)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl text-xs font-bold transition-all duration-300 ${sidebarOpen ? '' : 'justify-center'}`}
              style={{
                color: active ? '#6C63FF' : '#6B7280',
                boxShadow: active
                  ? 'inset 5px 5px 10px rgb(163,177,198,0.55), inset -5px -5px 10px rgba(255,255,255,0.45)'
                  : 'none',
              }}
            >
              <Icon size={16} />
              {sidebarOpen && <span className="flex-1 text-left">{label}</span>}
              {sidebarOpen && active && <ChevronRight size={12} className="text-[#6C63FF]" />}
            </button>
          );
        })}
      </nav>

      {/* Divider */}
      {sidebarOpen && (
        <div className="mx-3 my-3 h-px" style={{ background: 'rgba(163,177,198,0.4)' }} />
      )}

      {/* Session History */}
      {sidebarOpen && (
        <div className="flex-1 overflow-y-auto px-3 space-y-1 min-h-0">
          <p className="text-[10px] font-bold text-[#A0AEC0] uppercase tracking-widest px-3 mb-2">History</p>
          {[...sessions].reverse().map((sess) => {
            const active = sess.id === activeSessionId;
            return (
              <div
                key={sess.id}
                className={`group flex items-center gap-2 px-3 py-2 rounded-2xl cursor-pointer transition-all duration-300 ${active ? 'text-[#3D4852]' : 'text-[#6B7280]'}`}
                style={{
                  boxShadow: active
                    ? 'inset 4px 4px 8px rgb(163,177,198,0.55), inset -4px -4px 8px rgba(255,255,255,0.45)'
                    : 'none',
                }}
                onClick={() => { setActiveSession(sess.id); setActiveView('chat'); }}
              >
                <MessageSquare size={12} className="flex-shrink-0" />
                <p className="flex-1 text-xs truncate">{sess.title}</p>
                <button
                  onClick={(e) => { e.stopPropagation(); clearSession(sess.id); }}
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                >
                  <Trash2 size={11} className="text-[#A0AEC0] hover:text-[#EF4444]" />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Bottom user area */}
      <div className="px-3 py-4 flex-shrink-0">
        <div
          className={`flex items-center gap-2 p-2 rounded-2xl ${sidebarOpen ? '' : 'justify-center'}`}
          style={{ boxShadow: '5px 5px 10px rgb(163,177,198,0.6), -5px -5px 10px rgba(255,255,255,0.5)' }}
        >
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #6C63FF, #38B2AC)' }}>
            U
          </div>
          {sidebarOpen && (
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-[#3D4852] leading-tight">Your Workspace</p>
              <p className="text-[10px] text-[#38B2AC]">Pro Plan</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
