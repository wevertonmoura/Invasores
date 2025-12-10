import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, Play, Trophy, Users, User, Zap, Calendar } from 'lucide-react';

export default function Layout() {
  
  // --- MENU MOBILE (Celular) ---
  const mobileItems = [
    // CORRIGIDO: Nome curto "INÍCIO" para não quebrar o layout
    { name: 'INÍCIO', icon: LayoutDashboard, path: '/' }, 
    { name: 'EVENTOS', icon: Calendar, path: '/events' },
    { name: 'CORRER', icon: Play, path: '/run', highlight: true }, // Botão Central
    { name: 'SOCIAL', icon: Users, path: '/community' }, // Troquei "Social" por SOCIAL para padronizar
    { name: 'PERFIL', icon: User, path: '/profile' }, // Troquei "Perfil" por PERFIL
  ];

  // --- MENU DESKTOP (PC) ---
  const desktopItems = [
    { name: 'Painel', icon: LayoutDashboard, path: '/' },
    { name: 'Eventos', icon: Calendar, path: '/events' },
    { name: 'CORRER', icon: Play, path: '/run', highlight: true },
    { name: 'Ranking', icon: Trophy, path: '/ranking' },
    { name: 'Comunidade', icon: Users, path: '/community' },
    { name: 'Perfil', icon: User, path: '/profile' },
  ];

  return (
    <div className="flex min-h-screen bg-inv-black text-inv-white font-sans selection:bg-inv-orange selection:text-white">
      
      {/* SIDEBAR (Apenas PC) */}
      <aside className="hidden md:flex flex-col w-64 border-r border-zinc-800 bg-inv-dark fixed h-full z-30">
        <div className="p-8 flex items-center gap-2">
          <Zap className="w-8 h-8 text-inv-orange fill-inv-orange" />
          <span className="text-2xl font-black italic tracking-tighter">INVASORES</span>
        </div>
        <nav className="flex-1 px-4 space-y-2 mt-4">
          {desktopItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-bold ${
                  isActive 
                    ? 'bg-inv-orange/10 text-inv-orange' 
                    : 'text-zinc-500 hover:text-white hover:bg-zinc-800'
                } ${item.highlight ? 'bg-inv-orange text-white hover:bg-orange-600 mt-6 justify-center shadow-lg shadow-orange-900/20' : ''}`
              }
            >
              <item.icon size={22} className={item.highlight ? 'fill-white' : ''} />
              {!item.highlight && <span>{item.name}</span>}
              {item.highlight && <span className="uppercase tracking-wider">{item.name}</span>}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* ÁREA DO CONTEÚDO */}
      <main className="flex-1 md:ml-64 pb-28 md:pb-0 overflow-x-hidden">
        <div className="p-4 md:p-8 max-w-5xl mx-auto">
          <Outlet />
        </div>
      </main>

      {/* --- MENU MOBILE FLUTUANTE (PREMIUM) --- */}
      <nav className="md:hidden fixed bottom-6 left-4 right-4 bg-zinc-900/90 backdrop-blur-xl border border-white/10 rounded-2xl flex justify-between items-center px-2 py-2 z-[9999] shadow-2xl shadow-black/50 safe-area-bottom">
        {mobileItems.map((item) => {
          
          // ESTILO DO BOTÃO CENTRAL (CORRER)
          if (item.highlight) {
            return (
              <NavLink key={item.path} to={item.path} className="group relative -top-8">
                <div className="absolute inset-0 bg-inv-orange rounded-full blur-md opacity-40 group-hover:opacity-60 transition duration-500"></div>
                <div className="relative bg-gradient-to-tr from-inv-orange to-red-600 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-xl border-[4px] border-inv-black transition transform active:scale-95">
                  <Play size={28} fill="currentColor" className="ml-1" />
                </div>
              </NavLink>
            );
          }

          // ÍCONES NORMAIS
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center w-14 h-14 rounded-xl transition-all duration-300 ${
                  isActive ? 'text-inv-orange' : 'text-zinc-500 hover:text-zinc-300'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                  <span className="text-[9px] font-bold mt-1 tracking-wide">{item.name}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

    </div>
  );
}