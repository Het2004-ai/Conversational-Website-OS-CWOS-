import { useState } from 'react';
import { Check, Zap, Shield, Crown } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    icon: Zap,
    price: { monthly: 29, annual: 23 },
    description: 'Perfect for individuals and small projects',
    color: '#38B2AC',
    features: [
      '1 Website',
      '500 conversations/mo',
      '3 Intent templates',
      'Basic analytics',
      'Email support',
      'Chat UI',
    ],
    cta: 'Start Free Trial',
  },
  {
    name: 'Pro',
    icon: Shield,
    price: { monthly: 79, annual: 63 },
    description: 'For growing teams and businesses',
    color: '#6C63FF',
    popular: true,
    features: [
      '5 Websites',
      '5,000 conversations/mo',
      'Unlimited intents',
      'Advanced analytics',
      'Priority support',
      'Voice input',
      'Custom branding',
      'API access',
    ],
    cta: 'Start Free Trial',
  },
  {
    name: 'Enterprise',
    icon: Crown,
    price: { monthly: 249, annual: 199 },
    description: 'For large-scale deployments',
    color: '#F59E0B',
    features: [
      'Unlimited websites',
      'Unlimited conversations',
      'Custom AI models',
      'White-label solution',
      'Dedicated support',
      'SLA guarantee',
      'SSO & SAML',
      'Custom integrations',
      'On-premise option',
    ],
    cta: 'Contact Sales',
  },
];

export default function PricingTable() {
  const [annual, setAnnual] = useState(false);

  return (
    <div className="w-full space-y-4 dynamic-card-enter">
      {/* Toggle */}
      <div className="flex items-center justify-center gap-3">
        <span className={`text-sm font-medium ${!annual ? 'text-[#3D4852]' : 'text-[#6B7280]'}`}>Monthly</span>
        <button
          onClick={() => setAnnual(!annual)}
          className={`relative w-12 h-6 rounded-full transition-all duration-300 ${annual ? 'bg-[#6C63FF]' : 'bg-[#E0E5EC]'}`}
          style={{ boxShadow: 'inset 3px 3px 6px rgb(163,177,198,0.6), inset -3px -3px 6px rgba(255,255,255,0.5)' }}
          aria-label="Toggle billing period"
        >
          <span
            className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-all duration-300 ${annual ? 'translate-x-6' : ''}`}
            style={{ boxShadow: '2px 2px 4px rgb(163,177,198,0.6)' }}
          />
        </button>
        <span className={`text-sm font-medium ${annual ? 'text-[#3D4852]' : 'text-[#6B7280]'}`}>
          Annual <span className="text-[#38B2AC] font-bold text-xs">Save 20%</span>
        </span>
      </div>

      {/* Plans */}
      <div className="grid gap-3">
        {plans.map((plan) => {
          const Icon = plan.icon;
          const price = annual ? plan.price.annual : plan.price.monthly;
          return (
            <div
              key={plan.name}
              className="rounded-[24px] p-5 transition-all duration-300 hover:-translate-y-0.5 relative"
              style={{
                background: '#E0E5EC',
                boxShadow: plan.popular
                  ? `9px 9px 18px rgb(163,177,198,0.65), -9px -9px 18px rgba(255,255,255,0.55), inset 0 0 0 2px ${plan.color}33`
                  : '9px 9px 16px rgb(163,177,198,0.6), -9px -9px 16px rgba(255,255,255,0.5)',
              }}
            >
              {plan.popular && (
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-xs font-bold text-white px-3 py-0.5 rounded-full"
                  style={{ background: plan.color }}>
                  Most Popular
                </span>
              )}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ boxShadow: 'inset 6px 6px 10px rgb(163,177,198,0.6), inset -6px -6px 10px rgba(255,255,255,0.5)' }}>
                    <Icon size={18} style={{ color: plan.color }} />
                  </div>
                  <div>
                    <p className="font-bold text-[#3D4852] font-display text-sm">{plan.name}</p>
                    <p className="text-xs text-[#6B7280]">{plan.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-extrabold text-[#3D4852] font-display">${price}</p>
                  <p className="text-xs text-[#6B7280]">/month</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1 mb-4">
                {plan.features.map((f) => (
                  <div key={f} className="flex items-center gap-1.5 text-xs text-[#6B7280]">
                    <Check size={12} style={{ color: plan.color, flexShrink: 0 }} />
                    {f}
                  </div>
                ))}
              </div>

              <button
                className="w-full py-2.5 rounded-2xl font-bold text-sm transition-all duration-300 active:translate-y-0.5"
                style={{
                  background: plan.popular ? plan.color : '#E0E5EC',
                  color: plan.popular ? 'white' : '#3D4852',
                  boxShadow: plan.popular
                    ? '6px 6px 12px rgb(163,177,198,0.5), -6px -6px 12px rgba(255,255,255,0.4)'
                    : '6px 6px 12px rgb(163,177,198,0.6), -6px -6px 12px rgba(255,255,255,0.5)',
                }}
              >
                {plan.cta}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
