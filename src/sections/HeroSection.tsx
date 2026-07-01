import React from 'react';
import FadeIn from '../components/FadeIn';
import ContactButton from '../components/ContactButton';
import Magnet from '../components/Magnet';

const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col"
      style={{ overflowX: 'clip' }}
    >
      {/* ─── Hero Heading ─── */}
      <div className="flex flex-1 flex-col items-center justify-center">
        <FadeIn delay={0.15} y={40}>
          <h1
            className="
              hero-heading
              font-black
              uppercase
              tracking-tight
              leading-none
              whitespace-nowrap
              text-center
              px-3 sm:px-4
            "
            style={{
              fontSize: 'clamp(2.7rem, 15vw, 18vw)',
            }}
          >
            Hi, I&apos;m Umer
          </h1>
        </FadeIn>
      </div>

      {/* ─── Portrait ─── */}
      <div className="relative min-h-[320px] sm:min-h-[380px]">
        <FadeIn
          delay={0.5}
          y={30}
          className="absolute left-1/2 z-10 -translate-x-1/2 bottom-[14px] sm:bottom-[10px] md:bottom-0"
        >
          <Magnet padding={120} strength={2.5}>
            <img
              src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png"
              alt="Umer Qadoos"
              className="
                pointer-events-none
                w-[74vw]
                max-w-[300px]
                translate-y-0
                sm:w-[58vw]
                sm:max-w-[390px]
                sm:translate-y-[4%]
                md:w-[44vw]
                md:max-w-[520px]
                md:translate-y-[10%]
                lg:w-[40vw]
                lg:max-w-[640px]
                lg:translate-y-[12%]
              "
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* ─── Bottom Bar ─── */}
      <div
        className="
          relative z-20
          flex flex-col items-center gap-4
          md:flex-row md:items-end md:justify-between
        "
        style={{
          paddingLeft: 'clamp(16px, 4vw, 48px)',
          paddingRight: 'clamp(16px, 4vw, 48px)',
          paddingBottom: 'clamp(20px, 4vw, 50px)',
        }}
      >
        <FadeIn delay={0.35} y={20}>
          <p
            className="font-light uppercase tracking-wide text-center md:text-left"
            style={{
              color: '#D7E2EA',
              opacity: 0.75,
              fontSize: 'clamp(0.62rem, 1.2vw, 1.08rem)',
              lineHeight: 1.35,
            }}
          >
            <span className="block">Full Stack Developer &amp;</span>
            <span className="block">AI Automation Engineer — Islamabad</span>
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
};

export default HeroSection;