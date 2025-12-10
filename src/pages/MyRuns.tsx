import { useEffect, useState } from 'react';
import { storage } from '../utils/storage';
import type { RunData } from '../utils/storage';
import { Calendar, Timer, MapPin, Trash2, TrendingUp } from 'lucide-react';
import AnimatedPage from '../components/AnimatedPage';
import { useNavigate } from 'react-router-dom';

export default function MyRuns() {
  const [runs, setRuns] = useState<RunData[]>([]);
  const navigate = useNavigate();

  useEffect(() => { loadRuns(); }, []);
  const loadRuns = () => { setRuns(storage.getRuns()); };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Apagar esta corrida?")) {
      storage.deleteRun(id);
      loadRuns();
    }
  };

  return (
    <AnimatedPage>
      <div className="space-y-6 pb-24">
        <h2 className="text-3xl font-black italic text-white flex items-center gap-2">MINHAS CORRIDAS <TrendingUp className="text-inv-orange" /></h2>
        {runs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 bg-zinc-900/50 rounded-2xl border border-zinc-800 text-center px-6"><div className="bg-zinc-800 p-4 rounded-full mb-4 opacity-50"><MapPin size={32} className="text-zinc-500" /></div><h3 className="text-white font-bold text-lg mb-2">Histórico Vazio</h3><p className="text-zinc-500 text-sm">Você ainda não completou nenhum treino registrado.</p></div>
        ) : (
          <div className="space-y-4">
            {runs.map((run) => (
              <div key={run.id} onClick={() => navigate(`/activity/${run.id}`)} className="bg-inv-card border border-zinc-800 rounded-xl p-5 shadow-lg flex justify-between items-center relative overflow-hidden group cursor-pointer hover:border-inv-orange transition">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-inv-orange"></div>
                <div className="flex items-center gap-4"><div className="bg-zinc-800 p-3 rounded-xl text-inv-orange"><Calendar size={20} /></div><div><p className="text-white font-black text-lg italic uppercase">Corrida</p><p className="text-zinc-500 text-xs font-bold">{run.date}</p></div></div>
                <div className="flex items-center gap-4">
                  <div className="text-right"><p className="text-2xl font-black text-white italic tracking-tighter">{(run.distance / 1000).toFixed(2)} <span className="text-xs font-normal text-zinc-500 not-italic">km</span></p><div className="flex items-center justify-end gap-1 text-inv-orange text-xs font-bold font-mono mt-1"><Timer size={12} />{run.time}</div></div>
                  <button onClick={(e) => handleDelete(run.id, e)} className="bg-zinc-900 p-3 rounded-full text-zinc-500 hover:text-red-500 hover:bg-red-900/20 transition"><Trash2 size={18} /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AnimatedPage>
  );
}