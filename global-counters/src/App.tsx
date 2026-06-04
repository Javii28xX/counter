/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Minus, Plus, Heart, AlertCircle } from 'lucide-react';

interface CountersState {
  lovely: number;
  however: number;
}

interface SpinningAnimation {
  id: string;
  type: 'lovely' | 'however';
  startX: number;
  startY: number;
}

export default function App() {
  const [counters, setCounters] = useState<CountersState>({ lovely: 0, however: 0 });
  const [animations, setAnimations] = useState<SpinningAnimation[]>([]);

  const fetchCounters = async () => {
    try {
      const res = await fetch('/api/counters');
      if (res.ok) {
        const data = await res.json();
        setCounters(data);
      }
    } catch (error) {
      console.error("Failed to fetch counters", error);
    }
  };

  // Poll for global exact state
  useEffect(() => {
    fetchCounters();
    const interval = setInterval(fetchCounters, 1500);
    return () => clearInterval(interval);
  }, []);

  const triggerAnimation = (type: 'lovely' | 'however', e: React.MouseEvent) => {
    const id = Date.now().toString() + Math.random().toString();
    const { clientX, clientY } = e;
    const paddingX = Math.min(clientX - 50, window.innerWidth - 100);
    const paddingY = Math.min(clientY - 50, window.innerHeight - 100);

    setAnimations(prev => [...prev, {
      id,
      type,
      startX: paddingX,
      startY: paddingY
    }]);

    // Automatically remove animation after it completes (1.5s total)
    setTimeout(() => {
      setAnimations(prev => prev.filter(anim => anim.id !== id));
    }, 1500);
  };

  const handleUpdateCounter = async (type: 'lovely' | 'however', action: 'increase' | 'decrease', e: React.MouseEvent) => {
    // Eager update for snappier UI
    setCounters(prev => ({
      ...prev,
      [type]: action === 'increase' ? prev[type] + 1 : prev[type] - 1
    }));
    
    // Trigger fun text
    triggerAnimation(type, e);

    try {
      const res = await fetch(`/api/counters/${type}/${action}`, { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        setCounters(data);
      }
    } catch (error) {
      console.error("Failed to update counter", error);
      fetchCounters(); // Restore true state on failure
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col p-4 sm:p-8 font-sans overflow-hidden">
      
      {/* Floating text animations container */}
      <AnimatePresence>
        {animations.map(anim => (
          <motion.div
            key={anim.id}
            initial={{ opacity: 0, scale: 0.5, rotate: 0, x: 0, y: 0 }}
            animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1.5, 1.5, 1.5], rotate: 720, x: (Math.random() - 0.5) * 600, y: (Math.random() - 0.5) * 600 }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 3, ease: "easeOut" }}
            className={`pointer-events-none fixed z-50 select-none uppercase tracking-[0.1em] ${
              anim.type === 'lovely' ? 'text-pink-500' : 'text-indigo-500'
            }`}
            style={{ 
              left: anim.startX, 
              top: anim.startY,
              fontWeight: 900,
              fontSize: `${Math.random() * 30 + 20}px` 
            }}
          >
            {anim.type === 'lovely' ? 'Lovely' : 'However'}
          </motion.div>
        ))}
      </AnimatePresence>

      <div className="max-w-5xl mx-auto w-full flex-1 flex flex-col justify-center h-full">
        {/* Global Connectivity Header */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 border-b border-white/10 pb-4 gap-4">
          <div className="flex flex-col">
            <h1 className="text-xs uppercase tracking-[0.3em] text-zinc-500 font-bold mb-1">System Status</h1>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-emerald-500 text-sm font-mono tracking-tight">GLOBAL SYNC ACTIVE</span>
            </div>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-zinc-500 text-xs uppercase tracking-widest mb-1">Global Users</p>
            <p className="text-xl font-mono tracking-tighter">LIVE</p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1 min-h-[400px]">
          {/* Lovely Counter */}
          <div className="group bg-zinc-900 border border-white/5 rounded-[2.5rem] p-8 sm:p-10 flex flex-col justify-between hover:border-pink-500/30 transition-all duration-500 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-pink-500/5 blur-[100px] rounded-full pointer-events-none"></div>
            
            <div className="relative z-10">
              <span className="text-xs font-bold uppercase tracking-[0.4em] text-pink-400 opacity-60 flex items-center gap-2 mb-1">
                <Heart size={14} fill="currentColor" /> Collective Vibe
              </span>
              <h2 className="text-3xl sm:text-4xl font-light">Lovely counter</h2>
            </div>
            
            <div className="flex flex-col items-center justify-center py-8 relative z-10">
              <span className="text-[100px] sm:text-[140px] font-bold tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-600 tabular-nums">
                {counters.lovely}
              </span>
            </div>
            
            <div className="flex gap-4 relative z-10">
              <button 
                onClick={(e) => handleUpdateCounter('lovely', 'decrease', e)}
                className="flex-1 h-16 sm:h-20 rounded-2xl bg-zinc-800 border border-white/5 hover:bg-zinc-700 text-white transition-colors flex items-center justify-center active:scale-95"
                aria-label="Decrease lovely counter"
              >
                <Minus size={24} strokeWidth={2} />
              </button>
              <button 
                onClick={(e) => handleUpdateCounter('lovely', 'increase', e)}
                className="flex-[2] h-16 sm:h-20 rounded-2xl bg-pink-600 hover:bg-pink-500 text-white shadow-lg shadow-pink-900/20 transition-colors flex items-center justify-center active:scale-95"
                aria-label="Increase lovely counter"
              >
                <Plus size={28} strokeWidth={2.5} />
              </button>
            </div>
          </div>

          {/* However Counter */}
          <div className="group bg-zinc-900 border border-white/5 rounded-[2.5rem] p-8 sm:p-10 flex flex-col justify-between hover:border-indigo-500/30 transition-all duration-500 relative overflow-hidden">
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-indigo-500/5 blur-[100px] rounded-full pointer-events-none"></div>

            <div className="relative z-10">
              <span className="text-xs font-bold uppercase tracking-[0.4em] text-indigo-400 opacity-60 flex items-center gap-2 mb-1">
                <AlertCircle size={14} strokeWidth={2.5} /> Logic Stream
              </span>
              <h2 className="text-3xl sm:text-4xl font-light">However counter</h2>
            </div>
            
            <div className="flex flex-col items-center justify-center py-8 relative z-10">
              <span className="text-[100px] sm:text-[140px] font-bold tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-600 tabular-nums">
                {counters.however}
              </span>
            </div>
            
            <div className="flex gap-4 relative z-10">
              <button 
                onClick={(e) => handleUpdateCounter('however', 'decrease', e)}
                className="flex-1 h-16 sm:h-20 rounded-2xl bg-zinc-800 border border-white/5 hover:bg-zinc-700 text-white transition-colors flex items-center justify-center active:scale-95"
                aria-label="Decrease however counter"
              >
                <Minus size={24} strokeWidth={2} />
              </button>
              <button 
                onClick={(e) => handleUpdateCounter('however', 'increase', e)}
                className="flex-[2] h-16 sm:h-20 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-900/20 transition-colors flex items-center justify-center active:scale-95"
                aria-label="Increase however counter"
              >
                <Plus size={28} strokeWidth={2.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <footer className="mt-8 flex justify-between items-end opacity-40">
          <div className="max-w-xs hidden sm:block">
            <p className="text-[10px] leading-relaxed uppercase tracking-tighter">
              This interface synchronizes in real-time with the global node network. Every interaction is recorded on the decentralized pulse ledger. No latency. Pure interaction.
            </p>
          </div>
          <div className="font-mono text-xs italic opacity-60 sm:opacity-100">v1.1.0 - STABLE_BUILD</div>
        </footer>
      </div>
    </div>
  );
}
