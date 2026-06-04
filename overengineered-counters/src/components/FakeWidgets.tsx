import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Terminal, Cpu, Database, Radio, Zap } from 'lucide-react';

export function ServerLogs() {
    const [logs, setLogs] = useState<string[]>([]);
    useEffect(() => {
        const i = setInterval(() => {
            const hex = Math.floor(Math.random()*16777215).toString(16).padStart(6, '0').toUpperCase();
            const mem = (Math.random() * 1024).toFixed(2);
            setLogs(prev => [`[${new Date().toISOString().split('T')[1]}] SYS_OK MEM:${mem}MB 0x${hex} DATA_FRAG`, ...prev].slice(0, 12));
        }, 600);
        return () => clearInterval(i);
    }, []);
    return (
        <div className="border border-emerald-500/30 bg-black/40 p-4 h-full flex flex-col font-mono text-[10px] sm:text-xs">
            <div className="border-b border-emerald-500/30 pb-2 mb-2 flex flex-wrap items-center justify-between text-emerald-500 gap-2">
                <span className="flex items-center gap-2"><Terminal className="w-4 h-4"/> SYNC_STREAM</span>
                <span className="animate-pulse bg-emerald-500/20 px-2 rounded-full text-emerald-400 border border-emerald-500/50">● ONLINE</span>
            </div>
            <div className="flex-1 overflow-hidden opacity-70 flex flex-col gap-1">
                {logs.map((L, i) => (
                    <div key={i} className="whitespace-nowrap truncate text-emerald-300">
                        {L} <span className="opacity-40">{(Math.random()*100).toFixed(0)}%</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function CpuUsage() {
    const [cores, setCores] = useState([0,0,0,0,0,0,0,0]);
    useEffect(() => {
        const i = setInterval(() => {
            setCores(c => c.map(() => Math.random() * 100));
        }, 1000);
        return () => clearInterval(i);
    }, []);

    return (
        <div className="border border-orange-500/30 bg-black/40 p-4 h-full flex flex-col font-mono">
            <div className="flex items-center gap-2 text-orange-500 mb-4 border-b border-orange-500/20 pb-2">
                <Cpu className="w-4 h-4"/> <span className="text-xs uppercase tracking-widest text-orange-400">Core Saturation</span>
            </div>
            <div className="grid grid-cols-4 gap-2 flex-1 relative">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,theme(colors.orange.500/10)_0%,transparent_70%)]" />
                {cores.map((usage, i) => (
                    <div key={i} className="flex flex-col justify-end items-center gap-1 bg-black/60 p-1 rounded z-10">
                        <span className="text-[10px] text-orange-300/50">{usage.toFixed(0)}</span>
                        <div className="w-full bg-orange-950/50 rounded-t overflow-hidden flex-1 relative flex flex-col justify-end">
                            <motion.div 
                                className="bg-orange-500 w-full"
                                animate={{ height: `${usage}%`, backgroundColor: usage > 80 ? '#ef4444' : '#f97316' }}
                                transition={{ duration: 0.5 }}
                            />
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-4 pt-2 border-t border-orange-500/20 flex justify-between text-[10px] text-orange-400/50">
                <span>TEMP: {(40 + Math.random()*30).toFixed(1)}°C</span>
                <span>FAN: {(2000 + Math.random()*1000).toFixed(0)}RPM</span>
            </div>
        </div>
    );
}

export function NetworkSpider() {
    const [ping, setPing] = useState(24);
    useEffect(() => {
        const i = setInterval(() => setPing(Math.floor(Math.random() * 150) + 10), 2000);
        return () => clearInterval(i);
    }, []);

    return (
        <div className="border border-indigo-500/30 bg-black/40 p-4 h-full flex flex-col items-center justify-center relative overflow-hidden group">
             <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,theme(colors.indigo.500)_1px,transparent_1px)] bg-[length:16px_16px]" />
             <motion.div 
                animate={{ rotate: 360 }} 
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 flex items-center justify-center opacity-20"
             >
                 <div className="w-[120%] aspect-square border border-indigo-500 rounded-full border-dashed" />
                 <div className="absolute w-[80%] aspect-square border border-indigo-500 rounded-full" />
             </motion.div>
             
             <div className="relative z-10 flex flex-col items-center gap-4">
                 <Radio className="w-12 h-12 text-indigo-400" />
                 <div className="text-center">
                     <div className="text-indigo-400 text-xs font-bold tracking-[0.2em] mb-1">UPLINK ESTABLISHED</div>
                     <div className="text-indigo-300/50 text-[10px] bg-black/40 px-2 py-1 rounded backdrop-blur">LATENCY: {ping}ms | G/W: {(Math.random() * 10).toFixed(2)}Gbps</div>
                 </div>
             </div>

             <motion.div 
                className="absolute left-1/2 top-1/2 w-full h-[1px] bg-indigo-500/40 origin-left"
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
             />
        </div>
    );
}

export function DataGrid() {
    const [rows, setRows] = useState(Array.from({length: 6}).map((_,i) => ({
        id: `0x${Math.floor(Math.random()*16777215).toString(16).toUpperCase()}`,
        status: Math.random() > 0.3 ? 'AOK' : 'ERR',
        hash: Math.random().toString(36).substring(2, 8).toUpperCase()
    })));

    useEffect(() => {
        const i = setInterval(() => {
            setRows(prev => prev.map(r => Math.random() > 0.9 ? { ...r, status: Math.random() > 0.3 ? 'AOK' : 'ERR', hash: Math.random().toString(36).substring(2, 8).toUpperCase() } : r))
        }, 1500);
        return () => clearInterval(i);
    }, []);

    return (
        <div className="border border-blue-500/30 bg-black/40 p-4 h-full flex flex-col font-mono text-xs overflow-hidden">
             <div className="flex items-center gap-2 text-blue-500 mb-4 border-b border-blue-500/20 pb-2">
                <Database className="w-4 h-4"/> <span className="uppercase tracking-widest text-blue-400 font-bold">Node Cluster Ledger</span>
            </div>
            <div className="flex-1 flex flex-col gap-1 opacity-80 overflow-hidden">
                <div className="flex justify-between text-blue-500/50 border-b border-blue-500/10 pb-1 mb-1 font-bold">
                    <span>ADDR</span>
                    <span>STS</span>
                    <span className="hidden sm:inline">HASH</span>
                </div>
                {rows.map((r, i) => (
                    <div key={i} className="flex justify-between text-blue-300 px-1 py-0.5 hover:bg-blue-500/20 transition-colors border-b border-blue-500/5">
                        <span>{r.id}</span>
                        <span className={r.status === 'ERR' ? 'text-red-400 bg-red-400/10 px-1 border border-red-500/30' : 'text-emerald-400 bg-emerald-400/10 px-1 border border-emerald-500/30'}>#{r.status}</span>
                        <span className="opacity-50 hidden sm:inline">{r.hash}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}

export function ControlMatrix() {
    return (
        <div className="border border-amber-500/30 bg-black/40 p-4 h-full flex flex-col font-mono text-xs">
            <div className="flex items-center gap-2 text-amber-500 mb-4 border-b border-amber-500/20 pb-2">
                <Zap className="w-4 h-4"/> <span className="uppercase tracking-widest text-amber-400 font-bold">Bypass Toggles</span>
            </div>
            <div className="grid grid-cols-2 gap-3 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                {Array.from({length: 8}).map((_, i) => (
                    <div key={i} className="flex items-center justify-between bg-black/40 border border-amber-500/20 p-2 group hover:border-amber-500/50 transition-colors">
                        <span className="text-amber-500/60 text-[10px] group-hover:text-amber-400 transition-colors">OVR_{i}</span>
                        <motion.button 
                            className="w-10 h-5 bg-black border border-amber-500/50 rounded-full relative flex items-center px-1"
                            whileTap={{ scale: 0.9 }}
                            initial={{ backgroundColor: Math.random() > 0.5 ? 'rgba(245,158,11,0.2)' : 'rgba(0,0,0,0)' }}
                        >
                            <motion.div 
                                className="w-3 h-3 bg-amber-500 rounded-full"
                                animate={{ left: Math.random() > 0.5 ? '20px' : '4px', position: 'absolute' }}
                                transition={{ type: 'spring', repeat: Infinity, repeatType: "mirror", duration: 2 + Math.random() * 5 }}
                            />
                        </motion.button>
                    </div>
                ))}
            </div>
        </div>
    )
}
