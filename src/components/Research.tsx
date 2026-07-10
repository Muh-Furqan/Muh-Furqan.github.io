import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Play, Square, RefreshCw, Eye, EyeOff, BarChart2, Activity, ShieldAlert, Cpu } from 'lucide-react';
import { researchProjects } from '../data';

export default function Research() {
  const [activeTab, setActiveTab] = useState<'overview' | 'simulation'>('overview');
  
  // Simulation States
  const [isSimulating, setIsSimulating] = useState(false);
  const [cognitiveLoad, setCognitiveLoad] = useState<'low' | 'medium' | 'high'>('medium');
  const [fatigueState, setFatigueState] = useState<'rested' | 'sluggish' | 'exhausted'>('sluggish');
  const [userBlinks, setUserBlinks] = useState(0);
  const [blinkTimer, setBlinkTimer] = useState(0); // seconds since last blink
  const [systemAlert, setSystemAlert] = useState<string | null>(null);
  const [interventionTriggered, setInterventionTriggered] = useState<boolean>(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [modelDecision, setModelDecision] = useState<string>("Monitoring normal blinking metrics...");

  const simInterval = useRef<NodeJS.Timeout | null>(null);

  // Add a log helper
  const addLog = (msg: string) => {
    setLogs(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev.slice(0, 9)]);
  };

  // Start / Stop Simulation
  const handleToggleSimulation = () => {
    if (isSimulating) {
      // Stop
      setIsSimulating(false);
      setSystemAlert(null);
      setInterventionTriggered(false);
      if (simInterval.current) clearInterval(simInterval.current);
      addLog("EyeWise monitoring simulation stopped.");
    } else {
      // Start
      setIsSimulating(true);
      setBlinkTimer(0);
      setUserBlinks(0);
      setSystemAlert(null);
      setInterventionTriggered(false);
      setLogs([]);
      addLog("EyeWise 2.0 initialization complete.");
      addLog("Contextual ML models loaded (Cognitive load detector + Blink amplitude tracking).");
      addLog(`Setting: Load = ${cognitiveLoad.toUpperCase()}, Fatigue = ${fatigueState.toUpperCase()}`);
    }
  };

  // Simulation Logic Tick
  useEffect(() => {
    if (isSimulating) {
      simInterval.current = setInterval(() => {
        setBlinkTimer(prev => {
          const nextVal = prev + 1;
          
          // Determine threshold for blinking based on load and fatigue
          // High load & Sluggish/Exhausted -> High chance of staring, slow blinking
          let warningThreshold = 6; // seconds without blinking
          if (cognitiveLoad === 'high') warningThreshold = 5;
          if (fatigueState === 'exhausted') warningThreshold = 4;

          // ML Decision updates
          if (nextVal >= warningThreshold) {
            if (cognitiveLoad === 'high') {
              setModelDecision("ML: High Cognitive Load detected. Delaying primary alert to prevent workflow disruption.");
              if (nextVal >= warningThreshold + 3) {
                // Trigger context-aware subtle contrast nudge
                setInterventionTriggered(true);
                setSystemAlert("EyeWise 2.0: Subtle Contrast Pulse Triggered.");
                addLog("EyeWise 2.0: Dynamic contrast nudge delivered (unobtrusive feedback).");
              }
            } else {
              setModelDecision("ML: Stare alert threshold crossed. Launching instant blink intervention.");
              setInterventionTriggered(true);
              setSystemAlert("EyeWise 1.1: Blink Feedback Contrast Adjusted.");
              addLog("EyeWise 1.1: Contrast adjustments applied.");
            }
          } else {
            setModelDecision("ML: Analyzing blink intervals. Safe threshold maintained.");
            setInterventionTriggered(false);
            setSystemAlert(null);
          }

          return nextVal;
        });
      }, 1000);
    } else {
      if (simInterval.current) clearInterval(simInterval.current);
    }

    return () => {
      if (simInterval.current) clearInterval(simInterval.current);
    };
  }, [isSimulating, cognitiveLoad, fatigueState]);

  // Simulate user manual blink
  const handleSimulateBlink = () => {
    setUserBlinks(prev => prev + 1);
    setBlinkTimer(0);
    setInterventionTriggered(false);
    setSystemAlert(null);
    addLog("Event: Blink detected successfully (Cam landmark validation verified).");
  };

  // Preset triggers
  useEffect(() => {
    if (isSimulating) {
      addLog(`Settings updated: Load = ${cognitiveLoad.toUpperCase()}, Fatigue = ${fatigueState.toUpperCase()}`);
    }
  }, [cognitiveLoad, fatigueState]);

  return (
    <section id="research" className="py-20 border-b border-gray-100 px-6 md:px-16 max-w-[1200px] mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 border-b border-gray-100 pb-4">
        <div>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-primary">Key Research</h2>
          <p className="font-sans text-xs text-gray-400 uppercase tracking-wider font-semibold mt-2">
            Doctoral theses, systems, and mapping studies
          </p>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-1.5 p-1 bg-gray-100 rounded mt-4 md:mt-0 font-sans text-xs font-semibold">
          <button
            onClick={() => {
              setActiveTab('overview');
              if (isSimulating) handleToggleSimulation();
            }}
            className={`px-3 py-1.5 rounded transition-all ${
              activeTab === 'overview'
                ? 'bg-white text-primary shadow-xs'
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('simulation')}
            className={`px-3 py-1.5 rounded transition-all flex items-center gap-1 ${
              activeTab === 'simulation'
                ? 'bg-white text-primary shadow-xs'
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            Interactive Lab Simulator
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'overview' ? (
          <motion.div
            key="overview"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {/* EyeWise Systems Card */}
            <div className="bg-white border border-gray-200/60 rounded-lg p-8 flex flex-col justify-between hover:border-primary/50 transition-colors duration-300 shadow-xs hover:shadow-md">
              <div>
                <div className="mb-6 flex justify-between items-start">
                  <h3 className="font-display text-2xl font-bold text-primary">
                    {researchProjects[0].title}
                  </h3>
                  <span className="bg-primary/5 text-primary font-sans text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                    {researchProjects[0].category}
                  </span>
                </div>
                <p className="font-sans text-sm text-gray-600 mb-8 leading-relaxed">
                  {researchProjects[0].description}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-gray-100">
                {researchProjects[0].highlights.map((hl, idx) => (
                  <div key={idx} className="border-l-2 border-primary/20 pl-4 py-0.5">
                    <h4 className="font-sans font-bold text-sm text-gray-900">{hl.version}</h4>
                    <p className="font-sans text-xs text-gray-500 mt-0.5 leading-relaxed">{hl.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Systematic Mapping Card */}
            <div className="bg-white border border-gray-200/60 rounded-lg p-8 flex flex-col justify-between hover:border-primary/50 transition-colors duration-300 shadow-xs hover:shadow-md">
              <div>
                <div className="mb-6 flex justify-between items-start">
                  <h3 className="font-display text-2xl font-bold text-primary">
                    {researchProjects[1].title}
                  </h3>
                  <span className="bg-primary/5 text-primary font-sans text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                    {researchProjects[1].category}
                  </span>
                </div>
                <p className="font-sans text-sm text-gray-600 mb-8 leading-relaxed">
                  {researchProjects[1].description}
                </p>
              </div>

              {/* Technical Code/Methodology box matching design system */}
              <div className="space-y-4 pt-4 border-t border-gray-100">
                <div className="bg-gray-900 text-gray-100 p-5 rounded font-mono text-xs select-none">
                  <div className="flex justify-between text-gray-400 font-bold mb-3 border-b border-gray-800 pb-2">
                    <span>Framework: D x CL</span>
                    <span>Scope: 36 Interventions</span>
                  </div>
                  <pre className="text-gray-300 font-mono whitespace-pre-wrap leading-relaxed">
                    <span className="text-primary-fixed-dim"># Core Findings</span>
                    {"\n- Identified key sensor modalities"}
                    {"\n- Categorized feedback mechanisms"}
                    {"\n- Evaluated impact on cognitive load"}
                  </pre>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="simulation"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Control Panel (4 Cols) */}
            <div className="lg:col-span-4 bg-white border border-gray-200/60 p-6 rounded-lg space-y-6">
              <h3 className="font-display text-lg font-bold text-primary flex items-center gap-2">
                <Cpu className="w-5 h-5 text-indigo-500" />
                Lab Workbench
              </h3>
              <p className="font-sans text-xs text-gray-500 leading-relaxed">
                Configure contextual variables representing a simulated workspace user. Observe how EyeWise 2.0 tracks blink intervals and triggers non-intrusive feedback.
              </p>

              {/* Cognitive Load Choice */}
              <div className="space-y-2">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 font-sans">
                  Task Cognitive Load
                </label>
                <div className="grid grid-cols-3 gap-2 font-sans text-xs font-semibold text-center">
                  {(['low', 'medium', 'high'] as const).map(l => (
                    <button
                      key={l}
                      disabled={isSimulating && l === cognitiveLoad}
                      onClick={() => setCognitiveLoad(l)}
                      className={`py-2 rounded transition-all ${
                        cognitiveLoad === l
                          ? 'bg-primary text-white shadow-xs'
                          : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {l.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Fatigue Level Choice */}
              <div className="space-y-2">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 font-sans">
                  User Fatigue Level
                </label>
                <div className="grid grid-cols-3 gap-2 font-sans text-xs font-semibold text-center">
                  {(['rested', 'sluggish', 'exhausted'] as const).map(f => (
                    <button
                      key={f}
                      disabled={isSimulating && f === fatigueState}
                      onClick={() => setFatigueState(f)}
                      className={`py-2 rounded transition-all ${
                        fatigueState === f
                          ? 'bg-primary text-white shadow-xs'
                          : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {f.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Trigger */}
              <div className="pt-2">
                <button
                  onClick={handleToggleSimulation}
                  className={`w-full py-3 rounded font-sans text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-xs ${
                    isSimulating
                      ? 'bg-red-500 hover:bg-red-600 text-white'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                  }`}
                >
                  {isSimulating ? (
                    <>
                      <Square className="w-4 h-4 fill-white" />
                      Stop Test Monitor
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-white" />
                      Run EyeWise 2.0 Monitor
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Simulated Desktop Monitor (8 Cols) */}
            <div className="lg:col-span-8 space-y-6">
              {/* Virtual Monitor Screen */}
              <div
                className={`relative w-full aspect-video md:aspect-[21/10] bg-gray-900 rounded-xl overflow-hidden border-4 border-gray-800 shadow-2xl flex flex-col justify-between p-6 transition-all duration-500 select-none ${
                  interventionTriggered ? 'contrast-125 brightness-110 saturate-125 border-indigo-500' : ''
                }`}
              >
                {/* Contrast Pulse Overlay Simulation (EyeWise 1.1) */}
                {interventionTriggered && (
                  <motion.div
                    animate={{
                      opacity: [0, 0.4, 0]
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 2.2,
                      ease: 'easeInOut'
                    }}
                    className="absolute inset-0 bg-indigo-500/10 pointer-events-none mix-blend-color-dodge"
                  />
                )}

                {/* Simulated Webcam feed bounding box */}
                <div className="absolute right-6 top-6 w-24 h-18 rounded border border-gray-700 bg-gray-950/80 overflow-hidden flex flex-col justify-center items-center gap-1 shadow-md">
                  <div className="relative w-full h-full flex flex-col items-center justify-center">
                    {isSimulating ? (
                      <>
                        <motion.div
                          animate={{ opacity: [1, 0.4, 1] }}
                          transition={{ repeat: Infinity, duration: 1 }}
                          className="absolute top-1 left-1.5 flex items-center gap-1"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span className="text-[7px] font-mono font-bold text-emerald-400 uppercase tracking-widest">LIVE</span>
                        </motion.div>
                        
                        {/* Eye indicators */}
                        <div className="flex gap-2">
                          {blinkTimer === 0 ? (
                            <>
                              <EyeOff className="w-6 h-6 text-indigo-400 shrink-0" />
                              <EyeOff className="w-6 h-6 text-indigo-400 shrink-0" />
                            </>
                          ) : (
                            <>
                              <Eye className="w-6 h-6 text-white shrink-0" />
                              <Eye className="w-6 h-6 text-white shrink-0" />
                            </>
                          )}
                        </div>
                        <span className="text-[7px] font-mono text-gray-500 font-bold mt-1 uppercase">Facial Landmarks</span>
                      </>
                    ) : (
                      <span className="text-[8px] font-mono font-semibold text-gray-600">CAM OFFLINE</span>
                    )}
                  </div>
                </div>

                {/* Upper Status line */}
                <div className="flex justify-between items-start">
                  <div className="font-mono text-[9px] font-bold text-gray-500 space-y-1">
                    <p>DEVICE: EYEWISE_STATION_ALPHA</p>
                    <p>ENGINE: INTERACTIVE_LAB_V2.0</p>
                  </div>
                </div>

                {/* Center Workspace */}
                <div className="flex flex-col items-center text-center justify-center max-w-sm mx-auto flex-grow my-4">
                  {isSimulating ? (
                    <>
                      <div className="space-y-2">
                        <span className="inline-block px-2 py-0.5 rounded bg-gray-800 border border-gray-700 text-gray-400 font-mono text-[10px]">
                          Simulated Active Workspace Session
                        </span>
                        <h4 className="text-white font-sans text-sm font-semibold">
                          Analyzing Blink Rates
                        </h4>
                      </div>

                      {/* Interactive Staring timer */}
                      <div className="flex items-center gap-6 mt-6">
                        <div className="text-center">
                          <span className="text-gray-500 text-[9px] uppercase font-bold tracking-wider block font-sans">
                            Seconds since Blink
                          </span>
                          <span className={`font-mono text-3xl font-bold tracking-tight block ${
                            blinkTimer >= 5 ? 'text-rose-500 animate-pulse' : 'text-indigo-400'
                          }`}>
                            {blinkTimer}s
                          </span>
                        </div>
                        <div className="w-[1px] h-10 bg-gray-800" />
                        <div className="text-center">
                          <span className="text-gray-500 text-[9px] uppercase font-bold tracking-wider block font-sans">
                            Session Blink Count
                          </span>
                          <span className="font-mono text-3xl font-bold text-emerald-400 tracking-tight block">
                            {userBlinks}
                          </span>
                        </div>
                      </div>

                      {/* Button to simulate user blinking */}
                      <button
                        onClick={handleSimulateBlink}
                        className="mt-6 bg-white hover:bg-gray-100 text-gray-900 font-sans text-xs font-bold px-4 py-2 rounded-full flex items-center gap-1.5 shadow-md active:scale-95 transition-all"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Force Simulated User Blink
                      </button>
                    </>
                  ) : (
                    <div className="text-center py-6 text-gray-600">
                      <Activity className="w-12 h-12 stroke-1 mx-auto mb-2.5 text-gray-700" />
                      <p className="text-xs font-sans font-semibold text-gray-400 uppercase tracking-widest">Simulation Off</p>
                      <p className="text-[11px] font-sans text-gray-500 max-w-[240px] mx-auto mt-1">
                        Select variables on the left and click "Run EyeWise 2.0 Monitor" to activate.
                      </p>
                    </div>
                  )}
                </div>

                {/* Bottom Nudge warning bar */}
                <div className="flex justify-between items-end shrink-0 border-t border-gray-800/80 pt-4">
                  {/* ML Decisions block */}
                  <div className="flex items-center gap-2 max-w-[70%]">
                    <Cpu className={`w-4 h-4 shrink-0 ${isSimulating ? 'text-indigo-400' : 'text-gray-600'}`} />
                    <span className="font-sans text-[10px] text-gray-400 font-medium leading-normal">
                      {isSimulating ? modelDecision : "Idle. Setup lab parameters."}
                    </span>
                  </div>

                  {/* Nudge alert alert */}
                  <AnimatePresence>
                    {systemAlert && (
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="bg-indigo-950/90 text-indigo-300 border border-indigo-800 px-3 py-1.5 rounded flex items-center gap-1.5 shadow-lg"
                      >
                        <ShieldAlert className="w-3.5 h-3.5 animate-bounce" />
                        <span className="font-sans text-[9px] uppercase font-bold tracking-wider">{systemAlert}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Real-time system logs console */}
              <div className="bg-gray-950 rounded-lg p-4 border border-gray-850 font-mono text-xs text-gray-400 shadow-sm max-h-[140px] overflow-y-auto">
                <span className="text-[9px] uppercase font-bold tracking-widest text-gray-500 block mb-2 font-mono border-b border-gray-900 pb-1 flex items-center gap-1">
                  <BarChart2 className="w-3.5 h-3.5 text-indigo-400" />
                  EyeWise Real-Time Analytics Stream
                </span>
                {logs.length === 0 ? (
                  <span className="text-gray-600 block italic py-2">Stream offline. Initialize monitoring to output logs...</span>
                ) : (
                  <div className="space-y-1 font-mono text-[11px]">
                    {logs.map((log, index) => (
                      <div key={index} className="flex gap-1.5">
                        <span className="text-indigo-500/80 shrink-0">&gt;</span>
                        <p className="whitespace-pre-wrap leading-normal break-all">{log}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
