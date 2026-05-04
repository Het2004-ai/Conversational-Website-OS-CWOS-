import { useState } from 'react';
import { Eye, EyeOff, CheckCircle, User, Mail, Lock } from 'lucide-react';

export default function SignupForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [success, setSuccess] = useState(false);

  if (success) {
    return (
      <div className="w-full rounded-[24px] p-6 text-center dynamic-card-enter"
        style={{ background: '#E0E5EC', boxShadow: '9px 9px 16px rgb(163,177,198,0.6), -9px -9px 16px rgba(255,255,255,0.5)' }}>
        <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3"
          style={{ boxShadow: 'inset 6px 6px 10px rgb(163,177,198,0.6), inset -6px -6px 10px rgba(255,255,255,0.5)' }}>
          <CheckCircle size={28} className="text-[#38B2AC]" />
        </div>
        <h3 className="font-extrabold text-lg text-[#3D4852] font-display mb-1">Welcome to CWOS! 🚀</h3>
        <p className="text-sm text-[#6B7280]">Account created for <strong>{email}</strong>. Check your inbox to verify!</p>
      </div>
    );
  }

  const strengthScore = [password.length >= 8, /[A-Z]/.test(password), /[0-9]/.test(password), /[^A-Za-z0-9]/.test(password)].filter(Boolean).length;
  const strengthColors = ['#EF4444', '#F59E0B', '#38B2AC', '#6C63FF'];
  const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong'];

  return (
    <div className="w-full rounded-[24px] p-5 dynamic-card-enter space-y-3"
      style={{ background: '#E0E5EC', boxShadow: '9px 9px 16px rgb(163,177,198,0.6), -9px -9px 16px rgba(255,255,255,0.5)' }}>
      <p className="font-bold text-sm text-[#3D4852] font-display">🚀 Create Your Free Account</p>
      <p className="text-xs text-[#6B7280]">14-day free trial · No credit card required</p>

      {/* Name */}
      <div className="relative">
        <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A0AEC0]" />
        <input type="text" placeholder="Full name" value={name} onChange={e => setName(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 rounded-2xl text-sm text-[#3D4852] placeholder-[#A0AEC0] bg-[#E0E5EC] outline-none focus:ring-2 focus:ring-[#6C63FF] focus:ring-offset-2 focus:ring-offset-[#E0E5EC] transition-all duration-300"
          style={{ boxShadow: 'inset 6px 6px 10px rgb(163,177,198,0.6), inset -6px -6px 10px rgba(255,255,255,0.5)' }}
        />
      </div>

      {/* Email */}
      <div className="relative">
        <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A0AEC0]" />
        <input type="email" placeholder="Work email" value={email} onChange={e => setEmail(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 rounded-2xl text-sm text-[#3D4852] placeholder-[#A0AEC0] bg-[#E0E5EC] outline-none focus:ring-2 focus:ring-[#6C63FF] focus:ring-offset-2 focus:ring-offset-[#E0E5EC] transition-all duration-300"
          style={{ boxShadow: 'inset 6px 6px 10px rgb(163,177,198,0.6), inset -6px -6px 10px rgba(255,255,255,0.5)' }}
        />
      </div>

      {/* Password */}
      <div className="relative">
        <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A0AEC0]" />
        <input type={showPass ? 'text' : 'password'} placeholder="Password" value={password} onChange={e => setPassword(e.target.value)}
          className="w-full pl-9 pr-9 py-2.5 rounded-2xl text-sm text-[#3D4852] placeholder-[#A0AEC0] bg-[#E0E5EC] outline-none focus:ring-2 focus:ring-[#6C63FF] focus:ring-offset-2 focus:ring-offset-[#E0E5EC] transition-all duration-300"
          style={{ boxShadow: 'inset 6px 6px 10px rgb(163,177,198,0.6), inset -6px -6px 10px rgba(255,255,255,0.5)' }}
        />
        <button onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A0AEC0] hover:text-[#6C63FF] transition-colors">
          {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
        </button>
      </div>

      {/* Strength */}
      {password && (
        <div className="space-y-1">
          <div className="flex gap-1">
            {[0,1,2,3].map(i => (
              <div key={i} className="h-1.5 flex-1 rounded-full transition-all duration-300"
                style={{ background: i < strengthScore ? strengthColors[strengthScore - 1] : 'rgb(163,177,198,0.4)' }} />
            ))}
          </div>
          {strengthScore > 0 && <p className="text-xs" style={{ color: strengthColors[strengthScore - 1] }}>{strengthLabels[strengthScore - 1]} password</p>}
        </div>
      )}

      <button
        disabled={!name || !email || !password || strengthScore < 2}
        onClick={() => setSuccess(true)}
        className="w-full py-3 rounded-2xl font-bold text-sm text-white transition-all duration-300 disabled:opacity-40 active:translate-y-0.5"
        style={{ background: '#6C63FF', boxShadow: '6px 6px 12px rgb(163,177,198,0.5), -6px -6px 12px rgba(255,255,255,0.4)' }}
      >
        Create Free Account
      </button>
      <p className="text-xs text-center text-[#6B7280]">By signing up, you agree to our <span className="text-[#6C63FF] cursor-pointer">Terms</span> and <span className="text-[#6C63FF] cursor-pointer">Privacy Policy</span>.</p>
    </div>
  );
}
