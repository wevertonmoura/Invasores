import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { storage } from '../utils/storage';
import type { RunData } from '../utils/storage';
import { MapContainer, TileLayer, Polyline, Marker, Popup } from 'react-leaflet';
import { ArrowLeft, Calendar, Timer, Zap } from 'lucide-react';
import AnimatedPage from '../components/AnimatedPage';
import { divIcon } from 'leaflet';

export default function RunDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [run, setRun] = useState<RunData | null>(null);

  useEffect(() => {
    if (id) {
      const foundRun = storage.getRunById(id);
      if (foundRun) setRun(foundRun);
    }
  }, [id]);

  if (!run) return <div className="p-8 text-center text-zinc-500">Carregando...</div>;

  const initialCenter = run.path && run.path.length > 0 
    ? [run.path[0].latitude, run.path[0].longitude] as [number, number]
    : [-8.0476, -34.8770] as [number, number];

  const markerIcon = divIcon({ className: 'gps-marker-container', html: '<div class="gps-dot" style="background:#ff6600;box-shadow:0 0 10px black;"></div>', iconSize: [20, 20], iconAnchor: [10, 10] });

  return (
    <AnimatedPage>
      <div className="h-screen flex flex-col bg-inv-black">
        <div className="h-[50vh] w-full relative">
          <button onClick={() => navigate(-1)} className="absolute top-4 left-4 z-[1000] bg-black/50 text-white p-3 rounded-full backdrop-blur-md"><ArrowLeft /></button>
          <MapContainer center={initialCenter} zoom={15} zoomControl={false} style={{ height: '100%', width: '100%' }}>
            <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
            {run.path && (<><Polyline positions={run.path.map(p => [p.latitude, p.longitude])} color="#ff6600" weight={5} /><Marker position={initialCenter} icon={markerIcon}><Popup>Início</Popup></Marker></>)}
          </MapContainer>
        </div>
        <div className="flex-1 bg-inv-black -mt-6 rounded-t-3xl relative z-10 p-8 border-t border-zinc-800">
          <div className="flex justify-between items-center mb-8">
            <div><h1 className="text-2xl font-black italic text-white uppercase">Corrida</h1><p className="text-zinc-500 text-sm flex items-center gap-2"><Calendar size={14}/> {run.date}</p></div>
            <div className="text-right"><p className="text-4xl font-black text-white italic">{(run.distance / 1000).toFixed(2)}</p><p className="text-xs font-bold text-inv-orange uppercase tracking-widest">Quilômetros</p></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800"><p className="text-zinc-500 text-xs font-bold uppercase mb-1 flex items-center gap-2"><Timer size={14}/> Tempo</p><p className="text-2xl font-mono text-white">{run.time}</p></div>
            <div className="bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800"><p className="text-zinc-500 text-xs font-bold uppercase mb-1 flex items-center gap-2"><Zap size={14}/> Ritmo</p><p className="text-2xl font-mono text-white">{run.pace}</p></div>
          </div>
        </div>
      </div>
    </AnimatedPage>
  );
}