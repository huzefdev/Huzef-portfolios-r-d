import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function BootSequence({ onComplete }: { onComplete: () => void }) {
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  const bootLogs = [
    "CORE_OS_V4.2.0_INITIALIZING...",
    "CHECKING_HARDWARE_INTEGRITY... OK",
    "ESTABLISHING_NEURAL_LINK... CONNECTED",
    "LOADING_COSMOS_RESEARCH_DATA... 42%",
    "DECRYPTING_MISSION_FILES... DONE",
    "CALIBRATING_GRAVITATIONAL_LENS... OK",
    "SYNCHRONIZING_TERMINAL_INTERFACE... READY",
    "ACCESS_GRANTED: HUZEF_ADMIN",
  ];

  useEffect(() => {
    let logIndex = 0;
    const logInterval = setInterval(() => {
      if (logIndex < bootLogs.length) {
        setLogs(prev => [...prev, bootLogs[logIndex]]);
        logIndex++;
      } else {
        clearInterval(logInterval);
        setTimeout(() => setIsDone(true), 1000);
      }
    }, 400);

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + Math.random() * 5;
      });
    }, 100);

    return () => {
      clearInterval(logInterval);
      clearInterval(progressInterval);
    };
  }, []);

  useEffect(() => {
    if (isDone) {
      setTimeout(onComplete, 1000);
    }
  }, [isDone, onComplete]);

  return (
    <motion.div 
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center p-8 font-mono"
    >
      <div className="w-full max-w-2xl">
        <div className="flex items-center justify-between mb-8 text-industrial-teal">
          <span className="text-xs tracking-widest">SYSTEM_BOOT_SEQUENCE</span>
          <span className="text-xs">{Math.floor(progress)}%</span>
        </div>
        
        <div className="h-1 w-full bg-industrial-teal/10 mb-12 overflow-hidden">
          <motion.div 
            className="h-full bg-industrial-teal"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>

        <div className="space-y-2 h-48 overflow-hidden">
          {logs.map((log, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-xs text-industrial-teal/60"
            >
              <span className="mr-4 text-industrial-teal/30">[{new Date().toLocaleTimeString()}]</span>
              {log}
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="mt-12 text-industrial-teal text-center text-[10px] tracking-[0.5em]"
        >
          AWAITING_SYSTEM_READY
        </motion.div>
      </div>
    </motion.div>
  );
}
