import { useState, useEffect } from 'react';
import { Hexagon, ShieldAlert, Fingerprint, Wifi, Bell, Layers, Activity, Heart, HelpCircle } from 'lucide-react';
import { ServerLogs, CpuUsage, NetworkSpider, DataGrid, ControlMatrix } from './components/FakeWidgets';
import { motion } from 'motion/react';

export default function App() {
  // --- CORE REQUIRED FUNCTIONALITY ---
  const [counters, setCounters] = useState({ lovely: 0, however: 0 });

  const fetchCounters = async () => {
      try {
          const res = await fetch('/api/counters');
          const data = await res.json();
          setCounters(data);
      } catch (err) {
          console.error('Failed to sync counters', err);
      }
  };

  useEffect(() => {
      fetchCounters();
      const interval = setInterval(fetchCounters, 2000);
      return () => clearInterval(interval);
  }, []);

  const updateCounter = async (type: 'lovely' | 'however', action: 'inc' | 'dec') => {
      setCounters(prev => ({ ...prev, [type]: prev[type] + (action === 'inc' ? 1 : -1) }));
      try {
          await fetch(`/api/counters/${type}/${action}`, { method: 'POST' });
      } catch (err) {
          console.error('Failed to update counter', err);
      }
  };

  // --- USELESS CLUTTER DATA ---
  const [uptime, setUptime] = useState(0);
  useEffect(() => {
      const i = setInterval(() => setUptime(c => c + 1), 1000);
      return () => clearInterval(i);
  }, []);

  const formatTime = (secs: number) => {
      const h = Math.floor(secs / 3600).toString().padStart(2, '0');
      const m = Math.floor((secs % 3600) / 60).toString().padStart(2, '0');
      const s = (secs % 60).toString().padStart(2, '0');
      return `${h}:${m}:${s}`;
  };

  return (
    <div className="h-screen w-full bg-neutral-950 text-neutral-300 font-mono overflow-hidden flex flex-col md:flex-row relative z-0 selection:bg-emerald-500/30">
        {/* Background noise grid */}
        <div className="absolute inset-0 pointer-events-none z-0 opacity-40 grid-bg" />

        {/* Sidebar Clutter */}
        <aside className="w-full md:w-64 bg-neutral-900 border-r border-neutral-800 flex-shrink-0 flex flex-col z-10 relative hidden md:flex shadow-[4px_0_24px_rgba(0,0,0,0.5)]">
            <div className="p-4 border-b border-neutral-800 flex items-center justify-between bg-black/40">
                <div className="flex items-center gap-2 text-cyan-500 font-bold tracking-widest text-sm">
                    <Hexagon className="w-5 h-5 animate-spin-slow" />
                    SYS_CORE_v9
                </div>
                <div className="text-[10px] text-neutral-500 font-black">UP:{formatTime(uptime)}</div>
            </div>

            <div className="p-4 flex-1 overflow-y-auto flex flex-col gap-6 text-xs custom-scrollbar">
                <div>
                    <div className="text-[10px] uppercase text-neutral-500 font-bold mb-3 tracking-[0.2em] border-b border-neutral-800 pb-1">Main Modules</div>
                    <div className="flex flex-col gap-1 text-neutral-400">
                        {['Authentication', 'Neural Link', 'Quantum Cryptography', 'Overdrive Settings'].map(item => (
                            <button key={item} className="flex items-center gap-2 p-2 hover:bg-neutral-800 rounded transition-colors text-left border border-transparent hover:border-neutral-700">
                                <Layers className="w-4 h-4 opacity-50" /> {item}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <div className="text-[10px] uppercase text-neutral-500 font-bold mb-3 tracking-[0.2em] border-b border-neutral-800 pb-1">Diagnostic</div>
                    <div className="flex flex-col gap-1 text-neutral-400">
                         {['Network Mesh', 'Heatmap', 'Load Balancers'].map(item => (
                            <button key={item} className="flex items-center gap-2 p-2 hover:bg-neutral-800 rounded transition-colors text-left border border-transparent hover:border-neutral-700">
                                <Activity className="w-4 h-4 opacity-50" /> {item}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mt-auto pt-4 border-t border-neutral-800">
                    <div className="bg-black/80 p-3 rounded border border-red-500/30 text-[10px] text-red-400/80 relative overflow-hidden backdrop-blur">
                        <motion.div 
                            className="absolute top-0 left-0 h-[100%] bg-red-500/10 w-1/3 blur-xl"
                            animate={{ left: ['-50%', '150%'] }}
                            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                        />
                        <span className="font-bold">WARN:</span> Multiple breaches detected in sector 7G. Proceed with severe caution.
                    </div>
                </div>
            </div>
        </aside>

        {/* Main Interface */}
        <div className="flex-1 flex flex-col h-full bg-neutral-950/80 z-10 overflow-hidden relative shadow-inner">
            
            {/* Header Clutter */}
            <header className="h-14 border-b border-neutral-800 bg-black/60 flex items-center justify-between px-4 flex-shrink-0 backdrop-blur-md">
                <div className="flex items-center gap-4 text-neutral-500 text-xs">
                    <span className="flex items-center gap-1 bg-red-500/10 text-red-500 px-2 py-1 flex-shrink-0 rounded border border-red-500/30 animate-pulse">
                        <ShieldAlert className="w-3 h-3" /> <span className="hidden sm:inline">SECURITY ALERT</span>
                    </span>
                    <span className="hidden sm:flex items-center gap-1 border-l border-neutral-800 pl-4 font-bold tracking-widest text-[10px]">
                        <Fingerprint className="w-3 h-3 text-cyan-500/50" /> ROOT_ACCESS
                    </span>
                </div>
                <div className="flex gap-4 items-center">
                    <div className="hidden md:flex flex-col items-end leading-none mr-2">
                        <span className="text-[10px] text-neutral-500">MEMORY_ALLOC</span>
                        <span className="text-xs text-emerald-500 font-bold">STABLE</span>
                    </div>
                    <Wifi className="text-emerald-500 w-4 h-4 opacity-80" />
                    <Bell className="text-amber-500 w-4 h-4 animate-bounce" />
                </div>
            </header>

            {/* Dashboard Grid Container */}
            <main className="flex-1 overflow-y-auto p-3 md:p-6 grid gap-4 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 auto-rows-[220px] custom-scrollbar">
                
                {/* Fake Clutter Widgets */}
                <CpuUsage />
                <ServerLogs />
                <NetworkSpider />

                {/* ========================================================= */}
                {/* --- THE IMPORTANT LOVELY COUNTER ---                      */}
                {/* ========================================================= */}
                <motion.div 
                    whileHover={{ scale: 1.01 }}
                    className="xl:col-span-1 md:col-span-2 border-2 border-pink-500/40 bg-gradient-to-br from-pink-950/40 to-black p-6 flex flex-col items-center justify-center relative group shadow-[0_0_40px_rgba(236,72,153,0.15)] overflow-hidden rounded-xl"
                >
                    <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-pink-400 to-transparent opacity-50" />
                    <div className="absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-transparent via-pink-400/30 to-transparent" />
                    
                    <div className="z-10 flex flex-col items-center w-full relative">
                        <div className="absolute top-0 right-0 text-[10px] border border-pink-500/30 text-pink-400 bg-pink-500/10 px-2 py-0.5 rounded-full animate-pulse">ACTIVE</div>
                        
                        <Heart className="w-8 h-8 text-pink-400 mb-2 group-hover:scale-125 transition-transform duration-300 drop-shadow-[0_0_10px_rgba(236,72,153,0.8)]" fill="currentColor"/>
                        <h2 className="text-xl font-black text-pink-300 uppercase tracking-[0.2em] mb-4 text-center drop-shadow-[0_0_10px_rgba(236,72,153,0.5)]">
                            Lovely counter
                        </h2>
                        
                        <div className="relative w-32 h-32 rounded-full border-2 border-pink-500/80 flex items-center justify-center text-4xl font-black text-white bg-pink-600/10 shadow-[0_0_30px_rgba(236,72,153,0.5)] mb-6">
                            <span className="relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">{counters.lovely}</span>
                            <div className="absolute inset-0 rounded-full border border-pink-400/50 animate-ping opacity-20" />
                        </div>
                        
                        <div className="flex gap-4 w-full justify-center">
                            <button 
                                onClick={() => updateCounter('lovely', 'dec')}
                                className="px-4 py-2 rounded-l-full border border-pink-500/40 text-xs font-bold text-pink-300 bg-pink-900/40 hover:bg-pink-800/60 hover:border-pink-400 transition-all active:scale-90 uppercase tracking-widest"
                            >- DEC</button>
                            <button 
                                onClick={() => updateCounter('lovely', 'inc')}
                                className="px-4 py-2 rounded-r-full border border-pink-500/80 text-xs font-bold text-white bg-pink-600/40 hover:bg-pink-500/60 hover:border-pink-300 hover:shadow-[0_0_15px_rgba(236,72,153,0.6)] transition-all active:scale-90 uppercase tracking-widest"
                            >+ INC</button>
                        </div>
                        
                        <div className="text-[10px] text-pink-200/50 mt-6 uppercase tracking-[0.3em] font-bold">
                            Integrity: {(99.9 + (counters.lovely * 0.01)).toFixed(3)}%
                        </div>
                    </div>

                    {/* Background floating particles */}
                    <div className="absolute inset-0 pointer-events-none opacity-30">
                        {Array.from({length: 8}).map((_,i) => (
                            <motion.div 
                                key={i}
                                className="absolute bg-pink-400 w-1 h-1 rounded-full shadow-[0_0_5px_rgba(236,72,153,1)]"
                                animate={{ 
                                    y: ['0%', '-1000%'],
                                    x: [Math.random() * 200 - 100, Math.random() * 200 - 100],
                                    opacity: [0, 1, 0]
                                }}
                                transition={{ 
                                    duration: 3 + Math.random() * 4, 
                                    repeat: Infinity, 
                                    ease: 'easeOut',
                                    delay: Math.random() * 2
                                }}
                                style={{ bottom: '-10%', left: `${20 + Math.random() * 60}%` }}
                            />
                        ))}
                    </div>
                </motion.div>
                
                {/* More Fake Clutter */}
                <ControlMatrix />
                <DataGrid />

                {/* ========================================================= */}
                {/* --- THE IMPORTANT HOWEVER COUNTER ---                     */}
                {/* ========================================================= */}
                <motion.div 
                    whileHover={{ scale: 1.01 }}
                    className="xl:col-span-1 md:col-span-2 border-2 border-cyan-500/40 bg-gradient-to-tl from-cyan-950/40 to-black p-6 flex flex-col items-center justify-center relative group shadow-[0_0_40px_rgba(6,182,212,0.15)] overflow-hidden rounded-xl"
                >
                    <div className="absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-transparent via-cyan-400 to-transparent opacity-50" />
                    <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
                    
                    <div className="z-10 flex flex-col items-center w-full relative">
                         <div className="absolute top-0 left-0 text-[10px] border border-cyan-500/30 text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-full">STANDBY</div>

                        <HelpCircle className="w-8 h-8 text-cyan-400 mb-2 group-hover:rotate-180 transition-transform duration-700 drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]" />
                        <h2 className="text-xl font-black text-cyan-300 uppercase tracking-[0.2em] mb-4 text-center drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]">
                            However counter
                        </h2>
                        
                        <div className="relative w-32 h-32 mt-4 rotate-45 border-2 border-cyan-500/80 flex items-center justify-center bg-cyan-600/10 shadow-[0_0_30px_rgba(6,182,212,0.5)] mb-8">
                            <span className="text-4xl font-black text-white -rotate-45 relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                                {counters.however}
                            </span>
                        </div>
                        
                        <div className="flex gap-4 w-full justify-center">
                            <button 
                                onClick={() => updateCounter('however', 'dec')}
                                className="px-5 py-2 clip-angled-l border border-cyan-500/40 text-xs font-bold text-cyan-300 bg-cyan-900/40 hover:bg-cyan-800/60 hover:border-cyan-400 transition-all active:scale-90 uppercase tracking-widest"
                            >REDUCE</button>
                            <button 
                                onClick={() => updateCounter('however', 'inc')}
                                className="px-5 py-2 clip-angled-r border border-cyan-500/80 text-xs font-bold text-white bg-cyan-600/40 hover:bg-cyan-500/60 hover:border-cyan-300 hover:shadow-[0_0_15px_rgba(6,182,212,0.6)] transition-all active:scale-90 uppercase tracking-widest"
                            >AMPLIFY</button>
                        </div>
                        
                        <div className="text-[10px] text-cyan-200/50 mt-6 uppercase tracking-[0.3em] font-bold">
                            Variance: {(Math.abs(counters.however - counters.lovely) * 1.5).toFixed(2)}x
                        </div>
                    </div>
                </motion.div>
                
                <ServerLogs />
                <CpuUsage />
            </main>
        </div>
    </div>
  );
}
