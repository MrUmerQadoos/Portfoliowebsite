import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, MotionValue } from 'framer-motion';

const images = [
  'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
  'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif',
  'https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
  'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
  'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
  'https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif',
  'https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif',
  'https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif',
  'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
  'https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif',
  'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
  'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
  'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
  'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
  'https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif',
  'https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif',
  'https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif',
  'https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif',
  'https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif',
];

const row1Images = images.slice(0, 11);
const row2Images = images.slice(11);

type MarqueeRowProps = {
  images: string[];
  direction: 'left' | 'right';
  scrollProgress: MotionValue<number>;
  distance?: number;
};

const MarqueeRow: React.FC<MarqueeRowProps> = ({
  images,
  direction,
  scrollProgress,
  distance = 700,
}) => {
  const repeatedImages = [...images, ...images];

  const rawX = useTransform(
    scrollProgress,
    [0, 1],
    direction === 'right' ? [60, -distance] : [-distance, 60]
  );

  const smoothX = useSpring(rawX, {
    stiffness: 45,
    damping: 22,
    mass: 0.8,
  });

  return (
    <div className="relative overflow-hidden">
      <motion.div
        className="flex gap-4 md:gap-5"
        style={{
          x: smoothX,
          willChange: 'transform',
          transform: 'translateZ(0)',
        }}
      >
        {repeatedImages.map((src, i) => (
          <motion.div
            key={`${direction}-${i}`}
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="flex-shrink-0 rounded-[24px] border border-white/8 bg-white/[0.02] p-[5px] shadow-[0_6px_24px_rgba(0,0,0,0.22)]"
            style={{ transform: 'translateZ(0)' }}
          >
            <div className="overflow-hidden rounded-[20px]">
              <img
                src={src}
                alt=""
                loading="lazy"
                draggable={false}
                className="block h-[180px] w-[290px] sm:h-[210px] sm:w-[330px] md:h-[230px] md:w-[370px] lg:h-[250px] lg:w-[400px] object-cover"
                style={{ transform: 'translateZ(0)' }}
              />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

const MarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative overflow-hidden bg-[#0C0C0C] px-4 sm:px-6 md:px-10 lg:px-14 py-16 sm:py-20 md:py-24"
    >
      {/* Soft background glow */}
      <div className="pointer-events-none absolute left-0 top-10 h-56 w-56 rounded-full bg-fuchsia-600/10 blur-[110px]" />
      <div className="pointer-events-none absolute right-0 bottom-10 h-56 w-56 rounded-full bg-violet-500/10 blur-[120px]" />

      {/* Marquee rows only */}
      <div className="relative z-10 space-y-4 md:space-y-5">
        <MarqueeRow
          images={row1Images}
          direction="right"
          scrollProgress={scrollYProgress}
          distance={650}
        />
        <MarqueeRow
          images={row2Images}
          direction="left"
          scrollProgress={scrollYProgress}
          distance={700}
        />
      </div>

      {/* Side fade */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 sm:w-16 md:w-24 bg-gradient-to-r from-[#0C0C0C] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 sm:w-16 md:w-24 bg-gradient-to-l from-[#0C0C0C] to-transparent" />
    </section>
  );
};

export default MarqueeSection;