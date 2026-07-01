import React from 'react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#price' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const Navbar: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-[9999]">
      {/* outer spacing from screen */}
      <div
        style={{
          paddingLeft: 'clamp(16px, 4vw, 40px)',
          paddingRight: 'clamp(16px, 4vw, 40px)',
          paddingTop: '0px',
        }}
      >
        <nav className="w-full">
          {/* navbar pill */}
          <div
            className="w-full rounded-full border border-white/10 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.28)]"
            style={{
              background: 'rgba(12,12,12,0.84)',
            }}
          >
            <div className="overflow-x-auto">
              <div className="flex min-w-max items-center justify-between gap-6 px-6 md:px-8 py-4">
                {navLinks.map((link, index) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="
                      group
                      relative
                      whitespace-nowrap
                      text-[10px] sm:text-xs md:text-sm lg:text-base
                      font-semibold
                      uppercase
                      tracking-[0.12em] sm:tracking-[0.16em] md:tracking-[0.18em]
                      transition-all
                      duration-300
                      hover:opacity-65
                    "
                    style={{
                      color: '#D7E2EA',
                      transitionDelay: `${index * 40}ms`,
                    }}
                  >
                    {link.label}

                    <span
                      className="
                        absolute
                        left-0
                        -bottom-1
                        h-[1.5px]
                        w-0
                        rounded-full
                        transition-all
                        duration-300
                        group-hover:w-full
                      "
                      style={{ background: '#B600A8' }}
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* line under navbar */}
          <div
            className="mt-3 h-px w-full"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(182,0,168,0.35), rgba(215,226,234,0.14), transparent)',
            }}
          />
        </nav>
      </div>
    </header>
  );
};

export default Navbar;