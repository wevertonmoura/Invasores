import { Play, Activity, TrendingUp, Flame, Timer } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AnimatedPage from '../components/AnimatedPage';
import { useEffect, useState } from 'react';
import { storage } from '../utils/storage';
import type { RunData } from '../utils/storage';

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ km: "0,0", runs: 0 });
  const [lastRun, setLastRun] = useState<RunData | null>(null);

  useEffect(() => {
    const total = storage.getTotalStats();
    setStats({ km: total.totalKm, runs: total.totalRuns });
    const allRuns = storage.getRuns();
    if (allRuns.length > 0) setLastRun(allRuns[0]);
  }, []);

  return (
    <AnimatedPage>
      <div className="space-y-8 pb-24">
        <div className="relative overflow-hidden bg-gradient-to-br from-orange-600 via-orange-500 to-red-600 rounded-3xl p-8 shadow-2xl">
          <div className="absolute top-0 right-0 p-4 opacity-10"><Flame size={120} fill="white" /></div>
          <h3 className="text-3xl font-black text-white mb-2 relative z-10">Olá, Invasor! ⚡</h3>
          <p className="text-white/90 text-lg font-medium relative z-10 max-w-[80%]">{lastRun ? "Continue mantendo o ritmo!" : "Pronto para sua primeira corrida?"}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div onClick={() => navigate('/activities')} className="bg-zinc-900/50 border border-zinc-800 p-5 rounded-2xl cursor-pointer hover:border-inv-orange/50 transition active:scale-95 group">
            <div className="flex items-center gap-2 text-inv-gray mb-2 group-hover:text-inv-orange transition"><Activity size={16} className="text-green-500" /><span className="text-[10px] font-bold uppercase tracking-wide">Total Km</span></div>
            <p className="text-2xl font-black text-white">{stats.km} <span className="text-sm text-zinc-500 font-normal">km</span></p>
          </div>
          <div onClick={() => navigate('/activities')} className="bg-zinc-900/50 border border-zinc-800 p-5 rounded-2xl cursor-pointer hover:border-inv-orange/50 transition active:scale-95 group">
            <div className="flex items-center gap-2 text-inv-gray mb-2 group-hover:text-inv-orange transition"><TrendingUp size={16} className="text-blue-500" /><span className="text-[10px] font-bold uppercase tracking-wide">Treinos</span></div>
            <p className="text-2xl font-black text-white">{stats.runs}</p>
          </div>
        </div>

        {lastRun ? (
          <div className="bg-inv-card border border-zinc-800 rounded-2xl p-6 shadow-lg relative overflow-hidden">
            <div className="flex justify-between items-center mb-4"><h3 className="text-white font-bold flex items-center gap-2"><Activity className="text-inv-orange" size={20} /> Última Atividade</h3><span className="text-xs text-zinc-500 bg-zinc-900 px-2 py-1 rounded-md">{lastRun.date}</span></div>
            <div className="flex justify-between items-end">
              <div><p className="text-xs text-zinc-500 uppercase font-bold mb-1">Distância</p><p className="text-4xl font-black text-white italic">{(lastRun.distance / 1000).toFixed(2)}<span className="text-lg text-zinc-500 not-italic ml-1">km</span></p></div>
              <div className="text-right"><div className="flex items-center gap-1 text-inv-orange font-mono font-bold text-xl"><Timer size={18} /> {lastRun.time}</div></div>
            </div>
            <button onClick={() => navigate('/run')} className="mt-6 w-full bg-zinc-800 hover:bg-zinc-700 text-white py-3 rounded-xl font-bold transition flex items-center justify-center gap-2"><Play size={18} fill="currentColor" /> Nova Corrida</button>
          </div>
        ) : (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-10 text-center">
            <div className="w-20 h-20 bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse"><Play size={32} className="text-zinc-500" fill="currentColor" /></div>
            <h3 className="text-xl font-bold text-white mb-2">Começar Jornada</h3>
            <button onClick={() => navigate('/run')} className="text-inv-orange font-bold text-sm uppercase hover:text-white transition">Ir para o mapa &rarr;</button>
          </div>
        )}
      </div>
    </AnimatedPage>
  );
}