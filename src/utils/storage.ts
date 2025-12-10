// Define o formato de uma corrida
export interface RunData {
  id: string;
  date: string;
  time: string;
  distance: number;
  pace: string;
  path?: { latitude: number; longitude: number }[];
}

// Define o formato do perfil do usuário (NOVO)
export interface UserProfile {
  name: string;
  weight: number;
}

// Chaves para salvar no celular
const RUNS_KEY = '@invasores:runs';
const USER_KEY = '@invasores:user';

export const storage = {
  // --- FUNÇÕES DE CORRIDA ---
  
  saveRun: (run: Omit<RunData, 'id'>) => {
    try {
      const savedRuns = storage.getRuns();
      const newRun: RunData = { ...run, id: Date.now().toString() };
      // Salva a nova corrida junto com as antigas
      localStorage.setItem(RUNS_KEY, JSON.stringify([newRun, ...savedRuns]));
    } catch (error) {
      console.error("Erro ao salvar corrida", error);
    }
  },

  getRuns: (): RunData[] => {
    try {
      const stored = localStorage.getItem(RUNS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  },

  getRunById: (id: string): RunData | undefined => {
    const runs = storage.getRuns();
    return runs.find(r => r.id === id);
  },

  deleteRun: (id: string) => {
    const runs = storage.getRuns().filter(r => r.id !== id);
    localStorage.setItem(RUNS_KEY, JSON.stringify(runs));
  },

  getTotalStats: () => {
    const runs = storage.getRuns();
    const totalKm = runs.reduce((acc, curr) => acc + curr.distance, 0);
    return { 
      totalKm: (totalKm / 1000).toFixed(1).replace('.', ','), 
      totalRuns: runs.length 
    };
  },

  // --- FUNÇÕES DE USUÁRIO (QUE ESTAVAM FALTANDO) ---

  getUser: (): UserProfile => {
    try {
      const stored = localStorage.getItem(USER_KEY);
      // Se já tem salvo, retorna. Se não, retorna o padrão.
      return stored ? JSON.parse(stored) : { name: "Atleta Invasor", weight: 70 };
    } catch {
      return { name: "Atleta Invasor", weight: 70 };
    }
  },

  saveUser: (user: UserProfile) => {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  clearAll: () => {
    // Apaga tudo (Reset de Fábrica)
    localStorage.removeItem(RUNS_KEY);
    localStorage.removeItem(USER_KEY);
    window.location.reload(); // Recarrega a página para limpar a tela
  }
};