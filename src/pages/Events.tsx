import { Calendar, MapPin, Clock, ArrowRight, Trophy } from 'lucide-react';
import AnimatedPage from '../components/AnimatedPage';

export default function Events() {
  // Dados fictícios de eventos (Mock Data)
  const events = [
    {
      id: 1,
      title: "Maratona dos Invasores",
      date: "15 Dez, 2025",
      time: "06:00",
      location: "Recife Antigo, PE",
      dist: "5k, 10k, 21k",
      price: "R$ 89,90",
      image: "bg-gradient-to-r from-orange-600 to-red-600"
    },
    {
      id: 2,
      title: "Night Run Viral",
      date: "22 Dez, 2025",
      time: "19:30",
      location: "Boa Viagem, PE",
      dist: "5k, 10k",
      price: "R$ 69,90",
      image: "bg-gradient-to-r from-purple-600 to-blue-600"
    },
    {
      id: 3,
      title: "Desafio da Ladeira",
      date: "10 Jan, 2026",
      time: "05:30",
      location: "Olinda, PE",
      dist: "12k Desafio",
      price: "R$ 99,90",
      image: "bg-gradient-to-r from-green-600 to-emerald-800"
    }
  ];

  return (
    <AnimatedPage>
      <div className="space-y-6 pb-24">
        
        {/* Cabeçalho */}
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-black italic text-white flex items-center gap-2">
              PRÓXIMOS EVENTOS <Trophy className="text-inv-orange" />
            </h2>
            <p className="text-zinc-500 text-sm">Prepare-se para o desafio.</p>
          </div>
        </div>

        {/* Lista de Cards */}
        <div className="space-y-4">
          {events.map((event) => (
            <div key={event.id} className="bg-inv-card border border-zinc-800 rounded-2xl overflow-hidden shadow-lg group hover:border-inv-orange/50 transition">
              
              {/* Banner do Evento */}
              <div className={`h-24 ${event.image} relative p-4 flex flex-col justify-between`}>
                <div className="absolute top-0 right-0 bg-black/50 backdrop-blur-md px-3 py-1 rounded-bl-xl text-white font-bold text-xs">
                  {event.dist}
                </div>
                <h3 className="text-white font-black text-xl italic uppercase tracking-wider relative z-10 drop-shadow-md">
                  {event.title}
                </h3>
              </div>

              {/* Detalhes */}
              <div className="p-5">
                <div className="flex flex-col gap-3 mb-6">
                  <div className="flex items-center gap-3 text-zinc-400 text-sm">
                    <Calendar size={16} className="text-inv-orange" /> 
                    <span className="text-white font-medium">{event.date}</span>
                  </div>
                  <div className="flex items-center gap-3 text-zinc-400 text-sm">
                    <Clock size={16} className="text-inv-orange" /> 
                    <span>Largada: {event.time}</span>
                  </div>
                  <div className="flex items-center gap-3 text-zinc-400 text-sm">
                    <MapPin size={16} className="text-inv-orange" /> 
                    <span>{event.location}</span>
                  </div>
                </div>

                {/* Botão de Ação */}
                <div className="flex justify-between items-center pt-4 border-t border-zinc-800">
                  <span className="text-white font-bold text-lg">{event.price}</span>
                  <button className="bg-white text-black px-5 py-2 rounded-full font-bold text-sm flex items-center gap-2 hover:bg-zinc-200 transition active:scale-95">
                    Inscrever <ArrowRight size={16} />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        <div className="text-center p-8 text-zinc-600 text-xs">
          Novos eventos são adicionados semanalmente.
        </div>

      </div>
    </AnimatedPage>
  );
}