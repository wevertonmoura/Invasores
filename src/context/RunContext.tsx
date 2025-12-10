import { createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import { useRunTracker } from '../hooks/useRunTracker';

// Define o formato dos dados que o contexto vai carregar
// Basicamente, é o mesmo retorno do seu hook
type RunContextType = ReturnType<typeof useRunTracker>;

const RunContext = createContext<RunContextType>({} as RunContextType);

export function RunProvider({ children }: { children: ReactNode }) {
  // O Hook é chamado AQUI, no topo da árvore, e não na página
  const runData = useRunTracker();

  return (
    <RunContext.Provider value={runData}>
      {children}
    </RunContext.Provider>
  );
}

// Hook personalizado para facilitar o uso
export function useRun() {
  return useContext(RunContext);
}