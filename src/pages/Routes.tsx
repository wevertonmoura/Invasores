import { Route as RouteIcon } from 'lucide-react';

export default function RoutesPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-black italic text-white">ROTAS POPULARES</h2>
      
      <div className="grid gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-inv-card border border-zinc-800 p-4 rounded-xl flex items-center gap-4 opacity-50">
            <div className="bg-zinc-800 p-3 rounded-lg">
              <RouteIcon className="text-inv-orange" />
            </div>
            <div>
              <h4 className="font-bold text-white">Rota Exemplo #{i}</h4>
              <p className="text-sm text-inv-gray">Em breve disponível</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}