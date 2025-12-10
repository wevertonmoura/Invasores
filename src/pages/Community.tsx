import { User, Heart, MessageCircle, Share2, MapPin } from 'lucide-react';
import AnimatedPage from '../components/AnimatedPage';

export default function Community() {
  // Feed Fictício (Para dar vida ao app)
  const posts = [
    {
      id: 1,
      user: "Carlos Silva",
      time: "2 horas atrás",
      desc: "Treino pago! 🔥 Hoje foi dia de bater recorde nos 5km. A evolução é constante!",
      stats: { km: "5.02", pace: "4:50", time: "24:15" },
      likes: 24,
      comments: 5,
      location: null // Não tem localização específica
    },
    {
      id: 2,
      user: "Mariana Costa",
      time: "5 horas atrás",
      desc: "Corrida leve pela orla de Boa Viagem. O nascer do sol estava incrível hoje! ☀️🌊",
      stats: { km: "8.15", pace: "5:30", time: "45:10" },
      likes: 56,
      comments: 12,
      location: "Orla de Boa Viagem" // Adicionado para demonstração
    },
    {
      id: 3,
      user: "Grupo Invasores",
      time: "Ontem",
      desc: "Galera reunida para o longão de domingo! Quem vai no próximo? 🚀",
      stats: null, // Post sem treino, só texto/foto
      likes: 102,
      comments: 34,
      location: null
    }
  ];

  return (
    <AnimatedPage>
      <div className="space-y-6 pb-24">
        
        {/* Stories (Círculos no topo) */}
        <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
          {/* Meu Story (Adicionar) */}
          <div className="flex flex-col items-center gap-1 min-w-[64px]">
            <div className="w-16 h-16 rounded-full border-2 border-zinc-800 bg-zinc-900 flex items-center justify-center relative cursor-pointer">
              <span className="text-2xl text-inv-orange">+</span>
            </div>
            <span className="text-[10px] text-zinc-500">Seu Story</span>
          </div>
          
          {/* Stories dos Amigos */}
          {[1,2,3,4,5].map((i) => (
            <div key={i} className="flex flex-col items-center gap-1 min-w-[64px]">
              <div className="w-16 h-16 rounded-full border-2 border-inv-orange p-0.5 cursor-pointer">
                <div className="w-full h-full bg-zinc-800 rounded-full flex items-center justify-center text-zinc-600">
                  <User size={24} />
                </div>
              </div>
              <span className="text-[10px] text-zinc-400">Atleta {i}</span>
            </div>
          ))}
        </div>

        {/* Título */}
        <h2 className="text-2xl font-black italic text-white px-2">FEED GLOBAL 🌎</h2>

        {/* Feed de Posts */}
        <div className="space-y-6">
          {posts.map((post) => (
            <div key={post.id} className="bg-inv-card border border-zinc-800 rounded-2xl p-5 shadow-lg">
              
              {/* Cabeçalho do Post */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-zinc-700 rounded-full flex items-center justify-center">
                  <User size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-white font-bold text-sm">{post.user}</p>
                  <p className="text-zinc-500 text-xs">{post.time}</p>
                </div>
              </div>

              {/* Conteúdo */}
              <p className="text-zinc-300 text-sm mb-4 leading-relaxed">{post.desc}</p>

              {/* **CORREÇÃO AQUI**: Usando o MapPin se houver localização */}
              {post.location && (
                  <div className="flex items-center gap-1 text-inv-orange mb-4">
                      <MapPin size={14} />
                      <span className="text-xs font-semibold">{post.location}</span>
                  </div>
              )}
              {/* FIM DA CORREÇÃO */}


              {/* Card de Stats do Treino (Se tiver) */}
              {post.stats && (
                <div className="bg-zinc-900/80 rounded-xl p-4 mb-4 border border-zinc-800 flex justify-between items-center">
                  <div className="text-center">
                    <p className="text-[10px] text-zinc-500 uppercase font-bold">Distância</p>
                    <p className="text-white font-black text-lg">{post.stats.km} km</p>
                  </div>
                  <div className="text-center border-l border-zinc-700 pl-4">
                    <p className="text-[10px] text-zinc-500 uppercase font-bold">Ritmo</p>
                    <p className="text-white font-mono">{post.stats.pace}</p>
                  </div>
                  <div className="text-center border-l border-zinc-700 pl-4">
                    <p className="text-[10px] text-zinc-500 uppercase font-bold">Tempo</p>
                    <p className="text-white font-mono">{post.stats.time}</p>
                  </div>
                </div>
              )}

              {/* Botões de Ação */}
              <div className="flex items-center gap-6 pt-2 border-t border-zinc-800/50">
                <button className="flex items-center gap-2 text-zinc-400 hover:text-red-500 transition text-sm">
                  <Heart size={18} /> {post.likes}
                </button>
                <button className="flex items-center gap-2 text-zinc-400 hover:text-white transition text-sm">
                  <MessageCircle size={18} /> {post.comments}
                </button>
                <button className="flex items-center gap-2 text-zinc-400 hover:text-white transition text-sm ml-auto">
                  <Share2 size={18} />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </AnimatedPage>
  );
}