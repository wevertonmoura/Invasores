import { useState, useEffect, useRef } from 'react';
import { getDistance } from 'geolib';

// --- MODO DE SIMULAÇÃO (TRUE = Testar no PC | FALSE = Correr na Rua) ---
const SIMULATION_MODE = true; 

interface Position {
  latitude: number;
  longitude: number;
  timestamp: number;
}

export function useRunTracker() {
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isCountDown, setIsCountDown] = useState(false);
  const [countDownVal, setCountDownVal] = useState(3);

  const [positions, setPositions] = useState<Position[]>([]);
  const [distance, setDistance] = useState(0); 
  const [time, setTime] = useState(0); 
  const [paceStr, setPaceStr] = useState("0:00");

  const timerId = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const pausedTimeRef = useRef<number>(0);
  const pauseStartRef = useRef<number>(0);
  const spokeKm = useRef(0);
  const wakeLockRef = useRef<any>(null);

  // Voz
  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'pt-BR';
      utterance.rate = 1.1;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Wake Lock
  const toggleScreenLock = async (enable: boolean) => {
    if ('wakeLock' in navigator) {
      try {
        if (enable && !wakeLockRef.current) {
          wakeLockRef.current = await navigator.wakeLock.request('screen');
        } else if (!enable && wakeLockRef.current) {
          await wakeLockRef.current.release();
          wakeLockRef.current = null;
        }
      } catch (err) {}
    }
  };

  // Start Sequence
  const startRun = () => {
    setIsCountDown(true);
    setCountDownVal(3);
    speak("3");

    let count = 3;
    const interval = setInterval(() => {
      count--;
      if (count > 0) {
        setCountDownVal(count);
        speak(count.toString());
      } else {
        clearInterval(interval);
        setIsCountDown(false);
        speak("Vai!");
        actuallyStart();
      }
    }, 1000);
  };

  const actuallyStart = () => {
    setIsRunning(true);
    setIsPaused(false);
    setPositions([]);
    setDistance(0);
    setTime(0);
    setPaceStr("0:00");
    spokeKm.current = 0;
    
    startTimeRef.current = Date.now();
    pausedTimeRef.current = 0;
    
    toggleScreenLock(true);
    startGPS();
  };

  // Simulation Logic
  useEffect(() => {
    let simInterval: number;
    if (isRunning && !isPaused && SIMULATION_MODE) {
      simInterval = window.setInterval(() => {
        setDistance(d => {
           const newDist = d + 5; 
           checkVoiceFeedback(newDist);
           return newDist;
        });
        setPositions(prev => {
          const lastPos = prev.length > 0 ? prev[prev.length - 1] : { latitude: -8.0631, longitude: -34.8711 };
          return [...prev, {
            latitude: lastPos.latitude + 0.00005,
            longitude: lastPos.longitude + 0.00005,
            timestamp: Date.now()
          }];
        });
      }, 1000);
    }
    return () => clearInterval(simInterval);
  }, [isRunning, isPaused]);

  // Real GPS Logic
  const startGPS = () => {
    if ('geolocation' in navigator && !SIMULATION_MODE) {
      navigator.geolocation.watchPosition(
        (position) => {
          if (isPaused) return; 
          const newPos = { latitude: position.coords.latitude, longitude: position.coords.longitude, timestamp: position.timestamp };
          setPositions(prev => {
            const lastPos = prev[prev.length - 1];
            if (lastPos) {
              const distInc = getDistance(lastPos, newPos);
              if (distInc > 2) {
                 setDistance(d => {
                   const newTotal = d + distInc;
                   checkVoiceFeedback(newTotal);
                   return newTotal;
                 });
              }
            }
            return [...prev, newPos];
          });
        },
        () => {}, { enableHighAccuracy: true }
      );
    } else if (SIMULATION_MODE) {
        navigator.geolocation.getCurrentPosition(pos => {
             setPositions([{ latitude: pos.coords.latitude, longitude: pos.coords.longitude, timestamp: Date.now() }]);
        });
    }
  };

  const checkVoiceFeedback = (currentDist: number) => {
    const now = Date.now();
    const elapsedSec = (now - startTimeRef.current - pausedTimeRef.current) / 1000;
    
    if (currentDist > 0) {
      const paceSeconds = elapsedSec / (currentDist / 1000);
      const paceMin = Math.floor(paceSeconds / 60);
      const paceSec = Math.floor(paceSeconds % 60);
      setPaceStr(`${paceMin}:${paceSec.toString().padStart(2, '0')}`);

      const kmAtual = Math.floor(currentDist / 1000);
      if (kmAtual > spokeKm.current) {
        spokeKm.current = kmAtual;
        const horas = Math.floor(elapsedSec / 3600);
        const minutos = Math.floor((elapsedSec % 3600) / 60);
        let tempoFalado = "";
        if (horas > 0) tempoFalado += `${horas} horas e `;
        if (minutos > 0) tempoFalado += `${minutos} minutos`;
        speak(`Quilômetro ${kmAtual}. Tempo: ${tempoFalado}. Ritmo: ${paceMin} e ${paceSec} por quilômetro.`);
      }
    }
  };

  useEffect(() => {
    if (isRunning && !isPaused) {
      timerId.current = window.setInterval(() => {
        const now = Date.now();
        const elapsed = Math.floor((now - startTimeRef.current - pausedTimeRef.current) / 1000);
        setTime(elapsed);
      }, 1000);
    } else {
      if (timerId.current) clearInterval(timerId.current);
    }
    return () => { if (timerId.current) clearInterval(timerId.current); };
  }, [isRunning, isPaused]);

  const togglePause = () => {
    if (isPaused) {
      setIsPaused(false);
      speak("Retomando.");
      const now = Date.now();
      pausedTimeRef.current += (now - pauseStartRef.current);
      toggleScreenLock(true);
    } else {
      setIsPaused(true);
      speak("Pausado.");
      pauseStartRef.current = Date.now();
      toggleScreenLock(false);
    }
  };

  const stopRun = () => {
    setIsRunning(false);
    setIsPaused(false);
    toggleScreenLock(false);
    speak("Treino finalizado.");
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h > 0 ? h + ':' : ''}${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return { isRunning, isPaused, isCountDown, countDownVal, distance, time: formatTime(time), pace: paceStr, positions, startRun, togglePause, stopRun };
}