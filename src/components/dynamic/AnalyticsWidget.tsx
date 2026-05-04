import { TrendingUp, MessageSquare, Target, Users } from 'lucide-react';
import type { CSSProperties } from 'react';

const stats = [
  { icon: MessageSquare, label: 'Conversations', value: '2,847', change: '+18%', color: '#6C63FF' },
  { icon: Target, label: 'Intent Hits', value: '94.2%', change: '+3.1%', color: '#38B2AC' },
  { icon: TrendingUp, label: 'Conversions', value: '68%', change: '+12%', color: '#F59E0B' },
  { icon: Users, label: 'Users', value: '1,203', change: '+27%', color: '#8B84FF' },
];

const barData = [
  { label: 'Pricing', value: 35, color: '#6C63FF' },
  { label: 'Features', value: 25, color: '#38B2AC' },
  { label: 'Demo', value: 18, color: '#F59E0B' },
  { label: 'Signup', value: 12, color: '#8B84FF' },
  { label: 'Help', value: 10, color: '#EF4444' },
];

export default function AnalyticsWidget() {
  return (
    <div className="w-full space-y-3 dynamic-card-enter">
      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3">
        {stats.map(({ icon: Icon, label, value, change, color }) => (
          <div key={label} className="rounded-[20px] p-3"
            style={{ background: '#E0E5EC', boxShadow: '7px 7px 14px rgb(163,177,198,0.6), -7px -7px 14px rgba(255,255,255,0.5)' }}>
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ boxShadow: 'inset 5px 5px 10px rgb(163,177,198,0.6), inset -5px -5px 10px rgba(255,255,255,0.5)' }}>
                <Icon size={14} style={{ color }} />
              </div>
              <span className="text-xs font-bold text-[#38B2AC]">{change}</span>
            </div>
            <p className="text-xl font-extrabold text-[#3D4852] font-display">{value}</p>
            <p className="text-xs text-[#6B7280]">{label}</p>
          </div>
        ))}
      </div>

      {/* Intent Distribution */}
      <div className="rounded-[20px] p-4"
        style={{ background: '#E0E5EC', boxShadow: '7px 7px 14px rgb(163,177,198,0.6), -7px -7px 14px rgba(255,255,255,0.5)' }}>
        <p className="font-bold text-xs text-[#3D4852] font-display mb-3">Intent Distribution</p>
        <div className="space-y-2">
          {barData.map(({ label, value, color }) => (
            <div key={label} className="flex items-center gap-2">
              <p className="text-xs text-[#6B7280] w-16 flex-shrink-0">{label}</p>
              <div className="flex-1 h-2 rounded-full" style={{ boxShadow: 'inset 2px 2px 4px rgb(163,177,198,0.6), inset -2px -2px 4px rgba(255,255,255,0.5)' }}>
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${value}%`, background: color, '--progress-width': `${value}%` } as CSSProperties}
                />
              </div>
              <p className="text-xs font-bold text-[#3D4852] w-8 text-right">{value}%</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
