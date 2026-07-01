import React, { useEffect, useState } from 'react';
import FadeIn from '../components/FadeIn';

const WHATSAPP_NUMBER = '923185563461';
const PHONE_DISPLAY = '+92 318 556 3461';
const EMAIL = 'umerqadoos74@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/umer-qadoos-28b84a216/';

const ContactSection: React.FC = () => {
  const [showLinks, setShowLinks] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    const handleOpenContactPanel = () => {
      setShowLinks(true);
    };

    window.addEventListener('open-contact-panel', handleOpenContactPanel);

    return () => {
      window.removeEventListener('open-contact-panel', handleOpenContactPanel);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(EMAIL);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = EMAIL;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }

      setShowLinks(true);
      setEmailCopied(true);

      setTimeout(() => {
        setEmailCopied(false);
      }, 2200);
    } catch (error) {
      console.error('Failed to copy email:', error);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden flex flex-col items-center justify-center"
      style={{
        minHeight: '80vh',
        paddingTop: 'clamp(60px, 10vw, 140px)',
        paddingBottom: 'clamp(60px, 10vw, 140px)',
        paddingLeft: 'clamp(24px, 4vw, 60px)',
        paddingRight: 'clamp(24px, 4vw, 60px)',
      }}
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-violet-600/10 blur-[160px]" />
      <div className="pointer-events-none absolute -left-10 bottom-10 h-56 w-56 rounded-full bg-fuchsia-600/8 blur-[120px]" />
      <div className="pointer-events-none absolute right-0 top-10 h-60 w-60 rounded-full bg-orange-500/6 blur-[130px]" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl">
        <FadeIn delay={0} y={20}>
          <span
            className="inline-block rounded-full border border-white/10 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.3em] mb-8"
            style={{ color: 'rgba(215,226,234,0.6)' }}
          >
            Get In Touch
          </span>
        </FadeIn>

        <FadeIn delay={0.1} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{
              fontSize: 'clamp(3rem, 12vw, 140px)',
              marginBottom: 'clamp(20px, 3vw, 36px)',
            }}
          >
            Let&apos;s Talk
          </h2>
        </FadeIn>

        <FadeIn delay={0.2} y={30}>
          <p
            className="font-light leading-relaxed max-w-xl mx-auto"
            style={{
              color: '#D7E2EA',
              opacity: 0.65,
              fontSize: 'clamp(0.95rem, 1.4vw, 1.15rem)',
              marginBottom: 'clamp(28px, 4vw, 48px)',
            }}
          >
            Ready to bring your vision to life? Whether it&apos;s 3D, branding, motion,
            or web — let&apos;s create something extraordinary together.
          </p>
        </FadeIn>

        {/* Main contact toggle button */}
        <FadeIn delay={0.3} y={20}>
          <button
            type="button"
            onClick={() => setShowLinks((prev) => !prev)}
            className="cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-[0px_6px_20px_rgba(181,1,167,0.4)]"
            style={{
              background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
              boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
              outline: '2px solid white',
              outlineOffset: '-3px',
              borderRadius: '9999px',
              padding: '18px 48px',
              color: '#FFFFFF',
              fontWeight: 600,
              fontSize: 'clamp(0.85rem, 1.1vw, 1.05rem)',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              border: 'none',
            }}
          >
            {showLinks ? 'Close' : 'Contact Me'}
          </button>
        </FadeIn>

        {/* Contact actions */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 overflow-hidden transition-all duration-500 ease-out"
          style={{
            maxHeight: showLinks ? '320px' : '0px',
            opacity: showLinks ? 1 : 0,
            marginTop: showLinks ? 'clamp(28px, 4vw, 48px)' : '0px',
            transform: showLinks ? 'translateY(0)' : 'translateY(-12px)',
          }}
        >
          {/* WhatsApp */}
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.04] backdrop-blur-sm transition-all duration-300 hover:bg-white/[0.08] hover:border-white/20 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
            style={{
              padding: '14px 28px',
              textDecoration: 'none',
            }}
          >
            <span
              className="transition-colors duration-300 group-hover:text-white"
              style={{ color: 'rgba(215,226,234,0.6)' }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </span>

            <span
              className="font-medium uppercase tracking-[0.14em] transition-colors duration-300 group-hover:text-white"
              style={{
                color: 'rgba(215,226,234,0.75)',
                fontSize: '0.82rem',
              }}
            >
              WhatsApp
            </span>
          </a>

          {/* Email copy button */}
          <button
            type="button"
            onClick={handleCopyEmail}
            className="group flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.04] backdrop-blur-sm transition-all duration-300 hover:bg-white/[0.08] hover:border-white/20 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
            style={{
              padding: '14px 28px',
            }}
          >
            <span
              className="transition-colors duration-300 group-hover:text-white"
              style={{ color: 'rgba(215,226,234,0.6)' }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M22 4L12 13 2 4" />
              </svg>
            </span>

            <span
              className="font-medium uppercase tracking-[0.14em] transition-colors duration-300 group-hover:text-white"
              style={{
                color: 'rgba(215,226,234,0.75)',
                fontSize: '0.82rem',
              }}
            >
              Email
            </span>
          </button>

          {/* LinkedIn */}
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.04] backdrop-blur-sm transition-all duration-300 hover:bg-white/[0.08] hover:border-white/20 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
            style={{
              padding: '14px 28px',
              textDecoration: 'none',
            }}
          >
            <span
              className="transition-colors duration-300 group-hover:text-white"
              style={{ color: 'rgba(215,226,234,0.6)' }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </span>

            <span
              className="font-medium uppercase tracking-[0.14em] transition-colors duration-300 group-hover:text-white"
              style={{
                color: 'rgba(215,226,234,0.75)',
                fontSize: '0.82rem',
              }}
            >
              LinkedIn
            </span>
          </a>
        </div>

        {/* Copy message */}
        <div
          className="overflow-hidden transition-all duration-300"
          style={{
            maxHeight: emailCopied ? '80px' : '0px',
            opacity: emailCopied ? 1 : 0,
            marginTop: emailCopied ? '16px' : '0px',
          }}
        >
          <p
            className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-5 py-3"
            style={{
              color: '#D7E2EA',
              fontSize: '0.9rem',
              letterSpacing: '0.04em',
            }}
          >
            Email copied — {EMAIL}
          </p>
        </div>

        {/* Direct info */}
        <div
          className="flex flex-col items-center gap-2 overflow-hidden transition-all duration-500 ease-out"
          style={{
            maxHeight: showLinks ? '200px' : '0px',
            opacity: showLinks ? 1 : 0,
            marginTop: showLinks ? 'clamp(16px, 2vw, 28px)' : '0px',
          }}
        >
          <p
            className="font-light"
            style={{
              color: 'rgba(215,226,234,0.4)',
              fontSize: '0.82rem',
              letterSpacing: '0.08em',
            }}
          >
            {PHONE_DISPLAY}
          </p>
          <p
            className="font-light"
            style={{
              color: 'rgba(215,226,234,0.4)',
              fontSize: '0.82rem',
              letterSpacing: '0.08em',
            }}
          >
            {EMAIL}
          </p>
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(182,0,168,0.25), rgba(215,226,234,0.1), transparent)',
        }}
      />
    </section>
  );
};

export default ContactSection;