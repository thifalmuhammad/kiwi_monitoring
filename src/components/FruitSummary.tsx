import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { SweetnessCategory, SWEETNESS_CONFIGS } from '../types';
import { Frown, Meh, Smile, Sparkles } from 'lucide-react';

interface FruitSummaryProps {
  counts: Record<SweetnessCategory, number>;
}

export function FruitSummary({ counts }: FruitSummaryProps) {
  const total = Object.values(counts).reduce((sum, count) => sum + count, 0);

  const categories: {
    key: SweetnessCategory;
    icon: ReactNode;
    desc: string;
  }[] = [
    {
      key: 'Sangat Asam',
      icon: <Frown className="w-4 h-4 text-rose-500" />,
      desc: 'Brix < 6.0'
    },
    {
      key: 'Asam',
      icon: <Meh className="w-4 h-4 text-orange-500" />,
      desc: 'Brix 6.0 - 9.0'
    },
    {
      key: 'Manis',
      icon: <Smile className="w-4 h-4 text-emerald-500" />,
      desc: 'Brix 9.0 - 14.0'
    },
    {
      key: 'Sangat Manis',
      icon: <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500/10" />,
      desc: 'Brix ≥ 14.0'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' }}
      className="rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur-xl flex flex-col"
    >
      <div className="flex items-center justify-between mb-2">
        <div>
          <h4 className="text-sm font-bold text-slate-800 uppercase tracking-tight font-sans">
            Ringkasan Jumlah Buah
          </h4>
          <p className="text-[11px] text-slate-500 font-sans">
            Distribusi kualitas buah kiwi berdasarkan tingkat kemanisan
          </p>
        </div>
        <span className="text-[10px] font-mono font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
          TOTAL: {total} BUAH
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3">
        {categories.map(({ key, icon, desc }) => {
          const count = counts[key] || 0;
          const percentage = total > 0 ? Math.round((count / total) * 100) : 0;
          const config = SWEETNESS_CONFIGS[key];

          return (
            <motion.div
              key={key}
              whileHover={{ y: -2, borderColor: `${config.color}33` }}
              transition={{ duration: 0.2 }}
              className="relative p-4 rounded-xl border border-slate-100 bg-slate-50/60 hover:bg-slate-100/60 cursor-default flex flex-col justify-between overflow-hidden shadow-xs"
            >
              {/* Corner ambient glow */}
              <div 
                className="absolute -right-6 -bottom-6 h-12 w-12 rounded-full opacity-10 blur-xl"
                style={{ backgroundColor: config.color }}
              />

              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="p-1 rounded bg-white border border-slate-200">
                    {icon}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-slate-700 leading-none">
                      {key}
                    </span>
                    <span className="text-[9px] font-mono text-slate-400 mt-0.5 font-semibold">
                      {desc}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-end justify-between">
                <div>
                  <span className="text-3xl font-black font-sans tracking-tight text-slate-900 leading-none block">
                    {count}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono mt-1 block font-semibold">
                    {percentage}% dari total
                  </span>
                </div>

                {/* Badge of sweetness scale */}
                <div 
                  className="w-1.5 rounded-full overflow-hidden bg-slate-200 h-10 flex flex-col justify-end"
                >
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${percentage}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="w-full rounded-full"
                    style={{ backgroundColor: config.color }}
                  />
                </div>
              </div>

              {/* Glowing color stripe on the left card border */}
              <div 
                className="absolute left-0 top-1/4 bottom-1/4 w-[2px] rounded-r"
                style={{ backgroundColor: config.color }}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Modern interactive progress bar representation */}
      <div className="mt-5 space-y-1.5">
        <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 px-0.5 font-bold">
          <span>PROGRESS BAR DISTRIBUSI</span>
          <span>SENSITIVITAS OPTIK</span>
        </div>
        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden flex border border-slate-200">
          {categories.map(({ key }) => {
            const count = counts[key] || 0;
            const percentage = total > 0 ? (count / total) * 100 : 0;
            const config = SWEETNESS_CONFIGS[key];
            if (percentage === 0) return null;

            return (
              <div
                key={key}
                className="h-full transition-all duration-500"
                style={{
                  width: `${percentage}%`,
                  backgroundColor: config.color,
                }}
                title={`${key}: ${count} buah (${Math.round(percentage)}%)`}
              />
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
