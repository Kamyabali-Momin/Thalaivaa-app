import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Delete } from 'lucide-react';
import clsx from 'clsx';

export function OtpScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const phone = ((location.state as { phone?: string } | null)?.phone) ?? '9106507362';
  const [digits, setDigits] = useState<string>('');

  const handleDigit = (d: string) => {
    if (digits.length >= 6) return;
    const next = digits + d;
    setDigits(next);
    if (next.length === 6) {
      window.setTimeout(() => navigate('/'), 250);
    }
  };

  const handleBackspace = () => {
    setDigits((prev) => prev.slice(0, -1));
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between">
      <div className="px-4 pt-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Back"
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full border border-line flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-ink-900" />
          </button>
          <h1 className="text-[17px] font-semibold text-ink-900 flex-1 text-center pr-10">
            OTP Verification
          </h1>
        </div>

        <div className="mt-8 text-center">
          <p className="text-[15px] text-ink-700">We have sent a verification code to</p>
          <p className="text-[16px] font-bold text-ink-900 mt-1 tabular-nums">
            +91-{phone}
          </p>
        </div>

        <div className="flex justify-center gap-2.5 mt-7">
          {Array.from({ length: 6 }).map((_, i) => {
            const char = digits[i] ?? '';
            const active = i === digits.length;
            return (
              <div
                key={i}
                className={clsx(
                  'w-11 h-12 rounded-xl border-2 flex items-center justify-center text-[18px] font-bold tabular-nums',
                  active ? 'border-ink-900' : 'border-line',
                )}
              >
                {char}
              </div>
            );
          })}
        </div>

        <p className="text-center text-[13px] text-ink-700 mt-6">
          Didn&rsquo;t get the OTP?{' '}
          <span className="text-ink-400">Resend SMS in 19s</span>
        </p>
      </div>

      <div className="pb-4">
        <button
          type="button"
          onClick={() => navigate('/login')}
          className="w-full text-center text-[14px] font-semibold text-brand mb-4"
        >
          Go back to login methods
        </button>

        <div className="bg-[#D1D5DB]/70 p-2 rounded-t-2xl grid grid-cols-3 gap-1.5">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => handleDigit(num)}
              className="h-12 rounded-lg bg-white shadow-sm text-[20px] font-medium text-ink-900 active:bg-surface-muted"
            >
              {num}
            </button>
          ))}
          <div />
          <button
            type="button"
            onClick={() => handleDigit('0')}
            className="h-12 rounded-lg bg-white shadow-sm text-[20px] font-medium text-ink-900 active:bg-surface-muted"
          >
            0
          </button>
          <button
            type="button"
            aria-label="Backspace"
            onClick={handleBackspace}
            className="h-12 rounded-lg flex items-center justify-center text-ink-900 active:bg-white/50"
          >
            <Delete className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
