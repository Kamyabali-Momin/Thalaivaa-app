import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Mail } from 'lucide-react';

export function LoginScreen() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');

  return (
    <div className="min-h-screen bg-black flex flex-col justify-between text-white">
      {/* Top Hero */}
      <div className="relative pt-4 pb-6 px-4 text-center flex-1 flex flex-col justify-between overflow-hidden">
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-4 py-1.5 rounded-full bg-white/15 border border-white/15 text-[13px] font-semibold text-white"
          >
            Skip
          </button>
        </div>

        <div className="my-4 flex flex-col items-center">
          <img
            src="/brand/logo.png"
            alt="Thalaivaa — The South Indian Restaurant"
            className="h-14 object-contain mb-3"
          />
          <h1 className="text-[24px] font-display font-bold leading-[1.2] tracking-tight">
            AUTHENTIC FLAVORS,
            <br />
            WARM HOSPITALITY
          </h1>
          <p className="mt-2 text-[13px] text-gold-bright font-medium">
            Where every guest is family
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[340px] h-[180px] rounded-2xl overflow-hidden">
          <img
            src="/brand/images/dosa-spread.jpg"
            alt="Thalaivaa authentic South Indian spread"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute bottom-3 inset-x-0 flex justify-center gap-1.5">
            {[0, 1, 2, 3, 4].map((dot) => (
              <span
                key={dot}
                className={dot === 0 ? 'w-2 h-2 rounded-full bg-white' : 'w-1.5 h-1.5 rounded-full bg-white/45'}
              />
            ))}
          </div>
        </div>
      </div>

      {/* White Bottom Auth Sheet */}
      <div className="bg-white text-ink-900 rounded-t-[24px] px-5 pt-6 pb-8 space-y-4">
        <h2 className="text-[17px] font-bold text-center text-ink-900">
          Log in or sign up
        </h2>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            className="h-12 px-3 rounded-xl border border-line bg-white flex items-center gap-1.5 shrink-0"
          >
            <span className="text-[18px]">🇮🇳</span>
            <ChevronDown className="w-4 h-4 text-ink-500" />
          </button>

          <div className="flex-1 h-12 rounded-xl border border-line px-3.5 flex items-center gap-2">
            <span className="text-[14px] font-semibold text-ink-900">+91</span>
            <input
              type="tel"
              maxLength={10}
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
              placeholder="Enter Mobile Number"
              className="w-full bg-transparent text-[14px] text-ink-900 placeholder:text-ink-400 focus:outline-none tabular-nums"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('/otp', { state: { phone: phone || '9106507362' } })}
          className="w-full h-12 rounded-xl bg-brand text-white text-[15px] font-bold shadow-sm active:scale-[0.99] transition-transform"
        >
          Continue
        </button>

        <div className="grid grid-cols-3 gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="h-11 rounded-xl bg-surface-sunken border border-line/70 flex items-center justify-center font-bold text-[16px]"
          >
            G
          </button>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="h-11 rounded-xl bg-surface-sunken border border-line/70 flex items-center justify-center font-bold text-[16px]"
          >
            
          </button>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="h-11 rounded-xl bg-surface-sunken border border-line/70 flex items-center justify-center text-brand"
          >
            <Mail className="w-5 h-5" />
          </button>
        </div>

        <p className="text-center text-[11px] text-ink-500 leading-relaxed pt-1">
          By continuing, you agree to our
          <br />
          <span className="underline decoration-dotted">Terms of Service</span> &nbsp;{' '}
          <span className="underline decoration-dotted">Privacy Policy</span> &nbsp;{' '}
          <span className="underline decoration-dotted">Content Policies</span>
        </p>
      </div>
    </div>
  );
}
