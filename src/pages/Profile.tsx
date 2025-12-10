import { User, Settings, MapPin, Award, TrendingUp, Calendar, Zap, Medal } from 'lucide-react';
import { useEffect, useState } from 'react';
import { storage } from '../utils/storage';
import { useNavigate } from 'react-router-dom';
import AnimatedPage from '../components/AnimatedPage';
import WeeklyChart from '../components/WeeklyChart';

export default function Profile() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ totalKm: "0.0", totalRuns: 0 });
  const [achievements, setAchievements] = useState({ firstRun: false, speedster: false, marathon: false });

  useEffect(() => {
    const data = storage.getTotalStats();
    setStats(data);
    const runs = storage.getRuns();
    const totalKmVal = parseFloat(data.totalKm.replace(',', '.'));
    const hasFastRun = runs.some(r => {
      const [min] = r.pace.split(':').map(Number);
      return min < 6 && r.distance > 100;
    });
    setAchievements({ firstRun: runs.length > 0, speedster: hasFastRun, marathon: totalKmVal >= 5.0 });
  }, []);

  return (
    <AnimatedPage>
      <div className="space-y-8 pb-24">
        <div className="flex items-center gap-4 pt-4">
          <div className="w-20 h-20 bg-gradient-to-tr from-inv-orange to-red-600 rounded-full flex items-center justify-center shadow-2xl border-4 border-inv-black"><User size={40} className="text-white" /></div>
          <div><h2 className="text-2xl font-black text-white italic">Atleta Invasor</h2><div className="flex items-center gap-1 text-inv-gray text-sm"><MapPin size={14} /><span>Recife, PE</span></div></div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div onClick={() => navigate('/activities')} className="bg-inv-card border border-zinc-800 p-5 rounded-2xl shadow-lg cursor-pointer hover:border-inv-orange/50 transition active:scale-95 group"><div className="flex items-center gap-2 text-inv-gray mb-2 group-hover:text-inv-orange transition"><TrendingUp size={16} className="text-inv-orange" /><span className="text-[10px] font-bold uppercase tracking-widest">Km Total</span></div><p className="text-3xl font-black text-white">{stats.totalKm}</p></div>
          <div onClick={() => navigate('/activities')} className="bg-inv-card border border-zinc-800 p-5 rounded-2xl shadow-lg cursor-pointer hover:border-inv-orange/50 transition active:scale-95 group"><div className="flex items-center gap-2 text-inv-gray mb-2 group-hover:text-inv-orange transition"><Award size={16} className="text-yellow-500" /><span className="text-[10px] font-bold uppercase tracking-widest">Treinos</span></div><p className="text-3xl font-black text-white">{stats.totalRuns}</p></div>
        </div>

        <WeeklyChart />

        <div className="space-y-4">
          <h3 className="text-white font-bold text-lg flex items-center gap-2"><Award className="text-inv-orange" size={20} /> Conquistas Desbloqueadas</h3>
          <div className="grid grid-cols-1 gap-3">
            <div className={`border rounded-xl p-4 flex items-center gap-4 transition-all duration-500 ${achievements.firstRun ? 'bg-inv-orange/10 border-inv-orange' : 'bg-zinc-900/30 border-zinc-800 opacity-40 grayscale'}`}>
               <div className={`p-3 rounded-full ${achievements.firstRun ? 'bg-inv-orange text-white' : 'bg-zinc-800 text-zinc-600'}`}><Calendar size={24} /></div>
               <div><p className="text-white font-bold">Primeiros Passos</p><p className="text-xs text-zinc-500">{achievements.firstRun ? 'Concluído!' : 'Complete sua primeira corrida.'}</p></div>
            </div>
            <div className={`border rounded-xl p-4 flex items-center gap-4 transition-all duration-500 ${achievements.speedster ? 'bg-yellow-500/10 border-yellow-500' : 'bg-zinc-900/30 border-zinc-800 opacity-40 grayscale'}`}>
               <div className={`p-3 rounded-full ${achievements.speedster ? 'bg-yellow-500 text-black' : 'bg-zinc-800 text-zinc-600'}`}><Zap size={24} fill="currentColor" /></div>
               <div><p className="text-white font-bold">The Flash</p><p className="text-xs text-zinc-500">{achievements.speedster ? 'Uau! Ritmo abaixo de 6:00 min/km.' : 'Faça um treino com Pace < 6:00.'}</p></div>
            </div>
            <div className={`border rounded-xl p-4 flex items-center gap-4 transition-all duration-500 ${achievements.marathon ? 'bg-blue-500/10 border-blue-500' : 'bg-zinc-900/30 border-zinc-800 opacity-40 grayscale'}`}>
               <div className={`p-3 rounded-full ${achievements.marathon ? 'bg-blue-500 text-white' : 'bg-zinc-800 text-zinc-600'}`}><Medal size={24} /></div>
               <div><p className="text-white font-bold">Resistência Pura</p><p className="text-xs text-zinc-500">{achievements.marathon ? 'Você já acumulou mais de 5km!' : 'Chegue a 5km totais.'}</p></div>
            </div>
          </div>
        </div>
        <button className="w-full bg-zinc-800 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-zinc-700 transition"><Settings size={20} /> Configurações</button>
      </div>
    </AnimatedPage>
  );
}