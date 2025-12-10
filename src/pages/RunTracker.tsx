import { MapContainer, TileLayer, Polyline, Marker, Popup } from 'react-leaflet';
import { useRun } from '../context/RunContext';
import { Play, Pause, Flag, Save, RotateCcw, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import { divIcon } from 'leaflet';
import { useNavigate } from 'react-router-dom';
import AnimatedPage from '../components/AnimatedPage';
import { storage } from '../utils/storage';
import L from 'leaflet';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({ iconUrl: markerIcon, iconRetinaUrl: markerIcon2x, shadowUrl: markerShadow });

export function RunTracker() {
  const { isRunning, isPaused, isCountDown, countDownVal, distance, time, pace, positions, startRun, togglePause, stopRun } = useRun();
  const [initialPos, setInitialPos] = useState<[number, number] | null>(null);
  const [showSummary, setShowSummary] = useState(false); 
  const navigate = useNavigate();

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      pos => setInitialPos([pos.coords.latitude, pos.coords.longitude]),
      () => {}, { timeout: 5000 }
    );
  }, []);

  const pulsingIcon = divIcon({
    className: 'gps-marker-container',
    html: '<div class="gps-pulse"></div><div class="gps-dot"></div>',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });

  const handleFinish = () => { stopRun(); setShowSummary(true); };

  const handleSave = () => {
    const today = new Date().toLocaleDateString('pt-BR');
    // AQUI O SEGREDO: path: positions
    storage.saveRun({ date: today, time, distance, pace, path: positions });
    navigate('/activities'); 
  };

  const centerPos = positions.length > 0 
    ? [positions[positions.length - 1].latitude, positions[positions.length - 1].longitude] as [number, number]
    : initialPos;

  if (!centerPos) return <div className="flex h-[80vh] items-center justify-center text-inv-orange animate-pulse">Carregando GPS...</div>;

  if (showSummary) {
    return (
      <AnimatedPage>
        <div className="flex flex-col h-[calc(100vh-100px)] justify-between pb-8">
          <div className="space-y-6 pt-8 text-center">
            <h2 className="text-3xl font-black italic text-white">TREINO CONCLUÍDO! 🔥</h2>
            <div className="bg-inv-card border border-zinc-800 rounded-2xl p-8 mx-4 shadow-2xl grid grid-cols-3 gap-4 text-center">
                <div><p className="text-[10px] text-zinc-500 uppercase font-bold">Distância</p><p className="text-2xl font-black text-white">{(distance / 1000).toFixed(2)}</p></div>
                <div><p className="text-[10px] text-zinc-500 uppercase font-bold">Ritmo</p><p className="text-2xl font-mono text-white">{pace}</p></div>
                <div><p className="text-[10px] text-zinc-500 uppercase font-bold">Tempo</p><p className="text-2xl font-mono text-white">{time}</p></div>
            </div>
          </div>
          <button onClick={handleSave} className="mx-4 bg-inv-orange text-white py-4 rounded-xl font-black text-lg shadow-lg flex items-center justify-center gap-2">
            <Save size={24} /> SALVAR
          </button>
        </div>
      </AnimatedPage>
    );
  }

  return (
    <AnimatedPage>
      <div className="relative h-[calc(100vh-100px)] w-full rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl">
        {isCountDown && (
          <div className="absolute inset-0 z-[2000] bg-inv-black/90 backdrop-blur-sm flex items-center justify-center">
            <h1 className="text-[150px] font-black italic text-inv-orange animate-ping-slow">{countDownVal}</h1>
          </div>
        )}
        <MapContainer center={centerPos} zoom={18} style={{ height: '100%', width: '100%' }} zoomControl={false}>
          <TileLayer attribution='&copy; OpenStreetMap' url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
          <Polyline positions={positions.map(p => [p.latitude, p.longitude])} color="#ff6600" weight={6} />
          <Marker position={centerPos} icon={pulsingIcon}><Popup>Você</Popup></Marker>
        </MapContainer>
        <div className={`absolute bottom-0 left-0 right-0 z-[1000] bg-gradient-to-t from-black via-black/95 to-transparent pt-12 pb-8 px-6 transition-all duration-300 ${isPaused ? 'backdrop-blur-sm bg-black/80 h-full flex flex-col justify-end' : ''}`}>
          <div className="grid grid-cols-3 gap-2 items-end mb-8 px-1">
            <div className="text-left"><p className="text-zinc-400 text-[10px] uppercase font-bold">Distância</p><h2 className="text-4xl font-black italic text-white">{(distance / 1000).toFixed(2)}</h2><span className="text-zinc-500 text-xs font-bold">km</span></div>
            <div className="text-center"><p className="text-zinc-400 text-[10px] uppercase font-bold flex justify-center gap-1"><Zap size={10} className="text-inv-orange"/> Ritmo</p><h2 className="text-3xl font-mono text-white">{pace}</h2><span className="text-zinc-500 text-xs font-bold">min/km</span></div>
            <div className="text-right"><p className="text-zinc-400 text-[10px] uppercase font-bold">Tempo</p><h2 className="text-3xl font-mono text-white tracking-tight">{time}</h2></div>
          </div>
          <div className="flex justify-center items-center gap-6">
            {!isRunning && (
              <button onClick={startRun} className="group relative flex items-center justify-center bg-inv-orange hover:bg-orange-500 text-white w-20 h-20 rounded-full shadow-lg active:scale-95"><Play size={36} className="ml-1" /></button>
            )}
            {isRunning && !isPaused && (
              <button onClick={togglePause} className="group relative flex items-center justify-center bg-inv-black border-2 border-zinc-700 hover:border-inv-orange text-white w-20 h-20 rounded-full shadow-lg active:scale-95"><Pause size={36} /></button>
            )}
            {isRunning && isPaused && (
              <>
                <button onClick={handleFinish} className="flex flex-col items-center justify-center bg-zinc-800 text-zinc-400 w-16 h-16 rounded-full border border-zinc-700"><Flag size={24} /> <span className="text-[9px] mt-1 font-bold">FIM</span></button>
                <button onClick={togglePause} className="flex flex-col items-center justify-center bg-inv-orange text-white w-20 h-20 rounded-full shadow-lg"><RotateCcw size={32} /> <span className="text-[9px] mt-1 font-bold">RETOMAR</span></button>
              </>
            )}
          </div>
        </div>
      </div>
    </AnimatedPage>
  );
}