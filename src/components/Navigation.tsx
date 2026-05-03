import { motion, AnimatePresence } from "motion/react";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/src/lib/utils";
import { useStore } from "@/src/store/useStore";

const navItems = [
  { id: 'hero', label: 'Studio' },
  { id: 'plans', label: 'Workouts' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'tips', label: 'Tips' },
  { id: 'progress', label: 'Stats' },
];

export const Navigation = () => {
  const [activeTab, setActiveTab] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isDarkMode, toggleTheme } = useStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setActiveTab(id);
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-500",
          scrolled
            ? "py-4 bg-bg-dark/90 backdrop-blur-xl border-b border-zinc-900/80 shadow-2xl"
            : "py-7 bg-transparent"
        )}
        style={!isDarkMode && scrolled ? { background: 'rgba(248,248,248,0.92)', borderColor: 'rgba(0,0,0,0.06)' } : undefined}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <button onClick={() => scrollToSection('hero')} className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 bg-white rounded-md flex items-center justify-center shadow-lg group-hover:bg-brand-accent transition-colors duration-300">
              <div className="w-3.5 h-3.5 bg-black rotate-45 rounded-sm"></div>
            </div>
            <span
              className="text-lg font-black tracking-tighter uppercase italic"
              style={{ color: 'var(--text-primary)' }}
            >
              Titan 3D
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8 text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: 'var(--text-secondary)' }}>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={cn(
                  "relative py-1 transition-colors duration-200 hover:text-white",
                  activeTab === item.id && "text-white"
                )}
                style={activeTab === item.id && !isDarkMode ? { color: '#0a0a0a' } : undefined}
              >
                {item.label}
                {activeTab === item.id && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-brand-accent"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={cn(
                "w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300",
                "border border-zinc-800 hover:border-zinc-600 hover:bg-zinc-800"
              )}
              style={{ borderColor: 'var(--border)' }}
              aria-label="Toggle theme"
            >
              {isDarkMode
                ? <Sun size={14} className="text-zinc-400" />
                : <Moon size={14} className="text-zinc-600" />
              }
            </button>

            <button
              className="btn-portal hidden md:block"
              onClick={() => scrollToSection('progress')}
            >
              Portal
            </button>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden w-9 h-9 rounded-full border flex items-center justify-center transition-all"
              style={{ borderColor: 'var(--border)' }}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[72px] left-0 right-0 z-40 md:hidden border-b"
            style={{ background: 'var(--bg)', borderColor: 'var(--border)' }}
          >
            <div className="px-6 py-6 flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={cn(
                    "text-left px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-[0.2em] transition-all",
                    activeTab === item.id
                      ? "bg-brand-accent/10 text-brand-accent"
                      : "hover:bg-zinc-900/50"
                  )}
                  style={{ color: activeTab === item.id ? undefined : 'var(--text-secondary)' }}
                >
                  {item.label}
                </button>
              ))}
              <button
                className="mt-4 btn-portal w-full text-center"
                onClick={() => scrollToSection('progress')}
              >
                Portal
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
