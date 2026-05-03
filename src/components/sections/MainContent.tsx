import { motion } from "motion/react";
import { ChevronRight, Zap, Target, Clock, Users, ArrowRight, Flame, BarChart2 } from "lucide-react";
import { useStore } from "@/src/store/useStore";

const stats = [
  { label: "Active Athletes", value: "12,400+" },
  { label: "Workouts Logged", value: "980K" },
  { label: "Avg. Effort Index", value: "87.3%" },
  { label: "Plans Available", value: "24" },
];

export const Hero = () => {
  const { isDarkMode } = useStore();

  return (
    <section id="hero" className="min-h-screen flex flex-col items-center justify-center relative px-6 md:px-12 overflow-hidden pt-24">
      <div className="max-w-7xl w-full relative z-10">
        {/* Top label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-accent/30 bg-brand-accent/5">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-accent">Live Platform</span>
          </div>
          <span className="text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--text-secondary)' }}>
            v4.2.0 — Physics Engine Active
          </span>
        </motion.div>

        <div className="grid grid-cols-12 gap-8 items-center">
          {/* Left: Headline */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="col-span-12 lg:col-span-7"
          >
            <h1 className="text-heavy text-[13vw] lg:text-[7.5vw] mb-6 leading-[0.85]">
              Evolve<br />
              <span style={{ color: isDarkMode ? '#27272a' : '#d4d4d8' }} className="not-italic">Your</span>{" "}
              Physics
            </h1>

            <p className="max-w-lg text-lg md:text-xl font-light mb-10 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Interactive 3D environments tailored to your personal biometrics. Track every fiber of your progress in real-time.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <button className="btn-primary flex items-center gap-2 group">
                Start Training
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="btn-portal">
                Explore Engine
              </button>
            </div>

            {/* Stats Row */}
            <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6 pt-10 border-t" style={{ borderColor: 'var(--border)' }}>
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                >
                  <p className="text-2xl font-black font-mono">{s.value}</p>
                  <p className="text-[10px] uppercase tracking-[0.2em] mt-1" style={{ color: 'var(--text-secondary)' }}>{s.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Session Card */}
          <div className="col-span-12 lg:col-span-5 hidden lg:flex flex-col gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="glass-card p-8 relative overflow-hidden glow-pulse"
            >
              {/* Decorative ring */}
              <div className="absolute right-[-15%] top-[-15%] w-56 h-56 border border-brand-accent/10 rounded-full" />
              <div className="absolute right-[-5%] top-[-5%] w-32 h-32 border border-brand-accent/20 rounded-full" />

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-brand-accent font-bold mb-1">Current Session</p>
                    <h3 className="text-xl font-black">High-Intensity Hypertrophy</h3>
                  </div>
                  <div className="tag-green">Live</div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div>
                    <p className="text-[9px] uppercase tracking-wider mb-1" style={{ color: 'var(--text-secondary)' }}>Effort</p>
                    <p className="text-2xl font-mono font-bold">92.4%</p>
                  </div>
                  <div>
                    <p className="text-[9px] uppercase tracking-wider mb-1" style={{ color: 'var(--text-secondary)' }}>Cals</p>
                    <p className="text-2xl font-mono font-bold">482</p>
                  </div>
                  <div>
                    <p className="text-[9px] uppercase tracking-wider mb-1" style={{ color: 'var(--text-secondary)' }}>Time</p>
                    <p className="text-2xl font-mono font-bold">38m</p>
                  </div>
                </div>

                {/* Mini progress bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-[9px] uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                    <span>Session Progress</span>
                    <span className="text-brand-accent">63%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--border)' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '63%' }}
                      transition={{ duration: 1.2, delay: 0.8 }}
                      className="h-full bg-brand-accent rounded-full"
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Mini metric cards */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Flame, label: 'Weekly Streak', value: '6 Days', color: 'text-orange-400' },
                { icon: BarChart2, label: 'This Week', value: '+8.2%', color: 'text-brand-accent' },
              ].map((card) => (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="glass-card p-5 flex items-center gap-3"
                >
                  <card.icon size={18} className={card.color} />
                  <div>
                    <p className="text-[9px] uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>{card.label}</p>
                    <p className="text-base font-black font-mono">{card.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── Workout Plans ────────────────────────────────────────────────────────────

const planDetails = {
  titan: {
    id: 'titan',
    tag: 'Trajectory Alpha',
    title: 'Titan Core',
    subtitle: 'Strength Evolution',
    description: 'Progressive overload protocol engineered for maximum hypertrophy. 12-week periodized program with neural adaptation phases.',
    difficulty: 'Advanced',
    duration: '12 Weeks',
    sessions: '5x / Week',
    focus: ['Compound Lifts', 'Progressive Overload', 'Neural Adaptation'],
    users: 12400,
    completion: 78,
    theme: 'white' as const,
  },
  neural: {
    id: 'neural',
    tag: 'Trajectory Beta',
    title: 'Neural Cut',
    subtitle: 'Bio-Optimization',
    description: 'High-definition metabolic conditioning. Combines HIIT protocols with biometric feedback for precision fat loss.',
    difficulty: 'Intermediate',
    duration: '8 Weeks',
    sessions: '4x / Week',
    focus: ['HIIT Circuits', 'Metabolic Flux', 'Cardio Zones'],
    users: 8200,
    completion: 65,
    theme: 'dark' as const,
  },
};

export const WorkoutPlans = () => {
  const { activePlan, setActivePlan, isDarkMode } = useStore();

  return (
    <section id="plans" className="py-28 px-6 md:px-12 border-y" style={{ borderColor: 'var(--border)' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="section-label">Training Programs</span>
            <h2 className="text-heavy text-6xl md:text-7xl leading-none">
              Your Next<br />
              <span style={{ color: isDarkMode ? '#27272a' : '#d4d4d8' }} className="not-italic">Phase.</span>
            </h2>
          </div>
          <p className="text-sm max-w-xs leading-relaxed uppercase tracking-widest font-bold" style={{ color: 'var(--text-secondary)' }}>
            Each plan synthesized from 12k+ athlete data points.
          </p>
        </div>

        {/* Plan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.values(planDetails).map((plan) => {
            const isActive = activePlan === plan.id;
            const isWhite = plan.theme === 'white';

            return (
              <motion.div
                key={plan.id}
                whileHover={{ scale: 1.015 }}
                transition={{ duration: 0.3 }}
                onClick={() => setActivePlan(plan.id as 'titan' | 'neural')}
                className={`rounded-3xl p-8 md:p-10 flex flex-col justify-between cursor-pointer transition-all duration-400 min-h-[420px] ${
                  isWhite
                    ? 'bg-white text-black'
                    : 'glass-card'
                } ${isActive ? 'ring-2 ring-brand-accent ring-offset-2 ring-offset-transparent' : ''}`}
              >
                {/* Top Row */}
                <div>
                  <div className="flex justify-between items-start mb-8">
                    <span className={`text-[10px] font-bold uppercase tracking-[0.25em] ${isWhite ? 'text-black/40' : ''}`} style={!isWhite ? { color: 'var(--text-secondary)' } : undefined}>
                      {plan.tag}
                    </span>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isWhite
                        ? 'bg-black text-white hover:bg-brand-accent'
                        : 'border border-zinc-700 text-white hover:bg-brand-secondary hover:border-brand-secondary'
                    } ${isActive ? (isWhite ? '!bg-brand-accent' : '!bg-brand-secondary !border-brand-secondary') : ''}`}>
                      <ChevronRight size={18} />
                    </div>
                  </div>

                  <h2 className={`text-5xl font-black uppercase leading-[0.85] mb-3 ${isWhite ? '' : 'italic'}`}>
                    {plan.title}
                  </h2>
                  <p className={`text-xs uppercase tracking-widest mb-5 ${isWhite ? 'text-black/50' : ''}`} style={!isWhite ? { color: 'var(--text-secondary)' } : undefined}>
                    {plan.subtitle}
                  </p>
                  <p className={`text-sm leading-relaxed mb-6 ${isWhite ? 'text-black/60' : ''}`} style={!isWhite ? { color: 'var(--text-secondary)' } : undefined}>
                    {plan.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {plan.focus.map((f) => (
                      <span key={f} className={`text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${
                        isWhite ? 'bg-black/8 text-black/60' : 'bg-zinc-800/60 text-zinc-400'
                      }`}>
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Row */}
                <div>
                  {/* Meta info */}
                  <div className="grid grid-cols-3 gap-4 mb-6 pt-6 border-t" style={{ borderColor: isWhite ? 'rgba(0,0,0,0.08)' : 'var(--border)' }}>
                    {[
                      { icon: Clock, label: 'Duration', value: plan.duration },
                      { icon: Zap, label: 'Sessions', value: plan.sessions },
                      { icon: Target, label: 'Level', value: plan.difficulty },
                    ].map((meta) => (
                      <div key={meta.label}>
                        <p className={`text-[9px] uppercase tracking-wider mb-1 ${isWhite ? 'text-black/40' : ''}`} style={!isWhite ? { color: 'var(--text-secondary)' } : undefined}>
                          {meta.label}
                        </p>
                        <p className={`text-sm font-bold ${isWhite ? '' : ''}`}>{meta.value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Users + Progress */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex -space-x-2">
                        {[...Array(3)].map((_, i) => (
                          <div key={i} className={`w-7 h-7 rounded-full border-2 ${isWhite ? 'border-white bg-zinc-300' : 'border-zinc-900 bg-zinc-700'}`} />
                        ))}
                      </div>
                      <p className={`text-[10px] font-bold uppercase tracking-widest ${isWhite ? 'text-black/50' : ''}`} style={!isWhite ? { color: 'var(--text-secondary)' } : undefined}>
                        {(plan.users / 1000).toFixed(1)}k athletes
                      </p>
                    </div>
                    {isActive && (
                      <span className="tag-green text-[9px]">Active Plan</span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Feature Highlights */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: Zap, title: 'AI-Adapted', desc: 'Plans evolve with your biometric data weekly.' },
            { icon: Users, title: 'Community Sync', desc: 'Train alongside 12k+ athletes in real-time.' },
            { icon: BarChart2, title: 'Live Analytics', desc: 'Every rep tracked, every metric visualized.' },
          ].map((f) => (
            <div key={f.title} className="card-dark p-6 flex gap-4 items-start">
              <div className="p-2 rounded-lg bg-brand-accent/10 shrink-0">
                <f.icon size={16} className="text-brand-accent" />
              </div>
              <div>
                <p className="text-sm font-bold mb-1">{f.title}</p>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
