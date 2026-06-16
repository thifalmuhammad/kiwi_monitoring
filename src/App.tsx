import React, { useState, useEffect, useRef } from 'react';
import { KiwiRecord, SweetnessCategory, SWEETNESS_CONFIGS } from './types';
import { INITIAL_KIWI_RECORDS, generateRandomMeasurement } from './data';
import { collection, doc, getDocs, setDoc, deleteDoc, onSnapshot, getDocFromServer } from 'firebase/firestore';
import { db, OperationType, handleFirestoreError } from './lib/firebase';
import { MetricCard } from './components/MetricCard';
import { FruitSummary } from './components/FruitSummary';
import { MeasurementTable } from './components/MeasurementTable';
import { AnalyticalChart } from './components/AnalyticalChart';
import { LandingPage } from './components/LandingPage';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, 
  Settings, 
  HelpCircle, 
  Info, 
  Sparkles, 
  Wifi, 
  Gauge, 
  Layers,
  Award,
  CircleCheck,
  Flame,
  Binary,
  Frown,
  Meh,
  Smile,
  Play,
  Pause,
  ArrowLeft
} from 'lucide-react';

export default function App() {
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');
  const [records, setRecords] = useState<KiwiRecord[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const recordsRef = useRef<KiwiRecord[]>([]);

  // Keep ref up to date to prevent stale closure in interval
  useEffect(() => {
    recordsRef.current = records;
  }, [records]);

  const [notifications, setNotifications] = useState<{ 
    id: number; 
    message: string; 
    type: 'success' | 'info' | 'warn'; 
    sweetness?: SweetnessCategory 
  }[]>([]);

  // Clock state
  const [currentTime, setCurrentTime] = useState('');

  // Validate Connection to Firestore on boot
  useEffect(() => {
    async function testConnection() {
      try {
        await getDocFromServer(doc(db, 'test-connection', 'status'));
      } catch (error) {
        if (error instanceof Error && error.message.includes('the client is offline')) {
          console.error("Please check your Firebase configuration.");
        }
      }
    }
    testConnection();
  }, []);

  // Synchronize and subscribe with Firestore DB
  useEffect(() => {
    const recordsCol = collection(db, 'records');
    let isInitialLoad = true;
    
    const unsubscribe = onSnapshot(recordsCol, async (snapshot) => {
      if (snapshot.empty) {
        // Seed the database with initial kiwi records if database starts empty
        try {
          for (const record of INITIAL_KIWI_RECORDS) {
            await setDoc(doc(db, 'records', String(record.id)), record);
          }
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, 'records');
        }
      } else {
        const list: KiwiRecord[] = [];
        snapshot.forEach((docSnap) => {
          list.push(docSnap.data() as KiwiRecord);
        });
        // Sort descending by id
        list.sort((a, b) => b.id - a.id);
        setRecords(list);

        // Generate notifications only for live newly added documents from sensor / IoT
        if (!isInitialLoad) {
          snapshot.docChanges().forEach((change) => {
            if (change.type === 'added') {
              const data = change.doc.data() as KiwiRecord;
              if (data && data.sweetness) {
                let type: 'success' | 'info' | 'warn' = 'info';
                if (data.sweetness === 'Sangat Manis' || data.sweetness === 'Manis') {
                  type = 'success';
                } else if (data.sweetness === 'Sangat Asam') {
                  type = 'warn';
                } else {
                  type = 'info';
                }

                addNotification(
                  `Hasil Pindai Sampel #${data.id}: Terbaca ${data.brix} °Bx (${data.sweetness})`,
                  type,
                  data.sweetness
                );
              }
            }
          });
        } else {
          isInitialLoad = false;
        }
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'records');
    });

    return () => unsubscribe();
  }, []);

  // Clock runner
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const pad = (n: number) => n.toString().padStart(2, '0');
      setCurrentTime(`${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Notification helper
  const addNotification = (
    message: string, 
    type: 'success' | 'info' | 'warn' = 'info', 
    sweetness?: SweetnessCategory
  ) => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type, sweetness }].slice(-3)); // keep last 3 toasts
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4500);
  };

  // Automated simulation interval hook
  useEffect(() => {
    if (!isSimulating) return;

    addNotification('Mode Simulasi Sensor IoT Aktif. Mengirim data real-time ke Firebase...', 'info');

    const simInterval = setInterval(() => {
      handleNewMeasurement();
    }, 5000); // 5 seconds interval

    return () => {
      clearInterval(simInterval);
    };
  }, [isSimulating]);

  // Add new measurement handler (triggers scanner simulation in Firestore)
  const handleNewMeasurement = async () => {
    const currentRecords = recordsRef.current;
    const nextId = currentRecords.length > 0 ? Math.max(...currentRecords.map(r => r.id)) + 1 : 1;
    const newRecord = generateRandomMeasurement(nextId);
    try {
      await setDoc(doc(db, 'records', String(newRecord.id)), newRecord);
      // Real-time onSnapshot will pick this up automatically and alert with custom sweetness
    } catch (error) {
      addNotification('Gagal menambahkan hasil pindai', 'warn');
      handleFirestoreError(error, OperationType.CREATE, `records/${newRecord.id}`);
    }
  };

  // Delete record handler
  const handleDeleteRecord = async (id: number) => {
    try {
      await deleteDoc(doc(db, 'records', String(id)));
      addNotification(`Pengukuran #${id} berhasil didelete dari Firebase`, 'warn');
    } catch (error) {
      addNotification('Gagal mendelete data', 'warn');
      handleFirestoreError(error, OperationType.DELETE, `records/${id}`);
    }
  };

  // Reset to screenshot state
  const handleResetRecords = async () => {
    try {
      // Delete all
      const snapshot = await getDocs(collection(db, 'records'));
      for (const d of snapshot.docs) {
        await deleteDoc(doc(db, 'records', d.id));
      }
      
      // Re-seed
      for (const record of INITIAL_KIWI_RECORDS) {
        await setDoc(doc(db, 'records', String(record.id)), record);
      }
      addNotification('Sistem berhasil direstore ke data bawaan dari Firebase', 'info');
    } catch (error) {
      addNotification('Gagal merestore data bawaan', 'warn');
      handleFirestoreError(error, OperationType.DELETE, 'records');
    }
  };

  // Aggregate current stats
  const latestRecord = records[0]; // records are sorted descending (latest first)
  const currentSweetness = latestRecord ? latestRecord.sweetness : 'Sistem Siap';
  const currentBrix = latestRecord ? latestRecord.brix : '0';
  const currentConfig = latestRecord ? SWEETNESS_CONFIGS[latestRecord.sweetness] : {
    color: '#10b981',
    indicatorColor: '#10b981',
    badgeClass: 'bg-emerald-500/10 text-emerald-400'
  };

  // Aggregate counts for FruitSummary
  const counts: Record<SweetnessCategory, number> = {
    'Sangat Asam': records.filter(r => r.sweetness === 'Sangat Asam').length,
    'Asam': records.filter(r => r.sweetness === 'Asam').length,
    'Manis': records.filter(r => r.sweetness === 'Manis').length,
    'Sangat Manis': records.filter(r => r.sweetness === 'Sangat Manis').length,
  };

  if (view === 'landing') {
    return (
      <>
        <LandingPage 
          onOpenDashboard={() => setView('dashboard')} 
          isSimulating={isSimulating}
          onToggleSimulation={() => setIsSimulating(!isSimulating)}
        />
        {/* Floating live alert notifications for IoT sync on landing page */}
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 max-w-sm pointer-events-none">
          <AnimatePresence>
            {notifications.map((notif) => {
              const style = 
                notif.sweetness === 'Sangat Asam' ? 'bg-rose-50 border-rose-200 text-rose-900' :
                notif.sweetness === 'Asam' ? 'bg-orange-50 border-orange-200 text-orange-950' :
                notif.sweetness === 'Manis' ? 'bg-emerald-50 border-emerald-200 text-emerald-950' :
                notif.sweetness === 'Sangat Manis' ? 'bg-amber-50 border-amber-200 text-amber-950' :
                notif.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-900' :
                notif.type === 'warn' ? 'bg-rose-50 border-rose-200 text-rose-900' :
                'bg-white border-slate-200 text-slate-700';

              const Icon = 
                notif.sweetness === 'Sangat Asam' ? Frown :
                notif.sweetness === 'Asam' ? Meh :
                notif.sweetness === 'Manis' ? Smile :
                notif.sweetness === 'Sangat Manis' ? Sparkles :
                Info;

              const iconColor = 
                notif.sweetness === 'Sangat Asam' ? 'text-rose-500' :
                notif.sweetness === 'Asam' ? 'text-orange-500' :
                notif.sweetness === 'Manis' ? 'text-emerald-500' :
                notif.sweetness === 'Sangat Manis' ? 'text-amber-500 animate-pulse' :
                'text-blue-500';

              return (
                <motion.div
                  key={notif.id}
                  initial={{ opacity: 0, scale: 0.9, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -10 }}
                  className={`py-3 px-4 rounded-xl border border-slate-200 shadow-md backdrop-blur-md pointer-events-auto flex items-center justify-between gap-3 ${style}`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 shrink-0 ${iconColor}`} />
                    <span className="text-xs font-semibold font-sans">{notif.message}</span>
                  </div>
                  <button 
                    onClick={() => setNotifications(prev => prev.filter(n => n.id !== notif.id))}
                    className="text-[10px] font-bold font-mono text-slate-400 hover:text-slate-700 uppercase cursor-pointer"
                  >
                    X
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans relative overflow-x-hidden p-3 md:p-6 select-none flex flex-col justify-between">
      
      {/* Background radial soft ambient glows for sleek tech feel */}
      <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none z-0" />
      <div className="absolute -right-25 top-1/3 h-96 w-96 rounded-full bg-amber-500/5 blur-[120px] pointer-events-none z-0" />
      <div className="absolute left-1/3 bottom-10 h-80 w-80 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none z-0" />

      {/* Main Core Container */}
      <div className="max-w-7xl mx-auto w-full space-y-4 z-10 relative">
        
        {/* Top Minimalist Navigation / Breadcrumbs */}
        <div className="flex items-center justify-between px-1 shrink-0">
          <button
            onClick={() => setView('landing')}
            className="group flex items-center gap-2.5 text-xs font-bold text-slate-500 hover:text-emerald-700 transition-colors cursor-pointer select-none"
            title="Kembali ke Landing Page Utama"
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-xl border border-slate-200 bg-white shadow-xs group-hover:border-emerald-250 group-hover:bg-emerald-50/80 group-hover:shadow-sm transition-all duration-200">
              <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
            </div>
            <span className="font-sans">Kembali ke Beranda</span>
          </button>
          
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-400 font-bold bg-slate-105 border border-slate-200/50 px-2.5 py-1 rounded-lg">
            <span>DASHBOARD</span>
            <span className="text-slate-350">/</span>
            <span className="text-slate-400 font-extrabold uppercase text-[9px] font-mono">KIWI MONITOR</span>
          </div>
        </div>

        {/* Core Header */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-5 rounded-2xl border border-slate-200 bg-white/70 backdrop-blur-xl shrink-0">
          <div className="flex items-center gap-3.5">
            {/* Elegant glowing Kiwi Logo representation */}
            <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-sm overflow-hidden shrink-0 group">
              {/* Inner glowing core representation */}
              <div className="absolute inset-0.5 rounded-[10px] bg-white flex items-center justify-center">
                <span className="text-xl group-hover:scale-110 transition-transform duration-300">🥝</span>
              </div>
              {/* Spinning tech ring */}
              <div className="absolute inset-0 border border-emerald-400/25 border-dashed rounded-xl animate-spin-slow duration-10000 opacity-60" />
            </div>

            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-lg md:text-xl font-black tracking-tight text-slate-800 uppercase font-sans leading-none">
                  Monitoring Kemanisan & Brix
                </h1>
              </div>
              <p className="text-xs text-slate-550 font-medium font-sans flex items-center gap-1.5 mt-1.5">
                <span>Kualitas Buah Kiwi</span>
                <span className="h-1 w-1 rounded-full bg-slate-300" />
                <span className="text-emerald-700 font-semibold flex items-center gap-1">
                  <Wifi className="w-3 h-3 text-emerald-600" /> Integrasi IoT Optis
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3.5 flex-wrap">
            {/* Auto-Simulation Toggle Button */}
            <button
              onClick={() => setIsSimulating(!isSimulating)}
              className={`flex items-center gap-1.5 font-bold text-xs uppercase px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer ${
                isSimulating 
                  ? 'bg-amber-500 hover:bg-amber-600 border-amber-500 text-white shadow-md animate-pulse' 
                  : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700 shadow-xs'
              }`}
              title={isSimulating ? "Matikan Auto Simulasi" : "Aktifkan Auto Simulasi Sensor IoT"}
            >
              {isSimulating ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-white animate-spin" style={{ animationDuration: '3s' }} />
                  Simulasi Aktif (5s)
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-slate-500" />
                  Auto Simulasi IoT
                </>
              )}
            </button>

            {/* Scan Simulation Button */}
            <button
              onClick={handleNewMeasurement}
              className="flex items-center gap-1.5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold text-xs uppercase px-3.5 py-2.5 rounded-xl border border-emerald-500/20 shadow-xs hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer"
              title="Simulasikan pemindaian sampel baru menggunakan sensor optis IoT"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-100" />
              Pindai Sampel Baru
            </button>

            {/* Clock Indicator */}
            <div className="bg-slate-50 border border-slate-200 px-3.5 py-1.5 rounded-xl text-right font-mono text-[11px] font-medium text-slate-500 shadow-xs hidden md:flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-pulse" />
              <span>{currentTime || 'Clock Calibrating...'}</span>
            </div>

            {/* Glowing System Pulse Badge */}
            <div className="bg-white/80 border border-slate-200 px-4 py-2 rounded-xl flex items-center gap-3 shadow-xs">
              <span className="text-slate-550 text-[10px] font-mono tracking-wider font-bold uppercase">SISTEM INSTRUMEN</span>
              <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-[10px] font-sans font-black text-emerald-700 uppercase tracking-widest">
                  Sistem Siap
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Top Metric Cards Row (Tingkat Kemanisan & Kadar Gula Brix) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* TINGKAT KEMANISAN */}
          <MetricCard
            title="Tingkat Kemanisan"
            value={currentSweetness}
            subtext="Klasifikasi tingkat kematangan non-kontak berbasis spektrum optik"
            indicatorColor={currentConfig.indicatorColor}
            isGlowing={!!latestRecord}
            icon={<Award className="w-4 h-4 text-emerald-600" />}
          />

          {/* KADAR GULA (BRIX) */}
          <MetricCard
            title="Kadar Gula (Brix)"
            value={latestRecord ? latestRecord.brix : 'STBY'}
            unit="°Bx"
            subtext="Estimasi kelarutan konsentrasi sukrosa padat zat cair"
            indicatorColor={currentConfig.indicatorColor}
            isGlowing={!!latestRecord}
            icon={<Gauge className="w-4 h-4 text-emerald-600" />}
          />
        </div>

        {/* Dashboard Grid body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left panel cols (Summary Stats) */}
          <div className="lg:col-span-7">
            {/* Fruit Summary widget component */}
            <FruitSummary counts={counts} />
          </div>

          {/* Right panel cols (Analysis graphs, details) */}
          <div className="lg:col-span-5">
            <AnalyticalChart records={records} />
          </div>
        </div>

        {/* Measurement History Table widget */}
        <MeasurementTable 
          records={records}
          onDeleteRecord={handleDeleteRecord}
          onResetRecords={handleResetRecords}
        />

      </div>

      {/* Floating alert notifications */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 max-w-sm pointer-events-none">
        <AnimatePresence>
          {notifications.map((notif) => {
            const style = 
              notif.sweetness === 'Sangat Asam' ? 'bg-rose-50 border-rose-200 text-rose-900' :
              notif.sweetness === 'Asam' ? 'bg-orange-50 border-orange-200 text-orange-950' :
              notif.sweetness === 'Manis' ? 'bg-emerald-50 border-emerald-200 text-emerald-950' :
              notif.sweetness === 'Sangat Manis' ? 'bg-amber-50 border-amber-200 text-amber-950' :
              notif.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-900' :
              notif.type === 'warn' ? 'bg-rose-50 border-rose-200 text-rose-900' :
              'bg-white border-slate-200 text-slate-700';

            const Icon = 
              notif.sweetness === 'Sangat Asam' ? Frown :
              notif.sweetness === 'Asam' ? Meh :
              notif.sweetness === 'Manis' ? Smile :
              notif.sweetness === 'Sangat Manis' ? Sparkles :
              Info;

            const iconColor = 
              notif.sweetness === 'Sangat Asam' ? 'text-rose-500' :
              notif.sweetness === 'Asam' ? 'text-orange-500' :
              notif.sweetness === 'Manis' ? 'text-emerald-500' :
              notif.sweetness === 'Sangat Manis' ? 'text-amber-500 animate-pulse' :
              'text-blue-500';

            return (
              <motion.div
                key={notif.id}
                initial={{ opacity: 0, scale: 0.9, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -10 }}
                className={`py-3 px-4 rounded-xl border border-slate-200 shadow-md backdrop-blur-md pointer-events-auto flex items-center justify-between gap-3 ${style}`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 shrink-0 ${iconColor}`} />
                  <span className="text-xs font-semibold font-sans">{notif.message}</span>
                </div>
                <button 
                  onClick={() => setNotifications(prev => prev.filter(n => n.id !== notif.id))}
                  className="text-[10px] font-bold font-mono text-slate-400 hover:text-slate-700 uppercase cursor-pointer"
                >
                  X
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Humble Footer containing licensing */}
      <footer className="max-w-7xl mx-auto w-full border-t border-slate-200 mt-8 pt-4 pb-2 text-center text-[10px] font-mono text-slate-400 tracking-wide uppercase shrink-0 flex flex-col sm:flex-row items-center justify-between gap-2">
        <span>SISTEM MONITORING OPTIK PATEN © 2026 PT KIWI DIGITAL INDONESIA</span>
        <span className="flex items-center gap-2">
          <span>Stabilitas Kalibrasi: 99.98%</span>
          <span className="bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded font-bold border border-emerald-200 text-[9px]">ONLINE</span>
        </span>
      </footer>
    </div>
  );
}
