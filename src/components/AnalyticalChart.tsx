import React, { useState } from 'react';
import { KiwiRecord, SWEETNESS_CONFIGS } from '../types';
import { motion } from 'motion/react';
import { TrendingUp, BarChart4, PieChart, Info } from 'lucide-react';

interface AnalyticalChartProps {
  records: KiwiRecord[];
}

export function AnalyticalChart({ records }: AnalyticalChartProps) {
  const [activeTab, setActiveTab] = useState<'trend' | 'distribution'>('trend');

  // Sort records chronological for the trend graph
  const chronologicalRecords = [...records]
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
    .slice(-12); // Last 12 records

  // Calculations
  const maxBrix = records.length > 0 
    ? Math.max(...records.map(r => r.brix))
    : 0;

  const minBrix = records.length > 0
    ? Math.min(...records.map(r => r.brix))
    : 0;

  // Chart Width & Height parameters
  const chartHeight = 130;
  const chartWidth = 500;
  const paddingLeft = 40;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 25;

  const plotWidth = chartWidth - paddingLeft - paddingRight;
  const plotHeight = chartHeight - paddingTop - paddingBottom;

  // Calculate coordinates for SVG Area and Line
  const brixValues = chronologicalRecords.map(r => r.brix);
  const minVal = 0; // Brix starting from 0 to showcase scale 
  const maxVal = Math.max(...brixValues, 20); // Scale up to max brix or at least 20

  const points = chronologicalRecords.map((r, index) => {
    const x = paddingLeft + (index / Math.max(chronologicalRecords.length - 1, 1)) * plotWidth;
    // Inverse Y because SVG 0,0 is top-left
    const y = paddingTop + plotHeight - ((r.brix - minVal) / (maxVal - minVal)) * plotHeight;
    return { x, y, ...r };
  });

  const linePath = points.length > 0
    ? `M ${points[0].x} ${points[0].y} ` + points.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ')
    : '';

  const areaPath = points.length > 0
    ? `${linePath} L ${points[points.length - 1].x} ${paddingTop + plotHeight} L ${points[0].x} ${paddingTop + plotHeight} Z`
    : '';

  // Classify Distribution counts
  const categories: { label: string; count: number; color: string }[] = [
    { label: 'Sangat Asam', count: records.filter(r => r.sweetness === 'Sangat Asam').length, color: '#e11d48' },
    { label: 'Asam', count: records.filter(r => r.sweetness === 'Asam').length, color: '#ea580c' },
    { label: 'Manis', count: records.filter(r => r.sweetness === 'Manis').length, color: '#16a34a' },
    { label: 'Sangat Manis', count: records.filter(r => r.sweetness === 'Sangat Manis').length, color: '#d97706' },
  ].filter(c => c.count > 0);

  const totalFilteredCount = categories.reduce((sum, c) => sum + c.count, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4, ease: 'easeOut' }}
      className="rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur-xl flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between mb-2">
          <div>
            <h4 className="text-sm font-bold text-slate-800 uppercase tracking-tight font-sans flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              Riset & Grafik Analisis
            </h4>
            <p className="text-[11px] text-slate-500 font-sans mt-0.5">
              Visualisasi tren kadar gula dan parameter kualitas buah
            </p>
          </div>

          {/* Tab Selector */}
          <div className="flex bg-slate-100 border border-slate-200 p-0.5 rounded-lg text-[10px] font-mono font-bold">
            <button
              onClick={() => setActiveTab('trend')}
              className={`px-3 py-1 rounded-md transition-all flex items-center gap-1 cursor-pointer ${
                activeTab === 'trend'
                  ? 'bg-white text-slate-800 shadow-xs border border-slate-200'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <BarChart4 className="w-3.5 h-3.5" />
              TREN BRIX
            </button>
            <button
              onClick={() => setActiveTab('distribution')}
              className={`px-3 py-1 rounded-md transition-all flex items-center gap-1 cursor-pointer ${
                activeTab === 'distribution'
                  ? 'bg-white text-slate-800 shadow-xs border border-slate-200'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <PieChart className="w-3.5 h-3.5" />
              PROPORSI
            </button>
          </div>
        </div>

        {/* Info panel grid */}
        <div className="grid grid-cols-2 gap-2 mt-4 mb-4">
          <div className="bg-slate-50/60 border border-slate-150 p-2.5 rounded-xl text-center">
            <span className="text-[9px] font-mono text-slate-400 block uppercase font-bold">TERTINGGI</span>
            <span className="text-sm font-black font-mono text-amber-600 mt-1 block">
              {maxBrix} °Bx
            </span>
          </div>
          <div className="bg-slate-50/60 border border-slate-150 p-2.5 rounded-xl text-center">
            <span className="text-[9px] font-mono text-slate-400 block uppercase font-bold">TERENDAH</span>
            <span className="text-sm font-black font-mono text-rose-600 mt-1 block">
              {minBrix} °Bx
            </span>
          </div>
        </div>

        {/* Chart Viewport */}
        <div className="relative h-44 rounded-xl border border-slate-200 bg-slate-50/50 p-3 overflow-hidden flex items-center justify-center">
          
          {activeTab === 'trend' ? (
            records.length > 0 ? (
              <div className="w-full h-full flex flex-col justify-between">
                {/* SVG Line and Area Chart */}
                <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-full">
                  <defs>
                    <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal Grid lines */}
                  {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
                    const y = paddingTop + ratio * plotHeight;
                    const brixGrid = (maxVal - ((ratio * (maxVal - minVal)))).toFixed(1);
                    return (
                      <g key={i} className="opacity-40">
                        <line 
                          x1={paddingLeft} 
                          y1={y} 
                          x2={chartWidth - paddingRight} 
                          y2={y} 
                          stroke="#cbd5e1" 
                          strokeWidth="1" 
                          strokeDasharray="3,3"
                        />
                        <text 
                          x={paddingLeft - 8} 
                          y={y + 3} 
                          fill="#94a3b8" 
                          fontSize="7" 
                          fontFamily="monospace" 
                          textAnchor="end"
                          fontWeight="bold"
                        >
                          {brixGrid}
                        </text>
                      </g>
                    );
                  })}

                  {/* Shaded Area under the line */}
                  <path d={areaPath} fill="url(#chartGlow)" />

                  {/* Bold line path */}
                  <path 
                    d={linePath} 
                    fill="none" 
                    stroke="#10b981" 
                    strokeWidth="2.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                  />

                  {/* Data Point circles with color codes */}
                  {points.map((p, i) => (
                    <g key={i} className="group cursor-pointer">
                      <circle 
                        cx={p.x} 
                        cy={p.y} 
                        r="3.5" 
                        fill={SWEETNESS_CONFIGS[p.sweetness].color} 
                        stroke="#ffffff" 
                        strokeWidth="1.5"
                      />
                      {/* Invisible larger hover trigger */}
                      <circle 
                        cx={p.x} 
                        cy={p.y} 
                        r="8" 
                        fill="transparent" 
                      />
                    </g>
                  ))}

                  {/* X axis labels (Record ID or index) */}
                  {points.map((p, i) => (
                    <text 
                      key={i} 
                      x={p.x} 
                      y={chartHeight - 6} 
                      fill="#94a3b8" 
                      fontSize="7" 
                      fontFamily="monospace" 
                      textAnchor="middle"
                      fontWeight="bold"
                    >
                      #{p.id}
                    </text>
                  ))}
                  
                  {/* Bottom line axis */}
                  <line 
                    x1={paddingLeft} 
                    y1={paddingTop + plotHeight} 
                    x2={chartWidth - paddingRight} 
                    y2={paddingTop + plotHeight} 
                    stroke="#e2e8f0" 
                    strokeWidth="1.5" 
                  />
                </svg>
                <div className="flex items-center justify-between text-[8px] font-mono text-slate-400 mt-1 px-1 shrink-0 bg-slate-100 py-0.5 rounded border border-slate-200">
                  <span>← SAMPEL LAMA</span>
                  <span className="text-emerald-700 font-bold">GRAFIK TREN BRIX BUAH (12 SAMPEL TERAKHIR)</span>
                  <span>SAMPEL BARU →</span>
                </div>
              </div>
            ) : (
              <span className="text-slate-450 text-xs font-mono font-bold">Belum ada data visualisasi</span>
            )
          ) : (
            /* Distribution donut representation with detailed bars */
            records.length > 0 ? (
              <div className="w-full grid grid-cols-2 gap-4 items-center h-full px-2">
                {/* SVG Donut */}
                <div className="flex justify-center relative items-center">
                  <svg viewBox="0 0 100 100" className="w-[100px] h-[100px]">
                    <circle cx="50" cy="50" r="35" fill="none" stroke="#e2e8f0" strokeWidth="12" />
                    {(() => {
                      let accumulatedAngle = 0;
                      return categories.map((cat, i) => {
                        const ratio = totalFilteredCount > 0 ? cat.count / totalFilteredCount : 0;
                        const percentage = ratio * 100;
                        // Circumference = 2 * PI * R (R=35) = 219.9
                        const dashArray = `${ratio * 219.9} 219.9`;
                        const rotation = accumulatedAngle * 3.6; // 360 * ratio
                        accumulatedAngle += percentage;
                        
                        return (
                          <circle
                            key={i}
                            cx="50"
                            cy="50"
                            r="35"
                            fill="none"
                            stroke={cat.color}
                            strokeWidth="12"
                            strokeDasharray={dashArray}
                            strokeDashoffset="0"
                            transform={`rotate(${-90 + rotation} 50 50)`}
                            className="transition-all duration-700 hover:stroke-[14px]"
                          />
                        );
                      });
                    })()}
                  </svg>
                  
                  {/* Central Text block */}
                  <div className="absolute text-center flex flex-col items-center justify-center">
                    <span className="text-[10px] font-mono text-slate-400 font-bold leading-none">TOTAL</span>
                    <span className="text-lg font-black font-sans text-slate-800">{records.length}</span>
                  </div>
                </div>

                {/* Key Labels */}
                <div className="space-y-2.5">
                  {categories.map((cat, i) => {
                    const ratio = totalFilteredCount > 0 ? (cat.count / totalFilteredCount) * 100 : 0;
                    return (
                      <div key={i} className="flex flex-col space-y-0.5">
                        <div className="flex items-center justify-between text-[10px] font-mono">
                          <div className="flex items-center gap-1.5 font-bold text-slate-700">
                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                            {cat.label}
                          </div>
                          <span className="text-slate-500 font-bold">{cat.count}x ({Math.round(ratio)}%)</span>
                        </div>
                        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${ratio}%`, backgroundColor: cat.color }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <span className="text-slate-450 text-xs font-mono font-bold">Belum ada data proporsi</span>
            )
          )}
        </div>
      </div>
      
      {/* Informative R&D tips */}
      <div className="mt-4 p-3 rounded-xl border border-dashed border-slate-200 bg-emerald-50/45 flex items-start gap-3">
        <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <h5 className="text-[10px] font-mono text-emerald-700 font-bold uppercase tracking-wide">Panduan Standar Brix</h5>
          <p className="text-[10px] text-slate-500 font-sans leading-relaxed">
            Kiwi premium idealnya dipanen pada tingkat brix &gt; 11.0°Bx (Manis) untuk memastikan kematangan yang optimal ketika didistribusikan ke pasar.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
