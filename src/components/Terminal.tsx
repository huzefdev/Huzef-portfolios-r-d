import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

export function Terminal() {
  const [logs, setLogs] = useState<string[]>([]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null!);

  const addLog = (msg: string) => {
    setLogs((prev) => [...prev, `[SYSTEM] ${msg}`]);
  };

  useEffect(() => {
    const initialLogs = [
      "Initializing secure connection...",
      "huzef.dev@gmail.com linked...",
      "Fetching github metrics... done",
      "Awaiting input: try 'help' or 'clear'",
    ];
    
    let i = 0;
    const interval = setInterval(() => {
      if (i < initialLogs.length) {
        addLog(initialLogs[i]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.toLowerCase().trim();
    addLog(`> ${input}`);
    
    if (cmd === 'help') {
      addLog("Available commands: help, clear, status, contact, about");
    } else if (cmd === 'clear') {
      setLogs([]);
    } else if (cmd === 'status') {
      addLog("All systems operational. Warp drive at 88%.");
    } else if (cmd === 'contact') {
      addLog("Email: huzef.dev@gmail.com | IG: @tonwild_huzef");
    } else if (cmd === 'about') {
      addLog("HUZEF: Lead R&D Engineer. Specializing in Deep Space Systems & Quantum Mobility.");
    } else {
      addLog(`Command not found: ${cmd}`);
    }
    
    setInput('');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="w-full max-w-4xl mx-auto bg-black/80 border border-teal-900/50 rounded-lg overflow-hidden font-mono text-sm"
    >
      <div className="bg-teal-900/20 px-4 py-2 border-b border-teal-900/50 flex items-center justify-between">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/30" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/30" />
          <div className="w-3 h-3 rounded-full bg-green-500/30" />
        </div>
        <span className="text-teal-500 text-[10px] tracking-widest">RESEARCH_TERMINAL_V4.2</span>
      </div>
      
      <div 
        ref={scrollRef}
        className="h-64 p-6 overflow-y-auto custom-scrollbar"
      >
        {logs.map((log, i) => (
          <div key={i} className="mb-2 text-teal-500/70">
            <span className="text-teal-900 mr-3">[{new Date().toLocaleTimeString()}]</span>
            {log}
          </div>
        ))}
        <form onSubmit={handleCommand} className="flex mt-4">
          <span className="text-teal-500 mr-3">➜</span>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-teal-900"
            placeholder="AWAITING_INPUT..."
            autoFocus
          />
        </form>
      </div>
    </motion.div>
  );
}
