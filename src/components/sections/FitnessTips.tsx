import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Dumbbell, Droplets, Moon, Apple, Brain, Flame,
  ChevronDown, ArrowRight, Zap, Shield, Clock
} from 'lucide-react';
import { useStore } from '@/src/store/useStore';

// ─── Data ─────────────────────────────────────────────────────────────────────

const categories = ['All', 'Nutrition', 'Training', 'Recovery', 'Mindset'] as const;
type Category = typeof categories[number];

interface Tip {
  id: number;
  category: Exclude<Category, 'All'>;
  icon: React.ElementType;
  color: string;
  bg: string;
  title: string;
  summary: string;
  detail: string;
  stat: string;
  statLabel: string;
}

const tips: Tip[] = [
  {
    id: 1,
    category: 'Nutrition',
    icon: Apple,
    color: 'text-brand-accent',
    bg: 'bg-brand-accent/10',
    title: 'Protein Timing Matters',
    summary: 'Consume 20–40g of protein within 2 hours post-workout to maximize muscle protein synthesis.',
    detail: 'Your muscles are most receptive to nutrients in the post-exercise window. Aim for a complete protein source like chicken, eggs, Greek yogurt, or a whey shake. Pair it with fast-digesting carbs to spike insulin and drive amino acids into muscle tissue faster.',
    stat: '40g',
    statLabel: 'Optimal post-workout protein',
  },
  {
    id: 2,
    category: 'Nutrition',
    icon: Droplets,
    color: 'text-brand-secondary',
    bg: 'bg-brand-secondary/10',
    title: 'Hydration = Performance',
    summary: 'Even 2% dehydration can reduce strength output by up to 10%. Drink 500ml before training.',
    detail: 'Water regulates body temperature, lubricates joints, and transports nutrients. For intense sessions, add electrolytes (sodium, potassium, magnesium) to your water. A simple rule: drink half your bodyweight in kg as ounces of water daily.',
    stat: '2%',
    statLabel: 'Dehydration that kills performance',
  },
  {
    id: 3,
    category: 'Training',
    icon: Dumbbell,
    color: 'text-orange-400',
    bg: 'bg-orange-400/10',
    title: 'Progressive Overload',
    summary: 'Add 2.5–5% more load or reps each week. This is the single most important training principle.',
    detail: 'Your body adapts to stress. Without progressively increasing the challenge — whether through weight, reps, sets, or reduced rest — you plateau. Track every session and aim for at least one small improvement per lift per week.',
    stat: '5%',
    statLabel: 'Weekly load increase target',
  },
  {
    id: 4,
    category: 'Training',
    icon: Flame,
    color: 'text-red-400',
    bg: 'bg-red-400/10',
    title: 'Compound First',
    summary: 'Lead every session with compound movements — squats, deadlifts, bench, rows — before isolation work.',
    detail: 'Compound lifts recruit multiple muscle groups and stimulate the most hormonal response (testosterone, growth hormone). Doing them first ensures you have maximum energy and neural drive. Save curls and lateral raises for the end.',
    stat: '3x',
    statLabel: 'More muscle activation vs isolation',
  },
  {
    id: 5,
    category: 'Recovery',
    icon: Moon,
    color: 'text-brand-purple',
    bg: 'bg-brand-purple/10',
    title: 'Sleep is the Real Anabolic',
    summary: '7–9 hours of sleep triggers 70% of daily growth hormone release. No supplement replaces this.',
    detail: 'During deep sleep (stages 3–4), your body repairs muscle tissue, consolidates motor patterns, and resets cortisol levels. Poor sleep elevates cortisol, which is catabolic — it breaks down muscle. Prioritize sleep hygiene: dark room, cool temperature, consistent schedule.',
    stat: '70%',
    statLabel: 'GH released during sleep',
  },
  {
    id: 6,
    category: 'Recovery',
    icon: Shield,
    color: 'text-cyan-400',
    bg: 'bg-cyan-400/10',
    title: 'Active Recovery Works',
    summary: 'Light movement on rest days (walking, yoga, swimming) increases blood flow and reduces DOMS by 30%.',
    detail: 'Complete rest is often less effective than active recovery. Low-intensity movement flushes metabolic waste from muscles, delivers oxygen and nutrients, and keeps your nervous system primed. Aim for 20–30 minutes of Zone 1 cardio on off days.',
    stat: '30%',
    statLabel: 'Reduction in muscle soreness',
  },
  {
    id: 7,
    category: 'Mindset',
    icon: Brain,
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/10',
    title: 'Visualize Before You Lift',
    summary: 'Mental rehearsal activates the same neural pathways as physical practice — use it before heavy sets.',
    detail: 'Studies show that athletes who visualize their performance before execution show measurably better results. Before a heavy set, close your eyes for 10 seconds and see yourself completing the lift with perfect form. This primes your motor cortex and reduces fear of failure.',
    stat: '15%',
    statLabel: 'Strength gain from visualization alone',
  },
  {
    id: 8,
    category: 'Mindset',
    icon: Clock,
    color: 'text-pink-400',
    bg: 'bg-pink-400/10',
    title: 'Consistency Beats Intensity',
    summary: '3 solid sessions per week for a year beats 6 brutal sessions per week for 2 months every time.',
    detail: 'The fitness industry glorifies extreme effort, but longevity is the real edge. Sustainable training — showing up consistently, avoiding injury, and building habits — compounds over time. A 1% improvement each week means you\'re 52% better by year\'s end.',
    stat: '52%',
    statLabel: 'Improvement from 1% weekly gains',
  },
  {
    id: 9,
    category: 'Training',
    icon: Zap,
    color: 'text-brand-accent',
    bg: 'bg-brand-accent/10',
    title: 'Warm Up With Purpose',
    summary: 'A proper warm-up increases power output by 8–12% and cuts injury risk significantly.',
    detail: 'Skip the 5-minute treadmill jog. Instead, do movement-specific activation: hip circles, band pull-aparts, goblet squats. Then do 2–3 ramp-up sets at 40%, 60%, 80% of your working weight. Your CNS needs to be primed before it can fire at full capacity.',
    stat: '12%',
    statLabel: 'Power output increase from warm-up',
  },
];

// ─── Tip Card ─────────────────────────────────────────────────────────────────

const TipCard = ({ tip }: { tip: Tip }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="card-dark p-6 flex flex-col gap-4 cursor-pointer hover:border-zinc-600 transition-all duration-300"
      onClick={() => setExpanded(!expanded)}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className={`p-2.5 rounded-xl shrink-0 ${tip.bg}`}>
            <tip.icon size={18} className={tip.color} />
          </div>
          <div>
            <span className={`text-[9px] font-bold uppercase tracking-widest ${tip.color} mb-1 block`}>
              {tip.category}
            </span>
            <h3 className="text-sm font-bold leading-snug">{tip.title}</h3>
          </div>
        </div>
        <motion.div
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0 mt-1"
        >
          <ChevronDown size={16} style={{ color: 'var(--text-secondary)' }} />
        </motion.div>
      </div>

      {/* Summary */}
      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
        {tip.summary}
      </p>

      {/* Expanded detail */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="pt-4 border-t space-y-4" style={{ borderColor: 'var(--border)' }}>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {tip.detail}
              </p>
              {/* Stat highlight */}
              <div className={`flex items-center gap-3 p-3 rounded-xl ${tip.bg}`}>
                <p className={`text-2xl font-black font-mono ${tip.color}`}>{tip.stat}</p>
                <p className={`text-[10px] font-bold uppercase tracking-widest ${tip.color} opacity-70`}>
                  {tip.statLabel}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// ─── Featured Tip Banner ───────────────────────────────────────────────────────

const FeaturedTip = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className="glass-card p-8 md:p-10 mb-10 relative overflow-hidden"
  >
    {/* Decorative glow */}
    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none" />

    <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
      <div className="md:col-span-2">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-accent">Tip of the Day</span>
        </div>
        <h3 className="text-2xl md:text-3xl font-black mb-3 leading-tight">
          The 80/20 Rule of Fitness
        </h3>
        <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
          80% of your results come from 20% of your actions: consistent sleep, adequate protein, progressive overload, and showing up. Master these four before optimizing anything else.
        </p>
        <button className="flex items-center gap-2 text-brand-accent text-xs font-bold uppercase tracking-widest hover:gap-3 transition-all">
          Read More <ArrowRight size={14} />
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        {[
          { value: '80%', label: 'Results from basics' },
          { value: '4', label: 'Core habits to master' },
          { value: '12wk', label: 'To see real change' },
          { value: '1%', label: 'Daily improvement goal' },
        ].map((s) => (
          <div key={s.label} className="card-dark p-4 text-center">
            <p className="text-xl font-black font-mono text-brand-accent">{s.value}</p>
            <p className="text-[9px] uppercase tracking-wider mt-1" style={{ color: 'var(--text-secondary)' }}>{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  </motion.div>
);

// ─── Main Section ─────────────────────────────────────────────────────────────

export const FitnessTips = () => {
  const { isDarkMode } = useStore();
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const filtered = activeCategory === 'All'
    ? tips
    : tips.filter((t) => t.category === activeCategory);

  return (
    <section id="tips" className="py-28 px-6 md:px-12 border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="section-label">Knowledge Base</span>
            <h2 className="text-heavy text-6xl md:text-7xl leading-none">
              Fitness<br />
              <span style={{ color: isDarkMode ? '#27272a' : '#d4d4d8' }} className="not-italic">Tips.</span>
            </h2>
          </div>
          <p className="text-sm max-w-xs leading-relaxed uppercase tracking-widest font-bold" style={{ color: 'var(--text-secondary)' }}>
            Science-backed guidance across nutrition, training, recovery, and mindset.
          </p>
        </div>

        {/* Featured tip */}
        <FeaturedTip />

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-200 border ${
                activeCategory === cat
                  ? 'bg-brand-accent text-black border-brand-accent'
                  : 'border-zinc-700 hover:border-zinc-500'
              }`}
              style={activeCategory !== cat ? { color: 'var(--text-secondary)' } : undefined}
            >
              {cat}
              {cat !== 'All' && (
                <span className="ml-1.5 opacity-50">
                  {tips.filter((t) => t.category === cat).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tips Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((tip) => (
              <TipCard key={tip.id} tip={tip} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-[10px] uppercase tracking-[0.3em] mb-4" style={{ color: 'var(--text-secondary)' }}>
            {filtered.length} tips in {activeCategory === 'All' ? 'all categories' : activeCategory.toLowerCase()}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
