import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { Starfield, Nebula } from './components/Starfield';
import { CelestialSystem } from './components/CelestialSystem';
import { BlackHole, CosmicDebris } from './components/CosmicElements';
import { Terminal } from './components/Terminal';
import { BootSequence } from './components/BootSequence';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { 
  Rocket, 
  Cpu, 
  Gamepad2, 
  BrainCircuit, 
  Github, 
  Calendar, 
  Instagram, 
  ExternalLink,
  Zap,
  Layers,
  Code2,
  ChevronRight,
  Activity
} from 'lucide-react';
import { cn } from './lib/utils';

const PROJECTS = [
  {
    id: 'cosmos',
    title: 'MISSION: COSMOS',
    subtitle: 'DEEP SPACE RESEARCH',
    description: 'Ongoing deep space/physics calculations. Spacetime grid warping simulation.',
    icon: Rocket,
    color: 'text-teal-400',
    visual: 'grid'
  },
  {
    id: 'ebike',
    title: 'MISSION: E-BIKE',
    subtitle: 'QUANTUM MOBILITY',
    description: 'Conceptual electric drivetrain with floating OS code snippets.',
    icon: Zap,
    color: 'text-teal-400',
    visual: 'mesh'
  },
  {
    id: 'codequest',
    title: 'MISSION: CODE QUEST',
    subtitle: 'LOGIC_ENGINE',
    description: 'Pixel-art game engine superimposed on a wireframe world.',
    icon: Gamepad2,
    color: 'text-teal-400',
    visual: 'pixel'
  },
  {
    id: 'ai',
    title: 'MISSION: AI_SYSTEMS',
    subtitle: 'NEURAL_NETWORK',
    description: 'Live, growing neural network map for cognitive automation.',
    icon: BrainCircuit,
    color: 'text-teal-400',
    visual: 'neural'
  }
];

const TECH_STACK = [
  { name: 'Advanced Java', category: 'Programming', icon: Code2 },
  { name: 'Python (DS)', category: 'Programming', icon: Code2 },
  { name: 'C# (Unity)', category: 'Programming', icon: Gamepad2 },
  { name: '8086 Assembly', category: 'Low-Level', icon: Cpu },
  { name: 'Visual Strategy', category: 'Creative', icon: Layers },
];

const SOCIAL_STATS = [
  { name: 'Mysterious Duniya', stat: '6.6M+', label: 'Subscribers', role: 'Creative Direction' },
  { name: 'Robotics Kanti', stat: '900K+', label: 'Subscribers', role: 'Tech Design' },
  { name: 'Disturban', stat: '1M+', label: 'Subscribers', role: 'Visual Editing' },
];

export default function App() {
  const [isBooted, setIsBooted] = useState(false);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.1], [1, 0.95]);

  return (
    <div className="relative min-h-screen selection:bg-teal-500/30 font-sans">
      <AnimatePresence>
        {!isBooted && <BootSequence onComplete={() => setIsBooted(true)} />}
      </AnimatePresence>

      {/* Overlays */}
      <div className="scanline" />
      <div className="grain" />

      {/* 3D Background */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-40 grayscale">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 10]} />
          <Starfield />
          <Nebula />
          <BlackHole />
          <CosmicDebris />
          <ambientLight intensity={0.2} />
          <pointLight position={[10, 10, 10]} intensity={0.5} />
        </Canvas>
      </div>

      {isBooted && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Hero Section */}
          <section className="relative min-h-screen flex items-center z-10 px-8 md:px-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full max-w-7xl mx-auto">
              {/* Left Content */}
              <motion.div 
                style={{ opacity, scale }}
                className="lg:col-span-7 space-y-8"
              >
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-2"
                >
                  <div className="flex items-center gap-4 text-teal-500 font-mono text-xs tracking-[0.5em]">
                    <Activity className="w-4 h-4" />
                    SYSTEM_STATUS: ACTIVE
                  </div>
                  <h2 className="text-teal-500/50 font-mono text-sm tracking-widest">MINISERIES_PORTFOLIO</h2>
                </motion.div>

                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-7xl md:text-9xl font-black tracking-tighter leading-none text-glow"
                >
                  Huzef
                </motion.h1>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="max-w-md space-y-6"
                >
                  <p className="text-slate-400 text-lg leading-relaxed font-light">
                    Lead R&D Engineer specializing in deep space research, quantum mobility, 
                    and high-impact visual strategy. Architecting the future of logic engines 
                    and neural networks.
                  </p>

                  <div className="flex flex-wrap gap-6 pt-4">
                    <HUDButton 
                      label="INIT_SESSION" 
                      href="https://calendly.com/tonygamerz903/30min" 
                      icon={ChevronRight} 
                    />
                    <div className="flex items-center gap-4 px-6 border-l border-white/10">
                      <div className="text-xs font-mono text-slate-500">
                        IMDB_RATING
                        <div className="text-white font-bold text-lg">9.7<span className="text-slate-600 text-xs font-normal">/10</span></div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Right Visual */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, delay: 0.5 }}
                className="lg:col-span-5 relative"
              >
                <div className="relative aspect-[4/5] w-full max-w-md mx-auto group">
                  {/* HUD Elements */}
                  <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-teal-500/50" />
                  <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-teal-500/50" />
                  <div className="absolute top-1/2 -left-8 -translate-y-1/2 font-mono text-[10px] text-teal-500/30 rotate-90 tracking-widest">
                    COORDINATES: 51.3890° N, 30.0997° E
                  </div>

                  <div className="w-full h-full border border-white/10 overflow-hidden relative">
                    <img 
                      src="https://share.google/Ygm9qwCKTI0FFmsu3" 
                      alt="HUZEF" 
                      className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-cosmos-black via-transparent to-transparent" />
                    <div className="absolute inset-0 quantum-shift pointer-events-none bg-teal-500/5 mix-blend-overlay" />
                  </div>

                  {/* Floating Data */}
                  <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute -right-12 top-1/4 glass-panel p-4 text-[10px] font-mono space-y-1"
                  >
                    <div className="text-teal-500">BIO_SCAN: COMPLETE</div>
                    <div className="text-slate-500">PULSE: 72_BPM</div>
                    <div className="text-slate-500">LEVEL: SENIOR_ARCHITECT</div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Projects Section */}
          <section className="relative py-32 px-8 z-10 max-w-7xl mx-auto">
            <SectionHeader title="ACTIVE_MISSIONS" subtitle="DATA_STREAMS" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {PROJECTS.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </div>
          </section>

          {/* Tech Stack Section */}
          <section className="relative py-32 px-8 z-10">
            <div className="max-w-7xl mx-auto">
              <SectionHeader title="THE_ARSENAL" subtitle="CORE_MODULES" />
              
              <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                {TECH_STACK.map((tech, i) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-panel p-8 text-center group hover:border-teal-500/50 transition-all duration-500"
                  >
                    <tech.icon className="w-10 h-10 mx-auto mb-6 text-teal-500/50 group-hover:text-teal-400 group-hover:scale-110 transition-all" />
                    <h3 className="font-mono text-[10px] text-teal-500/30 mb-2 tracking-widest">{tech.category}</h3>
                    <p className="font-bold text-sm tracking-tight">{tech.name}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Social Proof Section */}
          <section className="relative py-32 px-8 z-10">
            <div className="max-w-7xl mx-auto">
              <SectionHeader title="STRATEGIC_ALLIANCES" subtitle="HOLOGRAPHIC_DATA" />
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {SOCIAL_STATS.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.2 }}
                    className="relative p-10 border-l-2 border-teal-500/20 bg-teal-500/5 hover:bg-teal-500/10 transition-colors"
                  >
                    <div className="text-6xl font-black text-white mb-4 tracking-tighter">{item.stat}</div>
                    <div className="text-teal-500 font-mono text-[10px] uppercase tracking-[0.4em] mb-6">
                      {item.label}
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{item.name}</h3>
                    <p className="text-slate-500 text-sm font-light">{item.role}</p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-24 flex flex-wrap justify-center gap-12">
                <RepoLink label="THUMBNAILS" href="#" />
                <RepoLink label="EDITS" href="#" />
              </div>
            </div>
          </section>

          {/* Terminal Section */}
          <section className="relative py-32 px-8 z-10">
            <div className="max-w-7xl mx-auto">
              <SectionHeader title="TERMINAL" subtitle="CONTACT_INTERFACE" />
              <Terminal />
              
              <div className="mt-16 text-center">
                <a 
                  href="https://instagram.com/tonwild_huzef" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-teal-500/50 hover:text-teal-400 transition-all font-mono text-xs tracking-widest"
                >
                  <Instagram className="w-5 h-5" />
                  CONNECT_VIA_INSTAGRAM
                </a>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="relative py-16 px-8 z-10 border-t border-white/5 text-center">
            <p className="text-slate-700 font-mono text-[10px] tracking-[0.8em] uppercase">
              © 2026 HUZEF_RESEARCH_FACILITY // PRIYPAT_ZONE_51
            </p>
          </footer>
        </motion.div>
      )}
    </div>
  );
}

function HUDButton({ label, href, icon: Icon }: { label: string; href: string; icon: any }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="group relative px-10 py-4 bg-teal-500 text-black font-bold text-xs tracking-widest uppercase flex items-center gap-3 overflow-hidden"
    >
      <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
      <Icon className="w-4 h-4" />
      {label}
    </motion.a>
  );
}

function SectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-20">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="flex items-center gap-6 mb-4"
      >
        <div className="w-16 h-px bg-teal-500/30" />
        <span className="text-teal-500 font-mono text-[10px] tracking-[0.5em] uppercase">{subtitle}</span>
      </motion.div>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-7xl font-black tracking-tighter uppercase"
      >
        {title}
      </motion.h2>
    </div>
  );
}

function ProjectCard({ project, index }: { project: typeof PROJECTS[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group relative glass-panel p-10 overflow-hidden hover:border-teal-500/20 transition-all duration-700"
    >
      <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-20 transition-opacity">
        <project.icon className="w-48 h-48" />
      </div>
      
      <div className="relative z-10">
        <div className={cn("font-mono text-[10px] mb-4 tracking-[0.3em] uppercase", project.color)}>{project.subtitle}</div>
        <h3 className="text-3xl font-bold mb-6 tracking-tight">{project.title}</h3>
        <p className="text-slate-400 text-base mb-10 max-w-md leading-relaxed font-light">
          {project.description}
        </p>
        
        <div className="flex items-center gap-6">
          <button className="text-[10px] font-mono text-teal-500 hover:text-white transition-colors flex items-center gap-3 tracking-widest uppercase">
            <ExternalLink className="w-4 h-4" />
            ACCESS_DATA_STREAM
          </button>
        </div>
      </div>

      <div className="mt-12 h-40 w-full border border-white/5 relative overflow-hidden bg-black/20">
        {project.visual === 'grid' && (
          <div className="absolute inset-0 grid grid-cols-12 gap-1 p-4 opacity-10">
            {Array.from({ length: 60 }).map((_, i) => (
              <div key={i} className="h-1 bg-teal-500/50 animate-pulse" style={{ animationDelay: `${i * 0.05}s` }} />
            ))}
          </div>
        )}
        {project.visual === 'mesh' && (
          <div className="absolute inset-0 flex items-center justify-center opacity-10">
            <div className="w-32 h-32 border border-teal-500 rounded-full animate-spin-slow rotate-45" />
            <div className="absolute w-24 h-24 border border-teal-500 rounded-full animate-spin-slow -rotate-45" />
          </div>
        )}
        {project.visual === 'pixel' && (
          <div className="absolute inset-0 flex items-center justify-center opacity-10 font-mono text-[10px] gap-1">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-bounce h-4 w-2 bg-teal-500" style={{ animationDelay: `${i * 0.1}s` }} />
            ))}
          </div>
        )}
        {project.visual === 'neural' && (
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full">
              <circle cx="50%" cy="50%" r="30" fill="none" stroke="teal" strokeWidth="0.5" className="animate-ping" />
              <path d="M0 0 L100 100 M100 0 L0 100" stroke="teal" strokeWidth="0.2" strokeDasharray="4" />
            </svg>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function RepoLink({ label, href }: { label: string; href: string }) {
  return (
    <motion.a
      href={href}
      whileHover={{ y: -8 }}
      className="group flex flex-col items-center"
    >
      <div className="w-20 h-20 glass-panel flex items-center justify-center mb-6 group-hover:border-teal-500/50 transition-all duration-500">
        <ExternalLink className="w-8 h-8 text-teal-500/50 group-hover:text-teal-400" />
      </div>
      <span className="font-mono text-[10px] tracking-[0.4em] text-teal-500/30 group-hover:text-teal-400 uppercase">{label}</span>
    </motion.a>
  );
}


