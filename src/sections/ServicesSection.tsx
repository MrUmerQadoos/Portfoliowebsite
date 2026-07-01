import React from 'react';
import { motion } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import { useAdminStore } from '../admin/useAdminStore';

const ServicesSection: React.FC = () => {
  const { services } = useAdminStore();

  return (
    <section
      id="price"
      style={{
        background: '#FFFFFF',
        borderTopLeftRadius: 'clamp(40px, 6vw, 60px)',
        borderTopRightRadius: 'clamp(40px, 6vw, 60px)',
        paddingTop: 'clamp(60px, 8vw, 128px)',
        paddingBottom: 'clamp(60px, 8vw, 128px)',
        paddingLeft: 'clamp(30px, 3vw, 40px)',
        paddingRight: 'clamp(30px, 3vw, 40px)',
      }}
    >
      {/* ── Heading centered ── */}
      <FadeIn delay={0} y={40}>
        <h2
          className="font-black uppercase"
          style={{
            color: '#0C0C0C',
            fontSize: 'clamp(3rem, 12vw, 160px)',
            lineHeight: 0.9,
            marginBottom: 'clamp(48px, 8vw, 112px)',
            textAlign: 'center',
          }}
        >
          Services
        </h2>
      </FadeIn>

      {/* ── List — 60px from left ── */}
      <div>
        {services.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.1} y={30}>
            <motion.div
              initial="rest"
              whileHover="hover"
              animate="rest"
              className="relative"
            >
              <motion.div
                className="flex items-start"
                variants={{
                  rest: { x: 0 },
                  hover: { x: 10 },
                }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  gap: 'clamp(16px, 2.5vw, 48px)',
                  paddingTop: 'clamp(28px, 3vw, 52px)',
                  paddingBottom: 'clamp(28px, 3vw, 52px)',
                  marginLeft: '60px',
                  borderBottom: '1px solid rgba(12,12,12,0.14)',
                  ...(i === 0
                    ? { borderTop: '1px solid rgba(12,12,12,0.14)' }
                    : {}),
                }}
              >
                {/* Number */}
                <motion.span
                  className="font-black flex-shrink-0"
                  variants={{
                    rest: { scale: 1 },
                    hover: { scale: 1.05 },
                  }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    color: '#0C0C0C',
                    fontSize: 'clamp(3.5rem, 10vw, 140px)',
                    lineHeight: 1,
                  }}
                >
                  {service.number}
                </motion.span>

                {/* Content */}
                <div
                  className="flex flex-col"
                  style={{
                    gap: 'clamp(6px, 0.8vw, 14px)',
                    paddingTop: 'clamp(6px, 0.8vw, 16px)',
                    minWidth: 0,
                  }}
                >
                  <motion.h3
                    className="font-semibold uppercase"
                    variants={{
                      rest: { x: 0 },
                      hover: { x: 6 },
                    }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      color: '#0C0C0C',
                      fontSize: 'clamp(1.1rem, 2vw, 2.1rem)',
                      letterSpacing: '0.07em',
                      lineHeight: 1.05,
                    }}
                  >
                    {service.name}
                  </motion.h3>

                  <motion.p
                    className="font-light leading-relaxed"
                    variants={{
                      rest: { opacity: 0.58, y: 0 },
                      hover: { opacity: 0.75, y: 2 },
                    }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      color: '#0C0C0C',
                      fontSize: 'clamp(0.9rem, 1.2vw, 1.15rem)',
                      maxWidth: '520px',
                    }}
                  >
                    {service.description}
                  </motion.p>
                </div>
              </motion.div>

              {/* Animated accent line on hover */}
              <motion.div
                className="absolute bottom-0 h-[2px] rounded-full"
                variants={{
                  rest: { width: 0, opacity: 0 },
                  hover: { width: '140px', opacity: 1 },
                }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  left: '60px',
                  background:
                    'linear-gradient(90deg, #0C0C0C 0%, rgba(12,12,12,0.2) 100%)',
                }}
              />
            </motion.div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;