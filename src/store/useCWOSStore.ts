import { create } from 'zustand';

// ── Types ──────────────────────────────────────────────────────────────────

export type Intent =
  | 'pricing'
  | 'features'
  | 'demo'
  | 'signup'
  | 'contact'
  | 'compare'
  | 'analytics'
  | 'settings'
  | 'help'
  | 'greeting'
  | 'unknown';

export type MessageRole = 'user' | 'assistant' | 'system';

export type DynamicComponentType =
  | 'pricing-table'
  | 'feature-grid'
  | 'demo-form'
  | 'signup-form'
  | 'contact-form'
  | 'comparison-table'
  | 'analytics-widget'
  | 'help-faq'
  | 'settings-panel';

export interface DynamicComponent {
  id: string;
  type: DynamicComponentType;
  data?: Record<string, unknown>;
}

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
  intent?: Intent;
  dynamicComponent?: DynamicComponent;
  isTyping?: boolean;
  suggestions?: string[];
}

export interface ConversationSession {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

export interface IntentLog {
  id: string;
  intent: Intent;
  query: string;
  timestamp: Date;
  converted: boolean;
}

export type View = 'chat' | 'admin' | 'analytics' | 'settings';

interface CWOSState {
  // Navigation
  activeView: View;
  sidebarOpen: boolean;
  mobileMenuOpen: boolean;

  // Conversations
  sessions: ConversationSession[];
  activeSessionId: string | null;

  // Typing / loading
  isTyping: boolean;
  isProcessing: boolean;

  // Intent logs (analytics)
  intentLogs: IntentLog[];

  // User preferences
  userName: string;
  accentColor: string;
  soundEnabled: boolean;
  suggestionsEnabled: boolean;

  // Admin: custom intents
  customIntents: { trigger: string; response: string; component?: DynamicComponentType }[];

  // Actions
  setActiveView: (view: View) => void;
  toggleSidebar: () => void;
  setMobileMenuOpen: (open: boolean) => void;
  createSession: () => string;
  setActiveSession: (id: string) => void;
  addMessage: (sessionId: string, message: Omit<Message, 'id' | 'timestamp'>) => void;
  setTyping: (val: boolean) => void;
  setProcessing: (val: boolean) => void;
  logIntent: (intent: Intent, query: string) => void;
  markConverted: (id: string) => void;
  setUserName: (name: string) => void;
  toggleSound: () => void;
  toggleSuggestions: () => void;
  addCustomIntent: (intent: { trigger: string; response: string; component?: DynamicComponentType }) => void;
  removeCustomIntent: (index: number) => void;
  clearSession: (sessionId: string) => void;
}

// ── Helpers ────────────────────────────────────────────────────────────────

const uid = () => Math.random().toString(36).slice(2, 10);

const systemMessage = (): Message => ({
  id: uid(),
  role: 'assistant',
  content: "👋 Hello! I'm **CWOS** — your Conversational Website OS. I can show you **pricing**, walk you through **features**, let you **book a demo**, help you **sign up**, answer your **questions**, and much more.\n\nTry asking me anything!",
  timestamp: new Date(),
  intent: 'greeting',
  suggestions: ['Show me pricing', 'What are your features?', 'Book a demo', 'Compare plans'],
});

const createNewSession = (): ConversationSession => {
  const id = uid();
  return {
    id,
    title: 'New Conversation',
    messages: [systemMessage()],
    createdAt: new Date(),
    updatedAt: new Date(),
  };
};

// ── Initial demo sessions ──────────────────────────────────────────────────

const initialSession = createNewSession();

// ── Store ──────────────────────────────────────────────────────────────────

export const useCWOSStore = create<CWOSState>((set, _get) => ({
  // State
  activeView: 'chat',
  sidebarOpen: true,
  mobileMenuOpen: false,
  sessions: [initialSession],
  activeSessionId: initialSession.id,
  isTyping: false,
  isProcessing: false,
  intentLogs: [
    { id: uid(), intent: 'pricing', query: 'Show me pricing', timestamp: new Date(Date.now() - 86400000 * 2), converted: true },
    { id: uid(), intent: 'demo', query: 'Book a demo', timestamp: new Date(Date.now() - 86400000 * 1.5), converted: true },
    { id: uid(), intent: 'features', query: 'What features do you have?', timestamp: new Date(Date.now() - 86400000), converted: false },
    { id: uid(), intent: 'signup', query: 'Create account', timestamp: new Date(Date.now() - 3600000 * 5), converted: true },
    { id: uid(), intent: 'compare', query: 'Compare plans', timestamp: new Date(Date.now() - 3600000 * 3), converted: false },
    { id: uid(), intent: 'contact', query: 'Contact support', timestamp: new Date(Date.now() - 3600000 * 2), converted: true },
    { id: uid(), intent: 'help', query: 'I need help', timestamp: new Date(Date.now() - 3600000), converted: false },
    { id: uid(), intent: 'pricing', query: 'How much does it cost?', timestamp: new Date(Date.now() - 1800000), converted: true },
  ],
  userName: 'User',
  accentColor: '#6C63FF',
  soundEnabled: false,
  suggestionsEnabled: true,
  customIntents: [
    { trigger: 'get started', response: 'Great! Let me help you get started with CWOS. I\'ll show you our signup form.', component: 'signup-form' },
    { trigger: 'integrations', response: 'CWOS supports 50+ integrations including Slack, Salesforce, HubSpot, and more!', component: 'feature-grid' },
  ],

  // Actions
  setActiveView: (view) => set({ activeView: view }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),

  createSession: () => {
    const session = createNewSession();
    set((s) => ({ sessions: [...s.sessions, session], activeSessionId: session.id }));
    return session.id;
  },

  setActiveSession: (id) => set({ activeSessionId: id }),

  addMessage: (sessionId, msg) => {
    const message: Message = { ...msg, id: uid(), timestamp: new Date() };
    set((s) => ({
      sessions: s.sessions.map((sess) =>
        sess.id === sessionId
          ? {
              ...sess,
              messages: [...sess.messages, message],
              updatedAt: new Date(),
              title: sess.messages.length === 1 && msg.role === 'user'
                ? msg.content.slice(0, 40)
                : sess.title,
            }
          : sess
      ),
    }));
  },

  setTyping: (val) => set({ isTyping: val }),
  setProcessing: (val) => set({ isProcessing: val }),

  logIntent: (intent, query) => {
    const log: IntentLog = { id: uid(), intent, query, timestamp: new Date(), converted: false };
    set((s) => ({ intentLogs: [...s.intentLogs, log] }));
  },

  markConverted: (id) => {
    set((s) => ({
      intentLogs: s.intentLogs.map((l) => (l.id === id ? { ...l, converted: true } : l)),
    }));
  },

  setUserName: (name) => set({ userName: name }),
  toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),
  toggleSuggestions: () => set((s) => ({ suggestionsEnabled: !s.suggestionsEnabled })),

  addCustomIntent: (intent) => set((s) => ({ customIntents: [...s.customIntents, intent] })),
  removeCustomIntent: (index) =>
    set((s) => ({ customIntents: s.customIntents.filter((_, i) => i !== index) })),

  clearSession: (sessionId) => {
    set((s) => ({
      sessions: s.sessions.map((sess) =>
        sess.id === sessionId
          ? { ...sess, messages: [systemMessage()], updatedAt: new Date() }
          : sess
      ),
    }));
  },
}));
