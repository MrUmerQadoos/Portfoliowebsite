
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';



const projectVideoMap: Record<string, string> = {
  'Modern Dental Clinic':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/dentalblu.mp4',

  'Imperial VPN':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/vppnlight.mp4',

  'Relocation Card':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/fiancnecardportelArea.mp4',

  'Silent Velocity':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/teslacarwhite.mp4',

  'F1 Driver Profile':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/racingcarredArea.mp4',

  'Hands Touch God':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/handstouchgodArea.mp4',

  'Remote Dev Team':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/remotedevteamArea.mp4',

  'Routine Coach':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/routinecoach.mp4',

  'Glasses Store':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/glassesstoreArea.mp4',

  'Halo Sound':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/Halo%20Sound.mp4',

  'Editorial':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/eurwareeditorial.mp4',

  'Natural Cursor Reveal':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/cursornaturerevealArea.mp4',

  'Portfolio of Future':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/pportolfiooofutureArea.mp4',

  'Prompt Kris':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/ppromptkris.mp4',

  'Agent Grove':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/Agent%20Grove.mp4',

  'VPN Site':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/vpnsiteArea.mp4',

  'Creative Designer':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/creativedeisngerArea.mp4',

  'Build Unit':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/Build%20UnitArea.mp4',

  'Swim Dmitri':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/swimndmitriys.mp4',

  'Marea':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/mareamarea.mp4',

  'Iceberg':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/avideos/icebergArea.mp4',

  'Galaxy Home':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/uploaded/galaxyhome.mp4',

  'Adaptive Learning':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/AdaptiveLearning.mp4',

  'Clean Shot 01':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/CleanShot%202026-07-16%20at%2013.18.53.mp4',

  'Mezzanine':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/mezzanine%20(1).mp4',

  'Agent Crew':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/Agent%20CrewArea.mp4',

  'AI Light':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/ailight123Area.mp4',

  'Aesthetic Dental':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/asthetic%20dental.mp4',

  'Sentinel':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/Sentinel.mp4',

  'Dream Voices AI':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/DreamVoicesai.mp4',

  'Urban Jungle':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/uploaded/urbanjungleArea.mp4',

  'Custom Spaces':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/Custom%20SpacesArea.mp4',

  'In The Clouds':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/inthecloudsna.mp4',

  'Synth':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/synthArea.mp4',

  'Planet Scroll':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/uploaded/planetscrollArea.mp4',

  'FE42':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/fe42Area.mp4',

  'Trust Flow':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/trustflowginArea.mp4',

  'Wellness Device':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/Wellness%20Device%20.mp4',

  'Clean Shot 02':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/CleanShot%202026-07-31%20at%2007.43.14.mp4',

  'Digital Director':
    'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/digitaldirector.mp4',
};

/* =========================================================
   PROJECT TYPE
   ========================================================= */

type Project = {
  number: string;
  category: string;
  name: string;
  tech: string;
  video: string;
};



const projects: Project[] = [
  {
    number: '01',
    category: 'Healthcare',
    name: 'Modern Dental Clinic',
    tech: '3D Web Experience',
    video: projectVideoMap['Modern Dental Clinic'],
  },
  {
    number: '02',
    category: 'Cybersecurity',
    name: 'Imperial VPN',
    tech: 'Interactive Interface',
    video: projectVideoMap['Imperial VPN'],
  },
  {
    number: '03',
    category: 'Finance',
    name: 'Relocation Card',
    tech: 'Financial Interface',
    video: projectVideoMap['Relocation Card'],
  },
  {
    number: '04',
    category: 'Technology',
    name: 'Silent Velocity',
    tech: 'Automotive Experience',
    video: projectVideoMap['Silent Velocity'],
  },
  {
    number: '05',
    category: 'Sports',
    name: 'F1 Driver Profile',
    tech: 'Sports Experience',
    video: projectVideoMap['F1 Driver Profile'],
  },
  {
    number: '06',
    category: 'Creative',
    name: 'Hands Touch God',
    tech: 'Visual Experience',
    video: projectVideoMap['Hands Touch God'],
  },
  {
    number: '07',
    category: 'Technology',
    name: 'Remote Dev Team',
    tech: 'SaaS Experience',
    video: projectVideoMap['Remote Dev Team'],
  },
  {
    number: '08',
    category: 'Wellness',
    name: 'Routine Coach',
    tech: 'Wellness Platform',
    video: projectVideoMap['Routine Coach'],
  },
  {
    number: '09',
    category: 'Fashion',
    name: 'Glasses Store',
    tech: 'Ecommerce Experience',
    video: projectVideoMap['Glasses Store'],
  },
  {
    number: '10',
    category: 'Music',
    name: 'Halo Sound',
    tech: 'Audio Experience',
    video: projectVideoMap['Halo Sound'],
  },
  {
    number: '11',
    category: 'Fashion',
    name: 'Editorial',
    tech: 'Creative Direction',
    video: projectVideoMap['Editorial'],
  },
  {
    number: '12',
    category: 'Portfolio',
    name: 'Natural Cursor Reveal',
    tech: 'Interactive Motion',
    video: projectVideoMap['Natural Cursor Reveal'],
  },
  {
    number: '13',
    category: 'Portfolio',
    name: 'Portfolio of Future',
    tech: 'Creative Portfolio',
    video: projectVideoMap['Portfolio of Future'],
  },
  {
    number: '14',
    category: 'AI',
    name: 'Prompt Kris',
    tech: 'AI Experience',
    video: projectVideoMap['Prompt Kris'],
  },


  {
    number: '15',
    category: 'AI',
    name: 'Agent Grove',
    tech: 'AI Platform',
    video: projectVideoMap['Agent Grove'],
  },
  {
    number: '16',
    category: 'Cybersecurity',
    name: 'VPN Site',
    tech: 'Security Platform',
    video: projectVideoMap['VPN Site'],
  },
  {
    number: '17',
    category: 'Creative',
    name: 'Creative Designer',
    tech: 'Design Portfolio',
    video: projectVideoMap['Creative Designer'],
  },
  {
    number: '18',
    category: 'Technology',
    name: 'Build Unit',
    tech: 'Digital Platform',
    video: projectVideoMap['Build Unit'],
  },
  {
    number: '19',
    category: 'Lifestyle',
    name: 'Swim Dmitri',
    tech: 'Lifestyle Experience',
    video: projectVideoMap['Swim Dmitri'],
  },
  {
    number: '20',
    category: 'Creative',
    name: 'Marea',
    tech: 'Visual Experience',
    video: projectVideoMap['Marea'],
  },
  {
    number: '21',
    category: '3D',
    name: 'Iceberg',
    tech: '3D Experience',
    video: projectVideoMap['Iceberg'],
  },
  {
    number: '22',
    category: 'Creative',
    name: 'Galaxy Home',
    tech: 'Immersive Web',
    video: projectVideoMap['Galaxy Home'],
  },
  {
    number: '23',
    category: 'Education',
    name: 'Adaptive Learning',
    tech: 'Learning Platform',
    video: projectVideoMap['Adaptive Learning'],
  },
  {
    number: '24',
    category: 'Creative',
    name: 'Clean Shot 01',
    tech: 'Motion Design',
    video: projectVideoMap['Clean Shot 01'],
  },
  {
    number: '25',
    category: '3D',
    name: 'Mezzanine',
    tech: '3D Web Experience',
    video: projectVideoMap['Mezzanine'],
  },
  {
    number: '26',
    category: 'AI',
    name: 'Agent Crew',
    tech: 'AI Platform',
    video: projectVideoMap['Agent Crew'],
  },
  {
    number: '27',
    category: 'Technology',
    name: 'AI Light',
    tech: 'AI Experience',
    video: projectVideoMap['AI Light'],
  },
  {
    number: '28',
    category: 'Healthcare',
    name: 'Aesthetic Dental',
    tech: 'Healthcare Experience',
    video: projectVideoMap['Aesthetic Dental'],
  },
  {
    number: '29',
    category: 'Security',
    name: 'Sentinel',
    tech: 'Security Platform',
    video: projectVideoMap['Sentinel'],
  },
  {
    number: '30',
    category: 'AI',
    name: 'Dream Voices AI',
    tech: 'AI Audio Experience',
    video: projectVideoMap['Dream Voices AI'],
  },
  {
    number: '31',
    category: 'Nature',
    name: 'Urban Jungle',
    tech: 'Immersive Experience',
    video: projectVideoMap['Urban Jungle'],
  },
  {
    number: '32',
    category: 'Architecture',
    name: 'Custom Spaces',
    tech: 'Spatial Experience',
    video: projectVideoMap['Custom Spaces'],
  },
  {
    number: '33',
    category: 'Cloud',
    name: 'In The Clouds',
    tech: 'Immersive Web',
    video: projectVideoMap['In The Clouds'],
  },
  {
    number: '34',
    category: 'Music',
    name: 'Synth',
    tech: 'Audio Experience',
    video: projectVideoMap['Synth'],
  },
  {
    number: '35',
    category: '3D',
    name: 'Planet Scroll',
    tech: '3D Experience',
    video: projectVideoMap['Planet Scroll'],
  },
  {
    number: '36',
    category: 'Creative',
    name: 'FE42',
    tech: 'Interactive Experience',
    video: projectVideoMap['FE42'],
  },
  {
    number: '37',
    category: 'Fintech',
    name: 'Trust Flow',
    tech: 'Financial Platform',
    video: projectVideoMap['Trust Flow'],
  },
  {
    number: '38',
    category: 'Wellness',
    name: 'Wellness Device',
    tech: 'Health Technology',
    video: projectVideoMap['Wellness Device'],
  },
  {
    number: '39',
    category: 'Creative',
    name: 'Clean Shot 02',
    tech: 'Motion Design',
    video: projectVideoMap['Clean Shot 02'],
  },
  {
    number: '40',
    category: 'Creative',
    name: 'Digital Director',
    tech: 'Digital Experience',
    video: projectVideoMap['Digital Director'],
  },
];

/* =========================================================
   PROJECT CARD
   ========================================================= */

const ProjectCard: React.FC<{
  project: Project;
  index: number;
  totalCards: number;
  range: [number, number];
  targetScale: number;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
}> = ({
  project,
  index,
  range,
  targetScale,
  progress,
}) => {
    const scale = useTransform(progress, range, [1, targetScale]);

    return (
      <div
        className="min-h-screen flex items-start justify-center"
        style={{
          position: 'sticky',
          top: 0,
        }}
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
            top: 'clamp(24px, 5vh, 70px)',
            transformOrigin: 'top center',
          }}
        >
          {/* HEADER */}
          <div className="flex items-start justify-between gap-6 shrink-0">
            {/* NUMBER */}
            <span
              className="hero-heading font-black"
              style={{
                fontSize: 'clamp(2.5rem, 7vw, 100px)',
                lineHeight: 1,
                color: '#D7E2EA',
              }}
            >
              {project.number}
            </span>

            {/* INFO */}
            <div className="flex flex-col gap-1 text-right">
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

          {/* =================================================
            SQUARE VIDEO
            Full video is visible with object-contain.
            ================================================= */}
          <div className="w-full flex justify-center">
            <div
              className="relative w-full max-w-[760px] aspect-square overflow-hidden bg-black"
              style={{
                borderRadius: 'clamp(20px, 3vw, 48px)',
                border: '1px solid rgba(215, 226, 234, 0.12)',
              }}
            >
              <video
                key={project.video}
                src={project.video}
                className="absolute inset-0 w-full h-full object-contain"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                controls={false}
                onError={(event) => {
                  console.error(
                    `Failed to load project video: ${project.name}`,
                    project.video,
                    event
                  );
                }}
              />

              {/* PROJECT NAME */}
              <div className="absolute left-4 bottom-4 md:left-6 md:bottom-6 pointer-events-none">
                <div
                  className="px-4 py-2 rounded-full backdrop-blur-md"
                  style={{
                    background: 'rgba(12, 12, 12, 0.72)',
                    border: '1px solid rgba(215, 226, 234, 0.2)',
                  }}
                >
                  <span
                    className="uppercase font-semibold tracking-wider"
                    style={{
                      color: '#D7E2EA',
                      fontSize: 'clamp(0.65rem, 1vw, 0.85rem)',
                    }}
                  >
                    {project.name}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  };

/* =========================================================
   PROJECTS SECTION
   ========================================================= */

const ProjectsSection: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);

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
        paddingLeft: 'clamp(20px, 5vw, 80px)',
        paddingRight: 'clamp(20px, 5vw, 80px)',
        paddingTop: 'clamp(60px, 8vw, 128px)',
        paddingBottom: 'clamp(60px, 8vw, 128px)',
      }}
    >
      {/* TITLE */}
      <h2
        className="hero-heading font-black uppercase text-center leading-none tracking-tight"
        style={{
          fontSize: 'clamp(3rem, 12vw, 160px)',
          color: '#D7E2EA',
          marginBottom: 'clamp(50px, 8vw, 120px)',
        }}
      >
        Projects
      </h2>

      {/* PROJECT CARDS */}
      {projects.map((project, i) => {
        const targetScale =
          1 - (totalCards - 1 - i) * 0.015;

        const start = i / totalCards;
        const end = (i + 1) / totalCards;

        return (
          <ProjectCard
            key={`${project.number}-${project.name}`}
            project={project}
            index={i}
            totalCards={totalCards}
            range={[start, end]}
            targetScale={Math.max(targetScale, 0.55)}
            progress={scrollYProgress}
          />
        );
      })}
    </section>
  );
};

export default ProjectsSection;
