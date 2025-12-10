import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { storage } from '../utils/storage';
import { Save, ArrowLeft, Trash2, User, Weight } from 'lucide-react';
import AnimatedPage from '../components/AnimatedPage';

export default function Settings() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [weight, setWeight] = useState("");

  // Carrega os dados atuais ao abrir a tela
  useEffect(() => {
    try {
      const user = storage.getUser();
      if (user) {
        setName(user.name);
        setWeight(user.weight.toString());
      }
    } catch (error) {
      console.error("Erro ao carregar perfil", error);
    }
  }, []);

  const handleSave = () => {
    if (!name || !weight) return alert("Por favor, preencha todos os campos!");
    
    storage.saveUser({ 
      name, 
      weight: parseFloat(weight) 
    });
    
    navigate('/profile'); // Volta para o perfil atualizado
  };

  const handleReset = () => {
    if (confirm("TEM CERTEZA? Isso apagará todas as suas corridas e dados para sempre.")) {
      storage.clearAll();
    }
  };

  return (
    <AnimatedPage>
      <div className="space-y-8 pb-24">
        
        {/* Cabeçalho */}
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="bg-zinc-800 p-3 rounded-full text-white hover:bg-zinc-700 transition">
            <ArrowLeft size={24} />
          </button>
          <h2 className="text-2xl font-black italic text-white">CONFIGURAÇÕES</h2>
        </div>

        {/* Formulário */}
        <div className="space-y-6">
          
          {/* Campo Nome */}
          <div className="space-y-2">
            <label className="text-zinc-400 text-sm font-bold uppercase ml-1">Seu Nome</label>
            <div className="relative">
              <div className="absolute left-4 top-3.5 text-zinc-500"><User size={20} /></div>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 text-white p-3 pl-12 rounded-xl focus:border-inv-orange focus:outline-none transition font-bold"
                placeholder="Ex: Carlos Silva"
              />
            </div>
          </div>

          {/* Campo Peso */}
          <div className="space-y-2">
            <label className="text-zinc-400 text-sm font-bold uppercase ml-1">Seu Peso (kg)</label>
            <div className="relative">
              <div className="absolute left-4 top-3.5 text-zinc-500"><Weight size={20} /></div>
              <input 
                type="number" 
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 text-white p-3 pl-12 rounded-xl focus:border-inv-orange focus:outline-none transition font-bold"
                placeholder="Ex: 75"
              />
            </div>
            <p className="text-xs text-zinc-600 px-2">Usado para calcular calorias.</p>
          </div>

        </div>

        {/* Botão Salvar */}
        <button 
          onClick={handleSave}
          className="w-full bg-inv-orange text-white py-4 rounded-xl font-black text-lg shadow-lg flex items-center justify-center gap-2 hover:bg-orange-600 transition"
        >
          <Save size={24} /> SALVAR PERFIL
        </button>

        {/* Zona de Perigo (Resetar App) */}
        <div className="pt-8 border-t border-zinc-800 mt-8">
          <h3 className="text-red-500 font-bold mb-2 flex items-center gap-2">
            <Trash2 size={16} /> Zona de Perigo
          </h3>
          <button 
            onClick={handleReset}
            className="w-full bg-red-900/10 text-red-500 border border-red-900/30 py-3 rounded-xl font-bold text-sm hover:bg-red-900/20 transition"
          >
            APAGAR TUDO (RESETAR APP)
          </button>
        </div>

      </div>
    </AnimatedPage>
  );
}