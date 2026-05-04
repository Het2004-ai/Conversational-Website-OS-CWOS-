import { useState } from 'react';
import { Calendar, Clock, CheckCircle } from 'lucide-react';

const timeSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM'];
const days = ['Mon Dec 16', 'Tue Dec 17', 'Wed Dec 18', 'Thu Dec 19', 'Fri Dec 20'];

export default function DemoForm() {
  const [step, setStep] = useState<'form' | 'time' | 'success'>('form');
  const [selectedDay, setSelectedDay] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  if (step === 'success') {
    return (
      <div className="w-full rounded-[24px] p-6 text-center dynamic-card-enter"
        style={{ background: '#E0E5EC', boxShadow: '9px 9px 16px rgb(163,177,198,0.6), -9px -9px 16px rgba(255,255,255,0.5)' }}>
        <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3"
          style={{ boxShadow: 'inset 6px 6px 10px rgb(163,177,198,0.6), inset -6px -6px 10px rgba(255,255,255,0.5)' }}>
          <CheckCircle size={28} className="text-[#38B2AC]" />
        </div>
        <h3 className="font-extrabold text-lg text-[#3D4852] font-display mb-1">Demo Booked! 🎉</h3>
        <p className="text-sm text-[#6B7280]">
          You're all set for <strong>{selectedDay}</strong> at <strong>{selectedTime}</strong>.
          We'll send a calendar invite to <strong>{email}</strong>.
        </p>
      </div>
    );
  }

  if (step === 'time') {
    return (
      <div className="w-full rounded-[24px] p-5 dynamic-card-enter space-y-4"
        style={{ background: '#E0E5EC', boxShadow: '9px 9px 16px rgb(163,177,198,0.6), -9px -9px 16px rgba(255,255,255,0.5)' }}>
        <div className="flex items-center gap-2 mb-2">
          <Calendar size={16} className="text-[#6C63FF]" />
          <p className="font-bold text-sm text-[#3D4852] font-display">Pick a day</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {days.map(d => (
            <button key={d} onClick={() => setSelectedDay(d)}
              className={`px-3 py-1.5 rounded-2xl text-xs font-medium transition-all duration-300 ${selectedDay === d ? 'text-white' : 'text-[#6B7280]'}`}
              style={{
                background: selectedDay === d ? '#6C63FF' : '#E0E5EC',
                boxShadow: selectedDay === d
                  ? '5px 5px 10px rgb(163,177,198,0.5),-5px -5px 10px rgba(255,255,255,0.4)'
                  : 'inset 4px 4px 8px rgb(163,177,198,0.55), inset -4px -4px 8px rgba(255,255,255,0.45)',
              }}>{d}</button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Clock size={16} className="text-[#6C63FF]" />
          <p className="font-bold text-sm text-[#3D4852] font-display">Pick a time</p>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {timeSlots.map(t => (
            <button key={t} onClick={() => setSelectedTime(t)}
              className={`py-2 rounded-2xl text-xs font-medium transition-all duration-300 ${selectedTime === t ? 'text-white' : 'text-[#6B7280]'}`}
              style={{
                background: selectedTime === t ? '#6C63FF' : '#E0E5EC',
                boxShadow: selectedTime === t
                  ? '4px 4px 8px rgb(163,177,198,0.5),-4px -4px 8px rgba(255,255,255,0.4)'
                  : 'inset 3px 3px 6px rgb(163,177,198,0.55), inset -3px -3px 6px rgba(255,255,255,0.45)',
              }}>{t}</button>
          ))}
        </div>
        <button
          disabled={!selectedDay || !selectedTime}
          onClick={() => setStep('success')}
          className="w-full py-3 rounded-2xl font-bold text-sm text-white transition-all duration-300 disabled:opacity-40 active:translate-y-0.5"
          style={{ background: '#6C63FF', boxShadow: '6px 6px 12px rgb(163,177,198,0.5), -6px -6px 12px rgba(255,255,255,0.4)' }}
        >
          Confirm Booking
        </button>
      </div>
    );
  }

  return (
    <div className="w-full rounded-[24px] p-5 dynamic-card-enter space-y-3"
      style={{ background: '#E0E5EC', boxShadow: '9px 9px 16px rgb(163,177,198,0.6), -9px -9px 16px rgba(255,255,255,0.5)' }}>
      <p className="font-bold text-sm text-[#3D4852] font-display">📅 Book Your Demo</p>
      {[
        { placeholder: 'Your full name', value: name, onChange: setName },
        { placeholder: 'Work email', value: email, onChange: setEmail },
      ].map(({ placeholder, value, onChange }) => (
        <input key={placeholder} type={placeholder.includes('email') ? 'email' : 'text'}
          placeholder={placeholder} value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-4 py-2.5 rounded-2xl text-sm text-[#3D4852] placeholder-[#A0AEC0] bg-[#E0E5EC] outline-none transition-all duration-300 focus:ring-2 focus:ring-[#6C63FF] focus:ring-offset-2 focus:ring-offset-[#E0E5EC]"
          style={{ boxShadow: 'inset 6px 6px 10px rgb(163,177,198,0.6), inset -6px -6px 10px rgba(255,255,255,0.5)' }}
        />
      ))}
      <button
        disabled={!name || !email}
        onClick={() => setStep('time')}
        className="w-full py-3 rounded-2xl font-bold text-sm text-white transition-all duration-300 disabled:opacity-40 active:translate-y-0.5"
        style={{ background: '#6C63FF', boxShadow: '6px 6px 12px rgb(163,177,198,0.5), -6px -6px 12px rgba(255,255,255,0.4)' }}
      >
        Choose Time Slot →
      </button>
    </div>
  );
}
