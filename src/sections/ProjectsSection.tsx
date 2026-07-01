import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';
import { useAdminStore, Project } from '../admin/useAdminStore';

const ProjectCard: React.FC<{
  project: Project;
  index: number;
  totalCards: number;
  range: [number, number];
  targetScale: number;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
}> = ({ project, index, range, targetScale, progress }) => {
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      className="h-[85vh] flex items-start justify-center"
      style={{ position: 'sticky', top: 0 }}
    >
      <motion.div
        className="w-full max-w-7xl mx-auto flex flex-col"
        style={{
          background: '#0C0C0C',
          border: '2px solid #D7E2EA',
          borderRadius: 'clamp(28px, 4vw, 60px)',
          padding: 'clamp(18px, 2.5vw, 36px)',
          gap: 'clamp(14px, 2vw, 28px)',
          scale,
          position: 'sticky',
          top: `${96 + index * 28}px`,
          transformOrigin: 'top center',
        }}
      >
        {/* ── Top row ── */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8">

            {/* Number */}
            <span
              className="hero-heading font-black"
              style={{
                fontSize: 'clamp(2.5rem, 8vw, 110px)',
                lineHeight: 1,
              }}
            >
              {project.number}
            </span>

            {/* Info */}
            <div className="flex flex-col gap-1">
              <span
                className="uppercase tracking-widest"
                style={{
                  color: '#D7E2EA',
                  opacity: 0.5,
                  fontSize: 'clamp(0.65rem, 0.9vw, 0.82rem)',
                  fontWeight: 300,
                }}
              >
                {project.category}
              </span>

              <span
                className="uppercase font-semibold"
                style={{
                  color: '#D7E2EA',
                  fontSize: 'clamp(1rem, 2vw, 1.6rem)',
                  letterSpacing: '0.05em',
                }}
              >
                {project.name}
              </span>

              <span
                className="font-light"
                style={{
                  color: '#D7E2EA',
                  opacity: 0.38,
                  fontSize: 'clamp(0.6rem, 0.85vw, 0.78rem)',
                  letterSpacing: '0.06em',
                }}
              >
                {project.tech}
              </span>
            </div>
          </div>

          <LiveProjectButton />
        </div>

        {/* ── Image grid ── */}
        <div
          className="flex flex-1 min-h-0"
          style={{ gap: 'clamp(10px, 1.5vw, 20px)' }}
        >
          {/* Left column */}
          <div
            className="flex flex-col w-[40%]"
            style={{ gap: 'clamp(10px, 1.5vw, 20px)' }}
          >
            <div
              className="overflow-hidden flex-shrink-0"
              style={{
                borderRadius: 'clamp(20px, 3vw, 48px)',
                height: 'clamp(120px, 15vw, 220px)',
              }}
            >
              <img
                src={project.col1Image1}
                alt=""
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div
              className="overflow-hidden flex-shrink-0"
              style={{
                borderRadius: 'clamp(20px, 3vw, 48px)',
                height: 'clamp(150px, 20vw, 320px)',
              }}
            >
              <img
                src={project.col1Image2}
                alt=""
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right column */}
          <div
            className="w-[60%] overflow-hidden"
            style={{ borderRadius: 'clamp(20px, 3vw, 48px)' }}
          >
            <img
              src={project.col2Image}
              alt=""
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const ProjectsSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { projects } = useAdminStore();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const totalCards = projects.length;

  return (
    <section
      id="projects"
      ref={containerRef}
      style={{
        background: '#0C0C0C',
        borderTopLeftRadius: 'clamp(40px, 6vw, 60px)',
        borderTopRightRadius: 'clamp(40px, 6vw, 60px)',
        marginTop: 'clamp(-40px, -3.5vw, -56px)',
        position: 'relative',
        zIndex: 10,
        paddingLeft: 'clamp(30px, 5vw, 80px)',
        paddingRight: 'clamp(30px, 5vw, 80px)',
        paddingTop: 'clamp(60px, 8vw, 128px)',
        paddingBottom: 'clamp(60px, 8vw, 128px)',
      }}
    >
      <FadeIn delay={0} y={40} className="mb-16 sm:mb-20 md:mb-28">
        <h2
          className="hero-heading font-black uppercase text-center leading-none tracking-tight"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Projects
        </h2>
      </FadeIn>

      {projects.map((project, i) => {
        const targetScale = 1 - (totalCards - 1 - i) * 0.03;
        const start = i / totalCards;
        const end = (i + 1) / totalCards;

        return (
          <ProjectCard
            key={project.number}
            project={project}
            index={i}
            totalCards={totalCards}
            range={[start, end]}
            targetScale={targetScale}
            progress={scrollYProgress}
          />
        );
      })}
    </section>
  );
};

export default ProjectsSection;