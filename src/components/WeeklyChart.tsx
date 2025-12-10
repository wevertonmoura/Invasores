import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { storage } from '../utils/storage';
import { useEffect, useState } from 'react';

export default function WeeklyChart() {
  const [data, setData] = useState<{ day: string; km: number }[]>([]);

  useEffect(() => {
    const runs = storage.getRuns();
    const last7Days = [];
    const daysOfWeek = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toLocaleDateString('pt-BR');
      const dayName = daysOfWeek[d.getDay()];
      const totalKmInDay = runs.filter(r => r.date === dateStr).reduce((acc, curr) => acc + curr.distance, 0);
      last7Days.push({ day: dayName, km: parseFloat((totalKmInDay / 1000).toFixed(2)) });
    }
    setData(last7Days);
  }, []);

  return (
    <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl">
      <div className="flex justify-between items-end mb-6"><h3 className="text-white font-bold text-lg">Desempenho Semanal</h3><span className="text-xs text-inv-orange bg-orange-900/20 px-2 py-1 rounded font-bold">Últimos 7 dias</span></div>
      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 10 }} dy={10} />
            <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }} itemStyle={{ color: '#fff', fontWeight: 'bold' }} labelStyle={{ display: 'none' }} />
            <Bar dataKey="km" radius={[4, 4, 0, 0]}>{data.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.km > 0 ? '#ff6600' : '#27272a'} />))}</Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}