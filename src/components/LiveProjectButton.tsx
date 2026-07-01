import React from 'react';

const LiveProjectButton: React.FC = () => {
  return (
    <a
      href="#"
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest transition-all duration-300 hover:bg-white/10 hover:border-white/20"
      style={{ color: 'rgba(215,226,234,0.7)' }}
    >
      <span>Live Project</span>
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      >
        <path d="M7 17L17 7" />
        <path d="M7 7h10v10" />
      </svg>
    </a>
  );
};

export default LiveProjectButton;
