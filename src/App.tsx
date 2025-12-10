import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import { RunTracker } from './pages/RunTracker';
import Profile from './pages/Profile';
import MyRuns from './pages/MyRuns';
import RunDetails from './pages/RunDetails';
// Make sure the file exists at the specified path
import Settings from './pages/Settings';
// If the file is missing, create 'src/pages/Settings.tsx' with a basic component:
// IMPORTANTE: Importe as novas páginas aqui
import Events from './pages/Events';
import Community from './pages/Community';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Rotas com Menu Inferior */}
        <Route path="/" element={<Dashboard />} />
        <Route path="/run" element={<RunTracker />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/activities" element={<MyRuns />} />
        
        {/* AQUI ESTÃO AS ROTAS QUE FALTAVAM */}
        <Route path="/events" element={<Events />} />
        <Route path="/community" element={<Community />} />
      </Route>

      {/* Rotas de Tela Cheia (Sem Menu) */}
      <Route path="/activity/:id" element={<RunDetails />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
}

export default App;