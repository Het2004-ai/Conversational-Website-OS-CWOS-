import { useCWOSStore, type Intent } from '../../store/useCWOSStore';
import { TrendingUp, MessageSquare, Target, Users, CheckCircle, XCircle } from 'lucide-react';

const intentColors: Record<Intent, string> = {
  pricing: '#6C63FF',
  features: '#38B2AC',
  demo: '#F59E0B',
  signup: '#8B84FF',
  contact: '#EF4444',
  compare: '#10B981',
  analytics: '#3B82F6',
  settings: '#8B5CF6',
  help: '#F97316',
  greeting: '#EC4899',
  unknown: '#6B7280',
};

const intentEmoji: Record<Intent, string> = {
  pricing: '💰',
  features: '✨',
  demo: '📅',
  signup: '🚀',
  contact: '💬',
  compare: '📊',
  analytics: '📈',
  settings: '⚙️',
  help: '❓',
  greeting: '👋',
  unknown: '🤷',
};

export default function AnalyticsView() {
  const { intentLogs, sessions } = useCWOSStore();

  const totalMessages = sessions.reduce((acc, s) => acc + s.messages.length, 0);
  const conversions = intentLogs.filter(l => l.converted).length;
  const conversionRate = intentLogs.length > 0 ? Math.round((conversions / intentLogs.length) * 100) : 0;

  // Count by intent
  const intentCounts: Partial<Record<Intent, number>> = {};
  intentLogs.forEach(l => {
    intentCounts[l.intent] = (intentCounts[l.intent] || 0) + 1;
  });

  const topIntents = Object.entries(intentCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  const maxCount = topIntents[0]?.[1] ?? 1;

  const cardStyle = { background: '#E0E5EC', boxShadow: '9px 9px 16px rgb(163,177,198,0.6), -9px -9px 16px rgba(255,255,255,0.5)' };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 flex-shrink-0" style={{ boxShadow: '0 4px 8px rgb(163,177,198,0.25)' }}>
        <h2 className="font-extrabold text-xl text-[#3D4852] font-display">Analytics Dashboard</h2>
        <p className="text-xs text-[#6B7280] mt-0.5">Real-time conversation and intent insights</p>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { icon: MessageSquare, label: 'Total Messages', value: totalMessages, color: '#6C63FF', change: '+18%' },
            { icon: Users, label: 'Sessions', value: sessions.length, color: '#38B2AC', change: '+12%' },
            { icon: Target, label: 'Intent Logs', value: intentLogs.length, color: '#F59E0B', change: '+24%' },
            { icon: TrendingUp, label: 'Conversion Rate', value: `${conversionRate}%`, color: '#8B84FF', change: '+5%' },
          ].map(({ icon: Icon, label, value, color, change }) => (
            <div key={label} className="rounded-[20px] p-4" style={cardStyle}>
              <div className="flex items-start justify-between mb-2">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ boxShadow: 'inset 6px 6px 10px rgb(163,177,198,0.6), inset -6px -6px 10px rgba(255,255,255,0.5)' }}>
                  <Icon size={15} style={{ color }} />
                </div>
                <span className="text-xs font-bold text-[#38B2AC]">{change}</span>
              </div>
              <p className="text-2xl font-extrabold text-[#3D4852] font-display">{value}</p>
              <p className="text-xs text-[#6B7280] mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Top Intents Bar Chart */}
        <div className="rounded-[24px] p-5" style={cardStyle}>
          <p className="font-bold text-sm text-[#3D4852] font-display mb-4">Top Intents</p>
          <div className="space-y-3">
            {topIntents.map(([intent, count]) => {
              const intentKey = intent as Intent;
              const pct = Math.round((count / maxCount) * 100);
              return (
                <div key={intent} className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 w-24 flex-shrink-0">
                    <span className="text-base">{intentEmoji[intentKey]}</span>
                    <p className="text-xs text-[#6B7280] capitalize font-medium truncate">{intent}</p>
                  </div>
                  <div className="flex-1 h-2.5 rounded-full"
                    style={{ boxShadow: 'inset 2px 2px 4px rgb(163,177,198,0.6), inset -2px -2px 4px rgba(255,255,255,0.5)' }}>
                    <div className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${pct}%`, background: intentColors[intentKey] }} />
                  </div>
                  <p className="text-xs font-bold text-[#3D4852] w-6 text-right">{count}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Conversion Funnel */}
        <div className="rounded-[24px] p-5" style={cardStyle}>
          <p className="font-bold text-sm text-[#3D4852] font-display mb-3">Conversion Funnel</p>
          {[
            { label: 'Intent Detected', count: intentLogs.length, pct: 100, color: '#6C63FF' },
            { label: 'Engaged with UI', count: Math.round(intentLogs.length * 0.82), pct: 82, color: '#38B2AC' },
            { label: 'Took Action', count: Math.round(intentLogs.length * 0.68), pct: 68, color: '#F59E0B' },
            { label: 'Converted', count: conversions, pct: conversionRate, color: '#8B84FF' },
          ].map(({ label, count, pct, color }) => (
            <div key={label} className="flex items-center gap-3 mb-2.5">
              <p className="text-xs text-[#6B7280] w-32 flex-shrink-0">{label}</p>
              <div className="flex-1 h-3 rounded-full"
                style={{ boxShadow: 'inset 2px 2px 4px rgb(163,177,198,0.6), inset -2px -2px 4px rgba(255,255,255,0.5)' }}>
                <div className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${pct}%`, background: color }} />
              </div>
              <div className="flex gap-1 items-center w-14 flex-shrink-0">
                <p className="text-xs font-bold text-[#3D4852]">{count}</p>
                <p className="text-[10px] text-[#6B7280]">({pct}%)</p>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Intent Log */}
        <div className="rounded-[24px] p-5" style={cardStyle}>
          <p className="font-bold text-sm text-[#3D4852] font-display mb-3">Recent Activity</p>
          <div className="space-y-2">
            {[...intentLogs].reverse().slice(0, 8).map((log) => (
              <div key={log.id} className="flex items-center gap-3 py-2 border-b border-[rgba(163,177,198,0.2)] last:border-0">
                <span className="text-sm">{intentEmoji[log.intent]}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-[#3D4852] truncate">"{log.query}"</p>
                  <p className="text-[10px] text-[#6B7280] capitalize">{log.intent} intent · {log.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                </div>
                {log.converted
                  ? <CheckCircle size={14} className="text-[#38B2AC] flex-shrink-0" />
                  : <XCircle size={14} className="text-[#A0AEC0] flex-shrink-0" />
                }
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
