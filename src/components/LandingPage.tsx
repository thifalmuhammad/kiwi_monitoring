import React from 'react';
import { 
  Sparkles, 
  Wifi, 
  Cpu, 
  Flame, 
  Database, 
  Layers, 
  Gauge, 
  BookOpen, 
  Terminal, 
  ArrowRight,
  CheckCircle,
  Activity
} from 'lucide-react';
import { motion } from 'motion/react';

interface LandingPageProps {
  onOpenDashboard: () => void;
  isSimulating: boolean;
  onToggleSimulation: () => void;
}

export function LandingPage({ onOpenDashboard, isSimulating, onToggleSimulation }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans relative overflow-x-hidden p-3 md:p-6 select-none flex flex-col justify-between">
      
      {/* Radial soft background ambient glows */}
      <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none z-0" />
      <div className="absolute -right-25 top-1/3 h-96 w-96 rounded-full bg-amber-500/5 blur-[120px] pointer-events-none z-0" />
      <div className="absolute left-1/3 bottom-10 h-80 w-80 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none z-0" />

      {/* Landing Page Content Container */}
      <div className="max-w-7xl mx-auto w-full space-y-12 z-10 relative flex-1 flex flex-col justify-between">
        
        {/* Navigation / Header */}
        <header className="flex items-center justify-between p-5 rounded-2xl border border-slate-200 bg-white/70 backdrop-blur-xl shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-sm overflow-hidden shrink-0 group">
              <div className="absolute inset-0.5 rounded-[9px] bg-white flex items-center justify-center">
                <span className="text-lg group-hover:scale-110 transition-transform duration-300">🥝</span>
              </div>
              <div className="absolute inset-0 border border-emerald-400/25 border-dashed rounded-xl animate-spin-slow duration-10000 opacity-60" />
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight uppercase text-slate-800 font-sans block">
                AgroMonitor<span className="text-emerald-600">.</span>
              </span>
              <span className="text-[10px] text-slate-400 font-bold block leading-none font-mono">KIWI SPECTROMETRY</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Active Node Online Badge */}
            <div className="bg-emerald-50/80 border border-emerald-100 px-3 py-1.5 rounded-xl hidden sm:flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-[10px] font-mono font-bold text-emerald-700 tracking-wide uppercase">
                ESP32 Node Online
              </span>
            </div>

            {/* Main Action Button */}
            <button 
              onClick={onOpenDashboard}
              className="flex items-center gap-1.5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold text-xs uppercase px-4 py-2.5 rounded-xl border border-emerald-500/10 shadow-sm active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>Dashboard Analisis</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </header>

        {/* Hero Section & Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4 md:pt-8">
          
          {/* Hero Promo Text Block (Left Side - 5 columns) */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 bg-slate-100 border border-slate-200 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest text-slate-600 uppercase">
              <Sparkles className="w-3 h-3 text-emerald-600" />
              Smart Agriculture Technology
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 leading-tight tracking-tight">
                Ketahui Tingkat Kemanisan dan <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-emerald-600">Kematangan Buah Kiwi</span> dengan Mudah.
              </h2>
              <p className="text-slate-500 text-sm md:text-base leading-relaxed">
                Teknologi pengukuran non-destruktif berbasis sensor optik yang membantu UMKM, petani, dan pelaku industri menilai kualitas buah secara cepat, akurat, dan real-time tanpa merusak produk.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={onOpenDashboard}
                className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm px-6 py-3.5 rounded-2xl shadow-md transition-all active:scale-[0.99] cursor-pointer"
              >
                <span>Buka Dashboard Analisis</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button
                onClick={onToggleSimulation}
                className={`flex items-center justify-center gap-2 font-bold text-sm px-6 py-3.5 rounded-2xl border transition-all cursor-pointer ${
                  isSimulating 
                    ? 'bg-amber-500 hover:bg-amber-600 text-white border-amber-500 shadow-sm' 
                    : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200 shadow-xs'
                }`}
              >
                <div className={`w-2.5 h-2.5 rounded-full ${isSimulating ? 'bg-white animate-ping' : 'bg-slate-400'}`} />
                <span>{isSimulating ? 'Matikan Auto Simulasi' : 'Auto Simulasi Sensor IoT'}</span>
              </button>
            </div>

            {/* Trust and status highlights */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4 border-t border-slate-200/60">
              <div>
                <span className="block text-2xl font-extrabold text-slate-900 leading-none">99.9%</span>
                <span className="text-[10px] uppercase font-mono text-slate-400 font-bold tracking-wide">Akurasi Validasi</span>
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-slate-900 leading-none">850nm</span>
                <span className="text-[10px] uppercase font-mono text-slate-400 font-bold tracking-wide">Spektrum Optis</span>
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-slate-900 leading-none">&lt; 1 Detik</span>
                <span className="text-[10px] uppercase font-mono text-slate-400 font-bold tracking-wide">Durasi Pindai</span>
              </div>
            </div>
          </div>

          {/* Bento Grid (Right Side - 7 columns) */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-5">
            
            {/* Card 1: Handheld Spectrometer Design Mockup (Full Spanned Left or Spanned Top block) */}
            <div className="md:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 hover:shadow-md transition-all hover:border-slate-300">
              <div className="space-y-3 max-w-sm text-left">
                <div className="inline-block bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-lg text-[10px] font-mono tracking-widest text-slate-500 uppercase font-extrabold">
                  Desain Perangkat Utama
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  3D Model Spektrofotometer Non-Destruktif
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Prototipe alat genggam terkalibrasi dengan pegangan ergonomis, lensa pelindung kuarsa, dan sistem pembacaan spektrum inframerah jarak dekat.
                </p>
                <div className="flex items-center gap-2 pt-2 text-[10px] font-semibold text-slate-550">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-xs" />
                  <span>Casing Polycarbonate Ringan & Tahan Benturan</span>
                </div>
              </div>

              {/* Handheld Device Render mockup using vector SVG */}
              <div className="w-full max-w-[250px] h-[190px] rounded-2xl bg-slate-50/70 border border-slate-100 flex items-center justify-center p-2 relative group overflow-hidden shrink-0">
                <svg viewBox="0 0 300 240" className="w-full h-full drop-shadow-xl group-hover:scale-105 transition-transform duration-500">
                  {/* Decorative Glow and Shadow Filters */}
                  <defs>
                    <linearGradient id="frontCollar" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#2c2c30" />
                      <stop offset="50%" stopColor="#1e1e21" />
                      <stop offset="100%" stopColor="#0d0d0f" />
                    </linearGradient>
                    
                    <linearGradient id="mainBody1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="35%" stopColor="#f4f4f5" />
                      <stop offset="75%" stopColor="#e4e4e7" />
                      <stop offset="100%" stopColor="#d4d4d8" />
                    </linearGradient>

                    <linearGradient id="mainBodyDark" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#4b5563" />
                      <stop offset="100%" stopColor="#1f2937" />
                    </linearGradient>

                    <linearGradient id="gripHandle" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#4b5563" />
                      <stop offset="50%" stopColor="#374151" />
                      <stop offset="100%" stopColor="#1f2937" />
                    </linearGradient>

                    <linearGradient id="redButton" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#f87171" />
                      <stop offset="35%" stopColor="#ef4444" />
                      <stop offset="100%" stopColor="#b91c1c" />
                    </linearGradient>

                    <linearGradient id="pcbGreen" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#16a34a" />
                      <stop offset="100%" stopColor="#14532d" />
                    </linearGradient>

                    <filter id="softShadow" x="-10%" y="-10%" width="120%" height="120%">
                      <feDropShadow dx="3" dy="10" stdDeviation="6" floodColor="#0f172a" floodOpacity="0.12" />
                    </filter>

                    <linearGradient id="laserBeam" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#10b981" stopOpacity="0" />
                      <stop offset="60%" stopColor="#10b981" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0.4" />
                    </linearGradient>
                  </defs>

                  {/* Ground reflection shadow */}
                  <ellipse cx="150" cy="205" rx="85" ry="14" fill="rgba(15, 23, 42, 0.08)" />
                  <ellipse cx="130" cy="202" rx="50" ry="8" fill="rgba(15, 23, 42, 0.12)" />

                  {/* Laser Beam emitting from front */}
                  <polygon points="55,165 0,225 15,240 75,185" fill="url(#laserBeam)" className="opacity-90" />

                  {/* 3D Spectrometer Body Assembly */}
                  <g filter="url(#softShadow)">
                    
                    {/* Grip Handle (Extends to the back-right in isometric perspective) */}
                    <path d="M 180,105 L 255,135 L 245,160 L 170,130 Z" fill="url(#gripHandle)" />
                    {/* Dark Grip end-cap */}
                    <path d="M 255,135 L 265,139 L 255,164 L 245,160 Z" fill="#111827" />

                    {/* Main White Core Chassis */}
                    {/* Right profile panel */}
                    <path d="M 80,120 L 180,105 L 180,135 L 80,150 Z" fill="url(#mainBody1)" />
                    {/* Left front-slanted panel */}
                    <path d="M 80,120 L 130,95 L 130,125 L 80,150 Z" fill="url(#mainBody1)" />
                    
                    {/* Internal Green PCB visible under the cooling grille */}
                    <path d="M 85,122 L 125,102 L 125,122 L 85,142 Z" fill="url(#pcbGreen)" />
                    {/* Copper circuitry traces */}
                    <path d="M 95,120 L 110,112 L 110,118 L 95,126 Z" fill="#fbbf24" opacity="0.35" />
                    <path d="M 105,125 L 120,118 L 120,122 L 105,129 Z" fill="#fbbf24" opacity="0.35" />
                    {/* microchip processor */}
                    <rect x="100" y="115" width="14" height="10" rx="1" fill="#374151" stroke="#9ca3af" strokeWidth="0.5" transform="skewY(-15)" />

                    {/* Vent Hood / Grille (Diagonal protective slots) */}
                    <path d="M 82,121 L 128,98 L 128,103 L 82,126 Z" fill="#6b7280" />
                    <path d="M 86,122 L 89,121 L 89,139 L 86,141 Z" fill="url(#mainBodyDark)" />
                    <path d="M 92,119 L 95,118 L 95,136 L 92,138 Z" fill="url(#mainBodyDark)" />
                    <path d="M 98,116 L 101,115 L 101,133 L 98,135 Z" fill="url(#mainBodyDark)" />
                    <path d="M 104,113 L 107,112 L 107,130 L 104,132 Z" fill="url(#mainBodyDark)" />
                    <path d="M 110,110 L 113,109 L 113,127 L 110,129 Z" fill="url(#mainBodyDark)" />
                    <path d="M 116,107 L 119,106 L 119,124 L 116,126 Z" fill="url(#mainBodyDark)" />
                    {/* Thin top metallic trim */}
                    <path d="M 82,121 L 128,98 L 125,96 L 79,119 Z" fill="#d1d5db" />
                    
                    {/* Button Console Segment (Raised white panel behind vents) */}
                    <path d="M 128,98 L 175,85 L 175,108 L 128,121 Z" fill="#f3f4f6" />
                    <path d="M 128,98 L 175,85 L 180,95 L 133,108 Z" fill="#e5e7eb" />

                    {/* Three Physical Red Buttons arranged in a triangle */}
                    {/* Button 1 (Front/Apex of triangle) */}
                    <g transform="translate(141, 102)">
                      <ellipse cx="0" cy="5" rx="5.5" ry="3" fill="#111827" />
                      <ellipse cx="0" cy="4" rx="5.5" ry="3" fill="#4b5563" />
                      <path d="M -4.5,0 L 4.5,-2.5 L 4.5,4.5 L -4.5,7 Z" fill="#991b1b" />
                      <ellipse cx="0" cy="0" rx="4.5" ry="2.5" fill="url(#redButton)" />
                      <ellipse cx="-1.2" cy="-0.6" rx="1.2" ry="0.6" fill="#fee2e2" />
                    </g>

                    {/* Button 2 (Rear Upper) */}
                    <g transform="translate(162, 93)">
                      <ellipse cx="0" cy="5" rx="5.5" ry="3" fill="#111827" />
                      <ellipse cx="0" cy="4" rx="5.5" ry="3" fill="#4b5563" />
                      <path d="M -4.5,0 L 4.5,-2.5 L 4.5,4.5 L -4.5,7 Z" fill="#991b1b" />
                      <ellipse cx="0" cy="0" rx="4.5" ry="2.5" fill="url(#redButton)" />
                      <ellipse cx="-1.2" cy="-0.6" rx="1.2" ry="0.6" fill="#fee2e2" />
                    </g>

                    {/* Button 3 (Rear Lower) */}
                    <g transform="translate(153, 110)">
                      <ellipse cx="0" cy="5" rx="5.5" ry="3" fill="#111827" />
                      <ellipse cx="0" cy="4" rx="5.5" ry="3" fill="#4b5563" />
                      <path d="M -4.5,0 L 4.5,-2.5 L 4.5,4.5 L -4.5,7 Z" fill="#991b1b" />
                      <ellipse cx="0" cy="0" rx="4.5" ry="2.5" fill="url(#redButton)" />
                      <ellipse cx="-1.2" cy="-0.6" rx="1.2" ry="0.6" fill="#fee2e2" />
                    </g>

                    {/* Front Optical Aperture Snout */}
                    <path d="M 80,120 L 80,150 L 55,160 L 55,130 Z" fill="url(#frontCollar)" />
                    <path d="M 55,130 L 55,160 L 50,155 L 50,126 Z" fill="#030712" />
                    
                    {/* Optical Sensors & glowing LED feedback inside aperture */}
                    <ellipse cx="65" cy="144" rx="3" ry="6.5" fill="#111827" stroke="#374151" strokeWidth="1" />
                    <circle cx="65" cy="141" r="2" fill="#10b981" />
                    <circle cx="65" cy="141" r="1" fill="#ecfdf5" />
                    <circle cx="65" cy="147" r="2" fill="#10b981" />
                    <circle cx="65" cy="147" r="1" fill="#ecfdf5" />

                  </g>
                </svg>
                {/* Micro tech chip in corner */}
                <div className="absolute bottom-2.5 right-2.5 bg-slate-100 text-[9px] font-mono border border-slate-200 rounded px-1.5 py-0.5 text-slate-500 font-bold">
                  MODEL V3
                </div>
              </div>
            </div>

            {/* Card 2: Internal Structure (Bottom Left) */}
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm flex flex-col justify-between hover:shadow-md transition-all hover:border-slate-300 text-left">
              <div className="space-y-2">
                <div className="inline-block bg-slate-50 border border-slate-200 px-2.5 py-0.5 rounded-lg text-[9px] font-mono tracking-wider text-slate-450 uppercase font-black">
                  Struktur Internal
                </div>
                <h4 className="text-sm font-bold text-slate-900 leading-tight">
                  Integrasi ESP32 &amp; Optik
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Buku panduan sasis hardware terpadu dengan mikrokontroler WiFi berkecepatan tinggi, regulator sinyal ADC, dan sirkuit catu daya baterai li-ion.
                </p>
              </div>

              {/* Exploded Device Render mockup inside card */}
              <div className="h-28 mt-4 rounded-xl bg-slate-50/60 border border-slate-100 relative overflow-hidden flex items-center justify-center p-2 group">
                <svg viewBox="0 0 160 110" className="w-full h-full max-h-[100px]">
                  {/* Top housing hovering */}
                  <g className="translate-y-[-10px] group-hover:translate-y-[-16px] transition-transform duration-300">
                    <path d="M 45,28 L 105,53 L 95,60 L 35,35 Z" fill="#d4d4d8" opacity="0.8" stroke="#a1a1aa" strokeWidth="0.5" />
                    <line x1="50" y1="31" x2="90" y2="48" stroke="#71717a" strokeWidth="1" />
                  </g>
                  
                  {/* Internal PCB hovering */}
                  <g className="translate-y-[0px] group-hover:translate-y-[-3px] transition-transform duration-300">
                    <path d="M 45,45 L 105,70 L 95,77 L 35,52 Z" fill="#15803d" stroke="#166534" strokeWidth="0.5" />
                    {/* Metallic golden pin headers and ESP32 module details */}
                    <path d="M 55,51 L 70,57 L 65,60 L 50,54 Z" fill="#eab308" />
                    <rect x="75" y="60" width="10" height="7" rx="1" fill="#27272a" stroke="#d4d4d8" strokeWidth="0.5" />
                  </g>

                  {/* Buttons exploded */}
                  <g className="translate-y-[-6px] group-hover:translate-y-[-11px] transition-transform duration-300">
                    <circle cx="88" cy="46" r="2.5" fill="#ef4444" />
                    <circle cx="94" cy="43.5" r="2.5" fill="#ef4444" />
                  </g>
                  
                  {/* Bottom housing shell */}
                  <g className="translate-y-[10px] group-hover:translate-y-[12px] transition-transform duration-300">
                    <path d="M 45,62 L 105,87 L 95,94 L 35,69 Z" fill="#52525b" opacity="0.9" />
                  </g>
                </svg>
                {/* Little overlay tag */}
                <div className="absolute bottom-1 right-1 text-[8px] font-mono text-slate-400">
                  EXPLODED VIEW
                </div>
              </div>
            </div>

            {/* Card 3: Target Commodity / Kiwi Sugar Brix (Bottom Right) */}
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm flex flex-col justify-between hover:shadow-md transition-all hover:border-slate-300 text-left">
              <div className="space-y-2">
                <div className="inline-block bg-slate-50 border border-slate-200 px-2.5 py-0.5 rounded-lg text-[9px] font-mono tracking-wider text-slate-450 uppercase font-black">
                  Target Komoditas
                </div>
                <h4 className="text-sm font-bold text-slate-900 leading-tight">
                  Prediksi Nilai Brix Jaringan
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Menghubungkan panjang gelombang koefisien serapan buah kiwi dengan parameter persentasi kelarutan sukrosa bebas dalam sel daging buah.
                </p>
              </div>

              {/* Kiwi slice image containing active optical HUD overlays */}
              <div className="h-28 mt-4 rounded-xl relative overflow-hidden flex items-center justify-center bg-emerald-50 border border-emerald-100 group">
                <img 
                  src="https://images.unsplash.com/photo-1585059895524-72359e061381?q=80&w=400&auto=format&fit=crop"
                  alt="Target Kiwi Fruits"
                  className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-85 group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Interactive concentric scanning loops on top */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none bg-gradient-to-t from-emerald-950/20 to-transparent">
                  <div className="relative flex items-center justify-center">
                    <div className="absolute h-18 w-18 rounded-full border border-dashed border-emerald-400/80 animate-spin-slow" />
                    <div className="absolute h-12 w-12 rounded-full border border-emerald-300/60 animate-ping opacity-45" />
                    <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                  </div>
                </div>

                {/* Live value box over kiwi */}
                <div className="absolute bottom-1.5 left-1.5 bg-slate-900/80 text-white font-mono text-[9px] px-1.5 py-0.5 rounded backdrop-blur-md flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Scanning: 12.4 °Bx</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Core Features Overview (Bottom row of Landing Page) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 text-left">
          
          {/* Card A: Single-Wavelength Optic */}
          <div className="border border-slate-200/80 bg-white/60 p-5 rounded-2xl space-y-3 shadow-xs hover:border-slate-300 hover:bg-white transition-all">
            <div className="p-2.5 bg-emerald-100 border border-emerald-200 rounded-xl w-fit">
              <Activity className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-slate-900">
                Single-Wavelength Optic
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed mt-1.5">
                Menggunakan panjang gelombang spektrum IR 850nm untuk penetrasi lapisan kulit kiwi secara akurat tanpa merusak buah.
              </p>
            </div>
          </div>

          {/* Card B: Logarithmic Regression */}
          <div className="border border-slate-200/80 bg-white/60 p-5 rounded-2xl space-y-3 shadow-xs hover:border-slate-300 hover:bg-white transition-all">
            <div className="p-2.5 bg-amber-100 border border-amber-200 rounded-xl w-fit">
              <Cpu className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-slate-900">
                Logarithmic Regression
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed mt-1.5">
                Data mentah ADC diproses langsung di <span className="italic font-bold font-mono text-[11px] text-amber-700 bg-amber-50 px-1 py-0.5 rounded border border-amber-200/40">edge node</span> ESP32 menggunakan rumus regresi empiris berbasis kurva kalibrasi laboratorium.
              </p>
            </div>
          </div>

          {/* Card C: Firebase Sync */}
          <div className="border border-slate-200/80 bg-white/60 p-5 rounded-2xl space-y-3 shadow-xs hover:border-slate-300 hover:bg-white transition-all">
            <div className="p-2.5 bg-blue-100 border border-blue-200 rounded-xl w-fit">
              <Database className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-slate-900">
                Firebase Sync
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed mt-1.5">
                Sinkronisasi data otomatis dari kebun via hotspot seluler langsung ke cloud database tanpa membebani penyimpanan lokal hardware.
              </p>
            </div>
          </div>

        </div>

      </div>

      {/* Landing Footer */}
      <footer className="max-w-7xl mx-auto w-full border-t border-slate-200 mt-16 pt-10 pb-6 text-left shrink-0">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-10">
          
          {/* Column 1: Brand & Logo with custom hand-drawn icon feel like the reference */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center w-12 h-12 rounded-2xl bg-[#eff6ff] border border-emerald-100 shadow-xs shrink-0">
                {/* Visual leaf-shape icon that acts as a modern green emblem */}
                <svg viewBox="0 0 40 40" className="w-8 h-8 drop-shadow-xs text-emerald-600">
                  <path d="M 8,32 C 12,24 20,12 30,8 C 24,18 18,28 8,32 Z" fill="currentColor" opacity="0.15" />
                  <path d="M 8,32 C 15,25 24,16 30,8 M 30,8 C 22,14 15,23 8,32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              </div>
              <div>
                <span className="font-extrabold text-lg tracking-tight uppercase text-slate-900 font-sans block leading-none">
                  AgroMonitor<span className="text-emerald-600">.</span>
                </span>
                <span className="text-[10px] text-slate-400 font-extrabold block mt-1 font-mono tracking-wider">SPECTROSCOPY INTELLIGENCE</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xs font-medium">
              Sistem deteksi kematangan non-destruktif presisi tinggi berbasis IoT, dibangun oleh peneliti muda untuk pemantauan kualitas panen digital yang inklusif.
            </p>
          </div>

          {/* Column 2: Navigasi Links (matching image reference closely) */}
          <div className="md:col-span-3 space-y-3.5">
            <h5 className="text-[11px] font-mono font-bold tracking-widest text-slate-450 uppercase border-b border-slate-100 pb-1.5">
              Navigasi
            </h5>
            <ul className="space-y-2 text-xs font-semibold text-slate-500">
              <li>
                <a onClick={onOpenDashboard} className="hover:text-emerald-600 transition-colors cursor-pointer">Solusi Spektrometri</a>
              </li>
              <li>
                <a onClick={onOpenDashboard} className="hover:text-emerald-600 transition-colors cursor-pointer">Fitur Utama Alat</a>
              </li>
              <li>
                <a onClick={onOpenDashboard} className="hover:text-emerald-600 transition-colors cursor-pointer">Alur Kerja Regression</a>
              </li>
              <li>
                <a onClick={onOpenDashboard} className="hover:text-emerald-600 transition-colors cursor-pointer">Spesifikasi Hardware</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Tim Pengembang (matching provided names/student IDs closely) */}
          <div className="md:col-span-4 space-y-3.5">
            <h5 className="text-[11px] font-mono font-bold tracking-widest text-slate-450 uppercase border-b border-slate-100 pb-1.5">
              Tim Pengembang
            </h5>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">Raihan M Boer</span>
                <span className="font-mono text-[11px] font-bold text-slate-400 bg-slate-105 border border-slate-200/55 px-2 py-0.5 rounded">F1501242021</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">Muhammad Thifal</span>
                <span className="font-mono text-[11px] font-bold text-slate-400 bg-slate-105 border border-slate-200/55 px-2 py-0.5 rounded">F0501251009</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">Lizadri Putra</span>
                <span className="font-mono text-[11px] font-bold text-slate-400 bg-slate-105 border border-slate-200/55 px-2 py-0.5 rounded">F0501251008</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom micro terms row */}
        <div className="border-t border-slate-200/60 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] font-mono text-slate-400 tracking-wider font-medium uppercase">
          <span>© 2026 AgroMonitor Project. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <span className="text-slate-350">IPB UNIVERSITY</span>
            <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
            <span className="text-slate-350">Smart Agriculture</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
