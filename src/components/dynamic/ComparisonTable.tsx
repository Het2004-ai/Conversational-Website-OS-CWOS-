import { Check, X } from 'lucide-react';

const rows = [
  { feature: 'Websites', starter: '1', pro: '5', enterprise: 'Unlimited' },
  { feature: 'Conversations/mo', starter: '500', pro: '5,000', enterprise: 'Unlimited' },
  { feature: 'Intent templates', starter: '3', pro: 'Unlimited', enterprise: 'Unlimited' },
  { feature: 'Voice input', starter: false, pro: true, enterprise: true },
  { feature: 'Custom branding', starter: false, pro: true, enterprise: true },
  { feature: 'API access', starter: false, pro: true, enterprise: true },
  { feature: 'Analytics', starter: 'Basic', pro: 'Advanced', enterprise: 'Custom' },
  { feature: 'Support', starter: 'Email', pro: 'Priority', enterprise: 'Dedicated' },
  { feature: 'SSO / SAML', starter: false, pro: false, enterprise: true },
  { feature: 'White-label', starter: false, pro: false, enterprise: true },
];

const Cell = ({ value }: { value: string | boolean }) => {
  if (typeof value === 'boolean') {
    return value
      ? <Check size={14} className="text-[#38B2AC] mx-auto" />
      : <X size={14} className="text-[#A0AEC0] mx-auto" />;
  }
  return <span className="text-xs text-[#3D4852] font-medium">{value}</span>;
};

export default function ComparisonTable() {
  return (
    <div className="w-full dynamic-card-enter">
      <div className="rounded-[24px] overflow-hidden"
        style={{ background: '#E0E5EC', boxShadow: '9px 9px 16px rgb(163,177,198,0.6), -9px -9px 16px rgba(255,255,255,0.5)' }}>
        {/* Header */}
        <div className="grid grid-cols-4 p-3 pb-2">
          <div />
          {['Starter', 'Pro', 'Enterprise'].map((plan, i) => (
            <div key={plan} className="text-center">
              <p className="font-extrabold text-xs font-display"
                style={{ color: ['#38B2AC', '#6C63FF', '#F59E0B'][i] }}>{plan}</p>
              <p className="text-[10px] text-[#6B7280]">{['$29', '$79', '$249'][i]}/mo</p>
            </div>
          ))}
        </div>

        {/* Rows */}
        {rows.map((row, i) => (
          <div key={row.feature}
            className={`grid grid-cols-4 px-3 py-2 items-center ${i % 2 === 0 ? '' : ''}`}
            style={{ background: i % 2 === 0 ? 'rgba(163,177,198,0.08)' : 'transparent' }}>
            <p className="text-xs text-[#6B7280] font-medium pr-2">{row.feature}</p>
            <div className="text-center"><Cell value={row.starter} /></div>
            <div className="text-center"><Cell value={row.pro} /></div>
            <div className="text-center"><Cell value={row.enterprise} /></div>
          </div>
        ))}

        {/* CTA Row */}
        <div className="grid grid-cols-4 p-3 gap-2">
          <div />
          {['Start Free', 'Start Free', 'Contact Sales'].map((cta, i) => (
            <button key={cta}
              className="py-2 rounded-2xl text-xs font-bold transition-all duration-300 active:translate-y-0.5"
              style={{
                background: i === 1 ? '#6C63FF' : '#E0E5EC',
                color: i === 1 ? 'white' : '#3D4852',
                boxShadow: '4px 4px 8px rgb(163,177,198,0.5),-4px -4px 8px rgba(255,255,255,0.4)',
              }}>{cta}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
