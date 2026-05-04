import { Menu, PanelLeftClose, PanelLeftOpen, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Sidebar from './components/layout/Sidebar';
import ChatView from './components/views/ChatView';
import AdminView from './components/views/AdminView';
import AnalyticsView from './components/views/AnalyticsView';
import SettingsView from './components/views/SettingsView';
import { useCWOSStore } from './store/useCWOSStore';

export default function App() {
  const {
    activeView,
    setActiveView,
    sidebarOpen,
    toggleSidebar,
    mobileMenuOpen,
    setMobileMenuOpen,
    createSession,
  } = useCWOSStore();

  return (
    <div className="min-h-screen bg-[#E0E5EC] text-[#3D4852]">
      <div className="mx-auto flex h-screen max-w-[1600px] p-3 sm:p-4">
        <div
          className="hidden overflow-hidden rounded-[32px] lg:flex"
          style={{ boxShadow: '9px 9px 16px rgb(163,177,198,0.6), -9px -9px 16px rgba(255,255,255,0.5)' }}
        >
          <Sidebar />
        </div>

        <main
          className="relative flex min-w-0 flex-1 flex-col overflow-hidden rounded-[32px]"
          style={{ boxShadow: '9px 9px 16px rgb(163,177,198,0.6), -9px -9px 16px rgba(255,255,255,0.5)' }}
        >
          <header className="flex items-center justify-between px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="flex h-11 w-11 items-center justify-center rounded-2xl lg:hidden"
                style={{ boxShadow: '5px 5px 10px rgb(163,177,198,0.6), -5px -5px 10px rgba(255,255,255,0.5)' }}
                aria-label="Open menu"
              >
                <Menu size={18} className="text-[#6B7280]" />
              </button>

              <button
                onClick={toggleSidebar}
                className="hidden h-11 w-11 items-center justify-center rounded-2xl lg:flex"
                style={{ boxShadow: '5px 5px 10px rgb(163,177,198,0.6), -5px -5px 10px rgba(255,255,255,0.5)' }}
                aria-label="Toggle sidebar"
              >
                {sidebarOpen ? <PanelLeftClose size={18} className="text-[#6B7280]" /> : <PanelLeftOpen size={18} className="text-[#6B7280]" />}
              </button>

              <div>
                <p className="font-display text-lg font-extrabold tracking-tight text-[#3D4852]">CWOS</p>
                <p className="text-[11px] text-[#6B7280]">Conversation-first Website Platform</p>
              </div>
            </div>

            <button
              onClick={() => {
                createSession();
                setActiveView('chat');
              }}
              className="rounded-2xl px-4 py-2 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0.5"
              style={{ background: '#6C63FF', boxShadow: '6px 6px 12px rgb(163,177,198,0.5), -6px -6px 12px rgba(255,255,255,0.4)' }}
            >
              New Conversation
            </button>
          </header>

          <div className="relative min-h-0 flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeView}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="h-full"
              >
                {activeView === 'chat' && <ChatView />}
                {activeView === 'admin' && <AdminView />}
                {activeView === 'analytics' && <AnalyticsView />}
                {activeView === 'settings' && <SettingsView />}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/20 lg:hidden"
              aria-label="Close menu overlay"
            />
            <motion.aside
              initial={{ x: -320, opacity: 0.9 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -320, opacity: 0.9 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="fixed inset-y-0 left-0 z-50 w-72 bg-[#E0E5EC] p-4 lg:hidden"
              style={{ boxShadow: '12px 0 20px rgba(61,72,82,0.18)' }}
            >
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="font-display text-lg font-extrabold text-[#3D4852]">CWOS</p>
                  <p className="text-xs text-[#6B7280]">Conversational Website OS</p>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-2xl"
                  style={{ boxShadow: '5px 5px 10px rgb(163,177,198,0.6), -5px -5px 10px rgba(255,255,255,0.5)' }}
                  aria-label="Close menu"
                >
                  <X size={16} className="text-[#6B7280]" />
                </button>
              </div>

              <div className="space-y-2">
                {[
                  { key: 'chat', label: 'Chat' },
                  { key: 'admin', label: 'Admin Panel' },
                  { key: 'analytics', label: 'Analytics' },
                  { key: 'settings', label: 'Settings' },
                ].map((item) => (
                  <button
                    key={item.key}
                    onClick={() => {
                      setActiveView(item.key as 'chat' | 'admin' | 'analytics' | 'settings');
                      setMobileMenuOpen(false);
                    }}
                    className="w-full rounded-2xl px-4 py-3 text-left text-sm font-bold"
                    style={{
                      color: activeView === item.key ? '#6C63FF' : '#6B7280',
                      boxShadow:
                        activeView === item.key
                          ? 'inset 5px 5px 10px rgb(163,177,198,0.55), inset -5px -5px 10px rgba(255,255,255,0.45)'
                          : '5px 5px 10px rgb(163,177,198,0.6), -5px -5px 10px rgba(255,255,255,0.5)',
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
