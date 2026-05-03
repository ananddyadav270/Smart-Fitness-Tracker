import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useStore } from '@/src/store/useStore';
import { Plus, TrendingUp, TrendingDown, Activity, Scale, CheckCircle2 } from 'lucide-react';
import { cn } from '@/src/lib/utils';

// Simple sparkline using SVG
const Sparkline = ({ data, color }: { data: number[]; color: string }) => {
  if (data.length < 2) return null;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 120;
  const h = 40;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * h;
    return `${x},${y}`;
  });
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none">
      <polyline points={pts.join(' ')} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const ProgressTracker = () => {
  const { progress, fetchProgress, addProgress, isLoading, isDarkMode } = useStore();
  const [newWeight, setNewWeight] = useState('');
  const [newPushups, setNewPushups] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => { fetchProgress(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newWeight && newPushups) {
      await addProgress(parseFloat(newWeight), parseInt(newPushups));
      setNewWeight('');
      setNewPushups('');
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 2500);
    }
  };

  const latest = progress.length > 0 ? progress[progress.length - 1] : { weight: 0, pushups: 0 };
  const prev = progress.length > 1 ? progress[progress.length - 2] : null;

  const weightDelta = prev ? latest.weight - prev.weight : 0;
  const pushupsGrowth = prev && prev.pushups > 0
    ? (((latest.pushups - prev.pushups) / prev.pushups) * 100).toFixed(1)
    : null;

  const weightHistory = progress.slice(-8).map((p) => p.weight);
  const pushupsHistory = progress.slice(-8).map((p) => p.pushups);

  const metrics = [
    {
      label: 'Body Weight',
      value: latest.weight ? `${latest.weight} kg` : '—',
      delta: weightDelta !== 0 ? `${weightDelta > 0 ? '+' : ''}${weightDelta.toFixed(1)} kg` : null,
      trend: weightDelta <= 0 ? 'down' : 'up',
      icon: Scale,
      color: '#3b82f6',
      history: weightHistory,
      bar: Math.min((latest.weight / 120) * 100, 100),
    },
    {
      label: 'Max Reps',
      value: latest.pushups ? `${latest.pushups} reps` : '—',
      delta: pushupsGrowth ? `${Number(pushupsGrowth) > 0 ? '+' : ''}${pushupsGrowth}%` : null,
      trend: Number(pushupsGrowth) >= 0 ? 'up' : 'down',
      icon: Activity,
      color: '#10b981',
      history: pushupsHistory,
      bar: Math.min((latest.pushups / 60) * 100, 100),
    },
    {
      label: 'System Sync',
      value: '95%',
      delta: 'Active',
      trend: 'up',
      icon: TrendingUp,
      color: '#ffffff',
      history: [],
      bar: 95,
    },
  ];

  return (
    <section id="progress" className="py-28 px-6 md:px-12 border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-14">
          <span className="section-label">Biometric Tracking</span>
          <h2 className="text-heavy text-6xl md:text-7xl leading-none">
            Biometric<br />
            <span style={{ color: isDarkMode ? '#27272a' : '#d4d4d8' }} className="not-italic">Trajectory.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Left: Dashboard */}
          <div className="col-span-12 md:col-span-7 space-y-5">
            {/* Aggregate Card */}
            <div className="card-dark p-8">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.4em] mb-2" style={{ color: 'var(--text-secondary)' }}>Aggregate Growth</p>
                  <p className="text-5xl font-black italic">+12.5%</p>
                </div>
                <div className="text-right text-[9px] leading-tight uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>
                  Updated 2m ago<br />via Neural Link
                </div>
              </div>

              {/* Metric Rows */}
              <div className="space-y-6">
                {metrics.map((m) => (
                  <div key={m.label} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <m.icon size={13} style={{ color: m.color }} />
                        <span className="text-[10px] uppercase tracking-[0.2em] font-bold" style={{ color: 'var(--text-secondary)' }}>
                          {m.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        {m.delta && (
                          <span className={cn(
                            "text-[9px] font-bold uppercase tracking-wider",
                            m.trend === 'up' ? 'text-brand-accent' : 'text-brand-secondary'
                          )}>
                            {m.delta}
                          </span>
                        )}
                        <span className="text-sm font-mono font-bold">{m.value}</span>
                      </div>
                    </div>
                    <div className="relative h-1.5 w-full rounded-full overflow-hidden" style={{ background: 'var(--border)' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${m.bar}%` }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="absolute top-0 left-0 h-full rounded-full"
                        style={{ background: m.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* History Cards */}
            {progress.length > 1 && (
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Weight Trend', history: weightHistory, color: '#3b82f6', unit: 'kg' },
                  { label: 'Reps Trend', history: pushupsHistory, color: '#10b981', unit: 'reps' },
                ].map((chart) => (
                  <div key={chart.label} className="card-dark p-6">
                    <p className="text-[10px] uppercase tracking-widest mb-3" style={{ color: 'var(--text-secondary)' }}>{chart.label}</p>
                    <div className="flex items-end justify-between">
                      <p className="text-2xl font-mono font-bold">
                        {chart.history[chart.history.length - 1]}{' '}
                        <span className="text-sm font-normal" style={{ color: 'var(--text-secondary)' }}>{chart.unit}</span>
                      </p>
                      <Sparkline data={chart.history} color={chart.color} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* History Log */}
            {progress.length > 0 && (
              <div className="card-dark p-6">
                <p className="text-[10px] uppercase tracking-widest mb-4" style={{ color: 'var(--text-secondary)' }}>Recent Entries</p>
                <div className="space-y-3 max-h-48 overflow-y-auto">
                  {[...progress].reverse().slice(0, 6).map((entry, i) => (
                    <div key={i} className="flex justify-between items-center py-2 border-b last:border-0" style={{ borderColor: 'var(--border)' }}>
                      <span className="text-[10px] font-mono" style={{ color: 'var(--text-secondary)' }}>
                        {new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </span>
                      <div className="flex gap-6">
                        <span className="text-xs font-mono">{entry.weight} kg</span>
                        <span className="text-xs font-mono text-brand-accent">{entry.pushups} reps</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Form */}
          <div className="col-span-12 md:col-span-5">
            <div className="glass-card p-8 h-full">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-brand-accent rounded-full">
                  <Plus className="text-black" size={14} />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-[0.3em]">Log Session</h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: 'var(--text-secondary)' }}>
                    Body Weight (kg)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    value={newWeight}
                    onChange={(e) => setNewWeight(e.target.value)}
                    className="input-field"
                    placeholder="75.0"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: 'var(--text-secondary)' }}>
                    Max Reps (pushups)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={newPushups}
                    onChange={(e) => setNewPushups(e.target.value)}
                    className="input-field"
                    placeholder="30"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading || !newWeight || !newPushups}
                  className={cn(
                    "w-full py-4 font-black uppercase tracking-tighter text-lg italic transition-all duration-300",
                    "bg-white text-black hover:bg-brand-accent",
                    "disabled:opacity-40 disabled:cursor-not-allowed"
                  )}
                >
                  {isLoading ? "Syncing..." : submitted ? "Logged ✓" : "Log Entry"}
                </button>
              </form>

              {/* Success feedback */}
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 flex items-center gap-2 text-brand-accent"
                >
                  <CheckCircle2 size={14} />
                  <span className="text-xs font-bold uppercase tracking-widest">Entry saved successfully</span>
                </motion.div>
              )}

              {/* Stats Summary */}
              {progress.length > 0 && (
                <div className="mt-8 pt-6 border-t space-y-4" style={{ borderColor: 'var(--border)' }}>
                  <p className="text-[10px] uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>All-Time Stats</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[9px] uppercase tracking-wider mb-1" style={{ color: 'var(--text-secondary)' }}>Total Entries</p>
                      <p className="text-2xl font-mono font-bold">{progress.length}</p>
                    </div>
                    <div>
                      <p className="text-[9px] uppercase tracking-wider mb-1" style={{ color: 'var(--text-secondary)' }}>Best Reps</p>
                      <p className="text-2xl font-mono font-bold text-brand-accent">
                        {Math.max(...progress.map((p) => p.pushups))}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-8 pt-6 border-t" style={{ borderColor: 'var(--border)' }}>
                <p className="text-[9px] leading-relaxed uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>
                  // Telemetry routed through secure AI Studio nodes.
                  Persistence via local storage protocols.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
