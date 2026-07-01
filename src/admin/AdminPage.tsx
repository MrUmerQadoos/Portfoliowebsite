import React, { useState, useEffect } from 'react';
import AdminLogin from './AdminLogin';
import ProjectManager from './components/ProjectManager';
import ServiceManager from './components/ServiceManager';

type Tab = 'projects' | 'services';

const AdminPage: React.FC = () => {
  const [authed, setAuthed] = useState(() =>
    sessionStorage.getItem('admin-auth') === 'true'
  );
  const [activeTab, setActiveTab] = useState<Tab>('projects');

  useEffect(() => {
    setAuthed(sessionStorage.getItem('admin-auth') === 'true');
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem('admin-auth');
    setAuthed(false);
  };

  if (!authed) {
    return <AdminLogin onSuccess={() => setAuthed(true)} />;
  }

  return (
    <div style={{ background: '#0C0C0C', minHeight: '100vh', color: '#D7E2EA' }}>
      {/* Top bar */}
      <header
        className="sticky top-0 z-50 flex items-center justify-between px-6 sm:px-10 py-4"
        style={{
          background: 'rgba(12,12,12,0.95)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <div className="flex items-center gap-4">
          <a
            href="/"
            className="text-xs font-semibold uppercase tracking-widest transition-colors duration-200 hover:opacity-70"
            style={{ color: 'rgba(215,226,234,0.6)' }}
          >
            ← Portfolio
          </a>
          <span
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: '#D7E2EA' }}
          >
            Admin
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Tab switcher */}
          <div
            className="flex rounded-full p-1"
            style={{ background: 'rgba(255,255,255,0.04)' }}
          >
            {(['projects', 'services'] as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest transition-all duration-200"
                style={{
                  background: activeTab === tab ? 'rgba(255,255,255,0.08)' : 'transparent',
                  color: activeTab === tab ? '#D7E2EA' : 'rgba(215,226,234,0.45)',
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest border border-white/10 transition-all duration-200 hover:bg-white/5"
            style={{ color: 'rgba(215,226,234,0.6)' }}
          >
            Logout
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-6 sm:px-10 py-10 sm:py-14">
        {activeTab === 'projects' ? <ProjectManager /> : <ServiceManager />}
      </main>
    </div>
  );
};

export default AdminPage;
