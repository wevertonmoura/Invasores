import { Trophy } from 'lucide-react';

export default function Ranking() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Trophy className="text-inv-orange" size={32} />
        <h2 className="text-3xl font-black italic text-white">RANKING SEMANAL</h2>
      </div>
      
      <div className="bg-gradient-to-r from-zinc-900 to-inv-card border border-zinc-800 rounded-xl p-8 text-center">
        <p className="text-inv-gray mb-4">O ranking é atualizado todo domingo às 23:59.</p>
        <div className="inline-block px-4 py-2 bg-inv-orange/20 text-inv-orange rounded-full font-bold text-sm">
          EM BREVE
        </div>
      </div>
    </div>
  );
}