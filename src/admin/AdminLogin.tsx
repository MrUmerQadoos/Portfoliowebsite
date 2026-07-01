import React, { useState } from 'react';

const ADMIN_PASSWORD = 'umer2024';

interface AdminLoginProps {
  onSuccess: () => void;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onSuccess }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem('admin-auth', 'true');
      onSuccess();
    } else {
      setError('Wrong password. Try again.');
      setPassword('');
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-6"
      style={{ background: '#0C0C0C' }}
    >
      <div
        className="w-full max-w-md rounded-[28px] p-8 sm:p-10 flex flex-col gap-6"
        style={{
          border: '1px solid rgba(255,255,255,0.08)',
          background: 'rgba(255,255,255,0.02)',
        }}
      >
        <div className="text-center">
          <h1
            className="font-black uppercase"
            style={{ color: '#D7E2EA', fontSize: '2rem', letterSpacing: '0.05em' }}
          >
            Admin
          </h1>
          <p
            className="mt-2 text-sm"
            style={{ color: 'rgba(215,226,234,0.45)' }}
          >
            Enter password to continue
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError('');
            }}
            placeholder="Password"
            autoFocus
            className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-white/20"
            style={{ color: '#D7E2EA' }}
          />

          {error && (
            <div
              className="rounded-full px-4 py-2 text-xs font-semibold text-center border border-red-400/20 bg-red-400/10"
              style={{ color: '#f87171' }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-full py-3 font-semibold uppercase tracking-widest text-xs transition-all duration-200 hover:opacity-90"
            style={{
              background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
              color: '#fff',
              border: 'none',
              outline: '2px solid white',
              outlineOffset: '-3px',
            }}
          >
            Enter
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
