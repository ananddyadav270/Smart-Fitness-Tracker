import { Navigation } from "./components/Navigation";
import ThreeScene from "./components/ThreeScene";
import { Hero, WorkoutPlans } from "./components/sections/MainContent";
import { ProgressTracker } from "./components/sections/ProgressTracker";
import { Schedule } from "./components/sections/Schedule";
import { FitnessTips } from "./components/sections/FitnessTips";
import { motion, useScroll, useSpring } from "motion/react";
import { useStore } from "./store/useStore";

export default function App() {
  const { scrollYProgress } = useScroll();
  const { isDarkMode } = useStore();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      className="relative min-h-screen overflow-hidden selection:bg-brand-accent selection:text-black"
      style={{ background: 'var(--bg)', color: 'var(--text-primary)' }}
    >
      {/* Ambient blobs */}
      <div className="fixed top-[-10%] right-[-5%] w-[600px] h-[600px] bg-blue-600/8 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-brand-accent z-[100] origin-left"
        style={{ scaleX }}
      />

      <Navigation />

      <main className="relative z-10">
        {/* Fixed background layer */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute inset-0 premium-grid opacity-20" />
          <ThreeScene />
        </div>

        <div className="relative z-10">
          <Hero />
          <WorkoutPlans />
          <Schedule />
          <FitnessTips />
          <ProgressTracker />

          {/* Footer */}
          <footer className="py-16 px-6 md:px-12 border-t mt-10" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 mb-10">
                {/* Brand */}
                <div>
                  <div className="flex items-center gap-2.5 mb-3">
                    <div className="w-7 h-7 bg-white rounded-md flex items-center justify-center">
                      <div className="w-3 h-3 bg-black rotate-45 rounded-sm"></div>
                    </div>
                    <span className="text-lg font-black tracking-tighter uppercase italic">Titan 3D</span>
                  </div>
                  <p className="text-xs max-w-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    Premium fitness platform powered by interactive 3D environments and real-time biometric tracking.
                  </p>
                </div>

                {/* Links */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-12 gap-y-3">
                  {[
                    { label: 'Neural Link', href: '#' },
                    { label: 'Privacy Node', href: '#' },
                    { label: 'Interact Physics', href: '#' },
                    { label: 'Documentation', href: '#' },
                    { label: 'Community', href: '#' },
                    { label: 'Support', href: '#' },
                  ].map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="text-[10px] font-bold uppercase tracking-[0.3em] transition-colors hover:text-brand-accent"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t" style={{ borderColor: 'var(--border)' }}>
                <p className="text-[9px] font-mono uppercase tracking-[0.2em]" style={{ color: 'var(--text-secondary)' }}>
                  © 2025 Forge Interactive // Secure Node: 0992-X
                </p>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-brand-accent rounded-full animate-pulse" />
                  <span className="text-[9px] font-mono uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>
                    All Systems Operational
                  </span>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </main>

      {/* Bottom status bar */}
      <div
        className="fixed bottom-0 w-full px-6 md:px-12 py-3 border-t backdrop-blur-xl z-50 hidden md:flex justify-between items-center"
        style={{ background: 'var(--bg)', borderColor: 'var(--border)', opacity: 0.9 }}
      >
        <div className="flex gap-8 text-[9px] font-mono uppercase tracking-[0.3em]" style={{ color: 'var(--text-secondary)' }}>
          <span>Physics Engine: v4.2.0</span>
          <span>Latency: 12ms</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 bg-brand-accent rounded-full animate-pulse" />
          <span className="text-[9px] font-mono uppercase tracking-[0.3em]" style={{ color: 'var(--text-secondary)' }}>
            Live Progress Syncing
          </span>
        </div>
        <div className="flex gap-8 text-[9px] font-mono uppercase tracking-[0.3em]" style={{ color: 'var(--text-secondary)' }}>
          <span>3D Render: Ultra</span>
          <span>Buffer: 100%</span>
        </div>
      </div>
    </div>
  );
}
