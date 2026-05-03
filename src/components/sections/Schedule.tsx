import { motion } from "motion/react";
import { CheckCircle2, Circle, Clock, Dumbbell, Heart, Zap } from "lucide-react";
import { useStore } from "@/src/store/useStore";
import { cn } from "@/src/lib/utils";

const typeConfig = {
  strength: { icon: Dumbbell, color: 'text-brand-accent', bg: 'bg-brand-accent/10', label: 'Strength' },
  cardio: { icon: Zap, color: 'text-brand-secondary', bg: 'bg-brand-secondary/10', label: 'Cardio' },
  recovery: { icon: Heart, color: 'text-brand-purple', bg: 'bg-brand-purple/10', label: 'Recovery' },
};

export const Schedule = () => {
  const { schedule, toggleSessionComplete, isDarkMode } = useStore();
  const completedCount = schedule.filter((s) => s.completed).length;
  const totalMinutes = schedule.filter((s) => s.completed).reduce((acc, s) => acc + s.duration, 0);

  return (
    <section id="schedule" className="py-28 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="section-label">Weekly Schedule</span>
            <h2 className="text-heavy text-6xl md:text-7xl leading-none">
              This<br />
              <span style={{ color: isDarkMode ? '#27272a' : '#d4d4d8' }} className="not-italic">Week.</span>
            </h2>
          </div>

          {/* Week Summary */}
          <div className="flex gap-6">
            <div className="card-dark px-6 py-4 text-center">
              <p className="text-3xl font-black font-mono">{completedCount}<span className="text-zinc-600">/7</span></p>
              <p className="text-[9px] uppercase tracking-widest mt-1" style={{ color: 'var(--text-secondary)' }}>Sessions Done</p>
            </div>
            <div className="card-dark px-6 py-4 text-center">
              <p className="text-3xl font-black font-mono">{totalMinutes}<span className="text-zinc-600 text-lg">m</span></p>
              <p className="text-[9px] uppercase tracking-widest mt-1" style={{ color: 'var(--text-secondary)' }}>Minutes Logged</p>
            </div>
          </div>
        </div>

        {/* Weekly Progress Bar */}
        <div className="mb-10">
          <div className="flex justify-between text-[10px] uppercase tracking-widest mb-2" style={{ color: 'var(--text-secondary)' }}>
            <span>Weekly Completion</span>
            <span className="text-brand-accent">{Math.round((completedCount / 7) * 100)}%</span>
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--border)' }}>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${(completedCount / 7) * 100}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-brand-accent to-brand-secondary rounded-full"
            />
          </div>
        </div>

        {/* Day Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
          {schedule.map((session, i) => {
            const config = typeConfig[session.type];
            const isRest = session.duration === 0;

            return (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => !isRest && toggleSessionComplete(session.id)}
                className={cn(
                  "card-dark p-5 flex flex-col gap-3 transition-all duration-300",
                  !isRest && "cursor-pointer hover:border-brand-accent/40",
                  session.completed && "ring-1 ring-brand-accent/30"
                )}
              >
                {/* Day + Check */}
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em]" style={{ color: 'var(--text-secondary)' }}>
                    {session.day}
                  </span>
                  {!isRest && (
                    session.completed
                      ? <CheckCircle2 size={16} className="text-brand-accent" />
                      : <Circle size={16} className="text-zinc-700" />
                  )}
                </div>

                {/* Type Icon */}
                <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center", config.bg)}>
                  <config.icon size={16} className={config.color} />
                </div>

                {/* Name */}
                <div>
                  <p className={cn("text-sm font-bold leading-tight", session.completed && "line-through opacity-50")}>
                    {session.name}
                  </p>
                  {!isRest && (
                    <div className="flex items-center gap-1 mt-1">
                      <Clock size={10} className="text-zinc-600" />
                      <span className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>{session.duration}m</span>
                    </div>
                  )}
                </div>

                {/* Type Tag */}
                <span className={cn(
                  "text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full w-fit",
                  config.bg, config.color
                )}>
                  {config.label}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Tip */}
        <p className="mt-6 text-[10px] uppercase tracking-widest text-center" style={{ color: 'var(--text-secondary)' }}>
          Click any session to mark it complete
        </p>
      </div>
    </section>
  );
};
