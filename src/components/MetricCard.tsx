import React from 'react';
import { motion } from 'motion/react';
import { Activity } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtext: string;
  indicatorColor: string;
  unit?: string;
  isGlowing?: boolean;
  pulseBg?: string;
  icon?: React.ReactNode;
}

export function MetricCard({
  title,
  value,
  subtext,
  indicatorColor,
  unit,
  isGlowing = true,
  icon
}: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white/70 p-6 shadow-sm backdrop-blur-xl"
    >
      {/* Background radial gradient indicator light */}
      {isGlowing && (
        <div 
          className="absolute -right-16 -top-16 h-36 w-36 rounded-full opacity-15 blur-3xl transition-all duration-700"
          style={{ backgroundColor: indicatorColor }}
        />
      )}

      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-mono tracking-wider text-slate-500 font-bold uppercase flex items-center gap-2">
          {icon || <Activity className="w-3.5 h-3.5 text-emerald-600" />}
          {title}
        </span>
        
        {/* Dynamic Glowing Status Indicator Dot */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-slate-400 font-bold">SENSOR</span>
          <div className="relative flex h-2.5 w-2.5">
            {isGlowing && (
              <span 
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60"
                style={{ backgroundColor: indicatorColor }}
              />
            )}
            <span 
              className="relative inline-flex rounded-full h-2.5 w-2.5" 
              style={{ backgroundColor: indicatorColor }}
            />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-baseline gap-1.5 flex-wrap">
          <motion.h3 
            key={String(value)}
            initial={{ scale: 0.95, opacity: 0.5 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 font-sans"
          >
            {value}
          </motion.h3>
          {unit && (
            <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
              {unit}
            </span>
          )}
        </div>
        
        <p className="text-xs text-slate-500 leading-relaxed font-sans flex items-center gap-1.5">
          <span className="w-1 h-1 rounded-full bg-slate-400 inline-block shrink-0" />
          {subtext}
        </p>
      </div>

      {/* Decorative bottom bio-bar */}
      <div 
        className="absolute bottom-0 left-0 h-1 transition-all duration-500"
        style={{ 
          width: '100%', 
          background: `linear-gradient(90deg, ${indicatorColor}22, ${indicatorColor}cc)` 
        }}
      />
    </motion.div>
  );
}
