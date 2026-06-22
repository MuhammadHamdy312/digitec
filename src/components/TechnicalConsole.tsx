import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Shield, FileText, CheckCircle, Activity, Download, Send, AlertTriangle, Play, HelpCircle, Server, Settings } from 'lucide-react';
import { ChatMessage } from '../types';

export default function TechnicalConsole() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'ai',
      text: "System online. Please describe the hardware issue or enter the exact error code displayed on your Xerox® unit's control panel.",
      timestamp: '04:47:30'
    },
    {
      id: '2',
      sender: 'user',
      text: "Extreme temperature runaway detected in Fuser Assembly Node B. Error: E-024.",
      timestamp: '04:47:45'
    },
    {
      id: '3',
      sender: 'ai',
      text: "E-024 verified. Analyzing schematic pathways for Node B Fuser Heat Loop. Primary failure vectors identified:",
      bullets: [
        "Fuser thermistor contact wear or high micro-impedance shift",
        "Heat-roller halogen lamp element open loop",
        "Triac drive failure on Main Power Controller Board"
      ],
      timestamp: '04:48:00',
      actions: [
        { label: 'Run Remote Diagnostic', action: 'run_diag' },
        { label: 'Ignore Alert', action: 'ignore' }
      ]
    }
  ]);

  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [nodeBTemp, setNodeBTemp] = useState(215.5);
  const [nodeBStatus, setNodeBStatus] = useState<'critical' | 'normal' | 'cool'>('critical');
  const [diagProgress, setDiagProgress] = useState(65);
  const [diagStep, setDiagStep] = useState('Step 3 of 5: Recalibrating Heat Sensor Node B');
  const [isDiagnosticRunning, setIsDiagnosticRunning] = useState(false);
  
  // Serial verification fields
  const [serialInput, setSerialInput] = useState('');
  const [verificationResult, setVerificationResult] = useState<string>('Last verified: XE-8100-FUS (Genuine)');
  const [verifyState, setVerifyState] = useState<'idle' | 'verifying'>('idle');

  // Interactive core assembly hotspots
  const [selectedAssemblyNode, setSelectedAssemblyNode] = useState<'heater' | 'mount' | 'nozzle'>('heater');

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Simulate remote troubleshooting sequence
  const handleDiagnosticAction = () => {
    setIsDiagnosticRunning(true);
    setDiagProgress(80);
    setDiagStep('Step 4 of 5: Flushing Node B Thermal Capacitance...');
    
    // Add chatbot notification
    setMessages(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        sender: 'ai',
        text: "⚡ Running remote circuit diagnostics... Loading voltage telemetry for Xerox® Fuser Assembly B-04. Checking thermistor feedback loop.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      }
    ]);

    setTimeout(() => {
      setNodeBTemp(118.4);
      setNodeBStatus('cool');
      setDiagProgress(100);
      setDiagStep('System Calibrated. All Nodes Idle.');
      setIsDiagnosticRunning(false);

      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: "✔️ Remote Troubleshooting sequence complete. Thermistor resistance stabilized at 104.2 kΩ. Node B halogen fuser loop deactivated. Temp reduced from critical to 118.4°C.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
        }
      ]);
    }, 3000);
  };

  const handleVerifySerial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serialInput.trim()) return;

    setVerifyState('verifying');
    setTimeout(() => {
      setVerifyState('idle');
      const cleanSn = serialInput.trim().toUpperCase();
      if (cleanSn.startsWith('DG') && cleanSn.length >= 8) {
        setVerificationResult(`Verified SN: ${cleanSn} (Genuine Digitec High-Temps)`);
      } else {
        setVerificationResult(`Invalid Signature Schema matching ${cleanSn}. Contact Digitec Support.`);
      }
      setSerialInput('');
    }, 1500);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userText = inputText.trim();
    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    
    // Insert user message
    setMessages(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        sender: 'user',
        text: userText,
        timestamp: currentTime
      }
    ]);

    setInputText('');
    setIsTyping(true);

    // Simulate smart support diagnostics response
    setTimeout(() => {
      setIsTyping(false);
      let reply = "Support telemetry loop active. Analyzing hardware context...";
      let bullets: string[] = [];
      let actions: { label: string; action: string }[] = [];

      const query = userText.toLowerCase();
      if (query.includes('status') || query.includes('node') || query.includes('temp')) {
        reply = `Dynamic telemetry review initiated. All subsystems scanned:`;
        bullets = [
          `Node A (Core LED Laser Scanner): 34.2°C (Optimal Operational Margin)`,
          `Node B (Fuser Roller Chamber): ${nodeBTemp}°C (${nodeBStatus === 'critical' ? 'OVER-TEMP DETECTED' : 'COOLDOWN MONITORING'})`,
          `Node C (Main Exhaust Fan Speed): Stable at 1,200 RPM`
        ];
      } else if (query.includes('e-024') || query.includes('024') || query.includes('runaway')) {
        reply = `E-024 refers strictly to a Fuser Roller Assembly overheat condition. Diagnostic action targets:`;
        bullets = [
          "Microvoltage impedance validation on Thermistor Sensor line",
          "Verification of triac driver safety fuses on main power system"
        ];
        actions = [{ label: 'Execute Remote Safe Cooldown', action: 'run_diag' }];
      } else if (query.includes('verify') || query.includes('serial')) {
        reply = "OEM Serial Signatures can be verified at the sidebar input. Ensure code structure begins with 'XE-'.";
      } else if (query.includes('manual') || query.includes('pdf') || query.includes('schematic')) {
        reply = "Electrical specifications and installation guidelines are preloaded on the Xerox® Manual downloads list in details.";
      } else {
        reply = `Query processed. We scanned our Digitec knowledge base matching your prompt. Recommendations:`;
        bullets = [
          "Check physical wiring harness connections on printer system motherboard",
          "Verify paper weight profiles match Xerox® tray configuration guidelines"
        ];
      }

      setMessages(prev => [
        ...prev,
        {
          id: Date.now().toString(),
          sender: 'ai',
          text: reply,
          bullets: bullets.length > 0 ? bullets : undefined,
          actions: actions.length > 0 ? actions : undefined,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
        }
      ]);
    }, 1200);
  };

  const handleActionClick = (actionName: string) => {
    if (actionName === 'run_diag') {
      handleDiagnosticAction();
    } else {
      setMessages(prev => [
        ...prev,
        {
          id: Date.now().toString(),
          sender: 'ai',
          text: "⚠️ System status ignored. Thermal monitoring deactivated for current cycle.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
        }
      ]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
      
      {/* Dashboard Version status headers */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] uppercase font-bold tracking-wider bg-[#d5e0f8] text-[#586377] px-2.5 py-0.5 rounded">
            HUB_v4.2.0
          </span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-secondary flex items-center gap-1 font-bold">
            <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse shrink-0" />
            SYSTEM_LIVE
          </span>
        </div>
        <h1 className="font-headline text-3xl font-extrabold text-gray-950">Technical Console</h1>
      </div>

      {/* Grid structure matching high fidelity split layouts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: Chat Diagnostics panel interface */}
        <section className="lg:col-span-7 bg-white border border-brand-border rounded-lg flex flex-col overflow-hidden shadow-sm h-[560px]">
          <div className="p-4 border-b border-brand-border flex justify-between items-center bg-brand-surface">
            <div className="flex items-center gap-2">
              <Terminal className="text-primary w-4.5 h-4.5" />
              <h2 className="font-headline text-sm font-extrabold text-gray-950">
                24/7 AI Diagnostic Agent
              </h2>
            </div>
            <span className="font-mono text-[10px] text-gray-400 font-bold">LATENCY: 12ms</span>
          </div>

          {/* Interactive Chat Log Window */}
          <div className="flex-grow p-5 overflow-y-auto tech-radial-grid space-y-5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
              >
                {/* Rounded role avatars */}
                <div
                  className={`w-8 h-8 rounded shrink-0 flex items-center justify-center font-bold text-xs ${
                    msg.sender === 'ai' ? 'bg-[#ffdad6] text-[#410002]' : 'bg-[#d5e0f8] text-[#111c2d]'
                  }`}
                >
                  {msg.sender === 'ai' ? 'AI' : 'USR'}
                </div>

                <div
                  className={`p-4 rounded-lg text-xs leading-relaxed font-sans shadow-sm border ${
                    msg.sender === 'ai'
                      ? 'bg-white border-brand-border text-gray-900'
                      : 'bg-brand-surface border-[#d5e0f8] text-gray-900 font-medium'
                  }`}
                >
                  <p className="font-medium whitespace-pre-line">{msg.text}</p>
                  
                  {msg.bullets && (
                    <ul className="list-disc ml-4 mt-2 space-y-1">
                      {msg.bullets.map((bullet, i) => (
                        <li key={i}>{bullet}</li>
                      ))}
                    </ul>
                  )}

                  {msg.actions && (
                    <div className="mt-3 pt-3 border-t border-brand-bg flex flex-wrap gap-2">
                      {msg.actions.map((act) => (
                        <button
                          key={act.action}
                          disabled={isDiagnosticRunning}
                          onClick={() => handleActionClick(act.action)}
                          className="bg-primary text-white hover:bg-primary-hover px-2.5 py-1.5 rounded text-[10px] font-mono uppercase tracking-wider font-bold transition-all cursor-pointer shadow-sm disabled:opacity-50"
                        >
                          {act.label}
                        </button>
                      ))}
                    </div>
                  )}

                  <span className="block text-[9px] text-gray-400 font-mono text-right mt-2">
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3 max-w-[80%]">
                <div className="w-8 h-8 rounded shrink-0 flex items-center justify-center font-bold text-xs bg-[#ffdad6] text-[#410002]">
                  AI
                </div>
                <div className="bg-white border border-brand-border p-4 rounded-lg text-xs font-mono text-gray-500 italic">
                  Scanning schematic databases...
                </div>
              </div>
            )}
            
            <div ref={chatEndRef} />
          </div>

          {/* User message submission input form */}
          <form onSubmit={handleSendMessage} className="p-4 bg-brand-surface border-t border-brand-border">
            <div className="relative flex items-center">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Describe fault telemetry (e.g. status scan / nozzle runaway)..."
                className="w-full bg-white border border-brand-border rounded p-3 pr-12 focus:ring-1 focus:ring-primary focus:border-primary outline-none text-xs font-sans placeholder:text-gray-400"
              />
              <button
                type="submit"
                className="absolute right-3.5 text-primary hover:scale-105 active:scale-95 transition-transform cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </section>

        {/* Right sidebar: Interactive diagnostics controllers */}
        <aside className="lg:col-span-5 space-y-6">
          
          {/* Service Manuals detail downloads list */}
          <div className="bg-white border border-brand-border rounded-lg p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-sm font-bold text-gray-950 flex items-center gap-2">
                <FileText className="text-secondary w-4.5 h-4.5" />
                Service Manuals
              </h3>
              <span className="text-[10px] font-mono uppercase font-bold text-primary tracking-widest cursor-pointer">
                VIEW ALL
              </span>
            </div>

            <div className="space-y-2.5">
              {[
                { name: 'Xerox® AltaLink® C8100 Series Technical Manual', desc: 'PDF • 14.4 MB', type: 'pdf' },
                { name: 'Xerox® PrimeLink® Fuser Unit Schematic Diagram', desc: 'SVG • 2.1 MB', type: 'svg' }
              ].map((manual, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 border border-brand-border hover:border-primary transition-all rounded hover:bg-brand-surface cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="text-secondary group-hover:text-primary transition-colors w-4.5 h-4.5 shrink-0" />
                    <div>
                      <p className="font-sans text-xs font-bold text-gray-900 line-clamp-1">{manual.name}</p>
                      <p className="font-mono text-[9px] text-gray-400 font-semibold">{manual.desc}</p>
                    </div>
                  </div>
                  <Download className="text-gray-400 group-hover:text-primary transition-colors w-4.5 h-4.5 hover:scale-110 shrink-0" />
                </div>
              ))}
            </div>
          </div>

          {/* Authentic OEM Verification input form checker */}
          <div className="bg-white border border-brand-border rounded-lg p-5 space-y-3">
            <h3 className="font-headline text-sm font-bold text-gray-950 flex items-center gap-2">
              <Shield className="text-secondary w-4.5 h-4.5" />
              Authentic OEM verification
            </h3>
            <p className="font-sans text-xs text-secondary leading-relaxed">
              Verify parts trace-records instantly from the field by validation checks on our micro-serial code base.
            </p>

            <form onSubmit={handleVerifySerial} className="flex gap-2">
              <input
                type="text"
                required
                value={serialInput}
                onChange={(e) => setSerialInput(e.target.value)}
                placeholder="SN: DG-8821-XP2"
                className="flex-grow bg-brand-surface border border-brand-border rounded p-2 px-3 font-mono text-xs uppercase focus:border-primary outline-none"
              />
              <button
                type="submit"
                disabled={verifyState === 'verifying'}
                className="bg-primary text-white px-5 rounded text-xs font-sans font-semibold hover:bg-primary-hover transition-colors shrink-0 cursor-pointer disabled:opacity-50"
              >
                {verifyState === 'verifying' ? 'Verifying...' : 'Verify'}
              </button>
            </form>

            <div className="p-2.5 bg-brand-surface rounded border border-brand-border flex items-center gap-2">
              <CheckCircle className="text-primary w-4 h-4 shrink-0" />
              <span className="font-mono text-[10px] text-gray-700 font-semibold leading-tight">
                {verificationResult}
              </span>
            </div>
          </div>

          {/* Segmented active repair progress tracker */}
          <div className="bg-white border border-brand-border rounded-lg p-5 space-y-2.5">
            <div className="flex justify-between items-center">
              <span className="font-mono text-[10px] text-secondary font-bold tracking-wider">
                REPAIR_PROGRESS_LOOP
              </span>
              <span className="font-mono text-[11px] text-primary font-bold">
                {diagProgress}%
              </span>
            </div>
            
            <div className="h-2 w-full flex gap-1">
              {[1, 2, 3, 4, 5].map((step) => {
                const threshold = step * 20;
                const active = diagProgress >= threshold;
                return (
                  <div
                    key={step}
                    className={`h-full flex-1 rounded-sm transition-all duration-500 ${
                      active ? 'bg-primary' : 'bg-brand-border'
                    } ${isDiagnosticRunning && step === Math.ceil(diagProgress / 20) ? 'animate-pulse' : ''}`}
                  />
                );
              })}
            </div>
            
            <p className="font-sans text-[11px] text-secondary">
              {diagStep}
            </p>
          </div>

        </aside>

      </div>

      {/* Bottom section layout: live nodes monitoring & interactive CAD exploded visualizer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        
        {/* Left Side: Realtime Telemetry monitoring lists */}
        <section className="bg-white border border-brand-border rounded-lg p-5 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="font-headline text-base font-extrabold text-gray-950 flex items-center gap-2">
              <Activity className="text-primary w-5 h-5" />
              Node Telemetry Monitoring
            </h2>
            <span className="font-mono text-[9px] px-2 py-0.5 border border-primary text-primary rounded font-bold tracking-widest animate-pulse">
              LIVE_STREAM
            </span>
          </div>

          {/* Lists details */}
            <div className="space-y-3.5 pt-2">
            
            <div className="flex justify-between items-center pb-3 border-b border-brand-bg">
              <span className="text-gray-600 font-sans text-xs font-semibold">Node A (Core Optical Scanner Laser)</span>
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs font-bold text-gray-900">34.2°C</span>
                <div className="w-16 h-1 w-20 bg-brand-bg rounded-full overflow-hidden">
                  <div className="bg-blue-600 h-full" style={{ width: '45%' }} />
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center pb-3 border-b border-brand-bg">
              <span className="text-gray-600 font-sans text-xs font-semibold">Node B (Fuser Pressure Roller Chamber)</span>
              <div className="flex items-center gap-4">
                <span className={`font-mono text-xs font-bold ${nodeBStatus === 'critical' ? 'text-primary' : 'text-green-700'}`}>
                  {nodeBTemp.toFixed(1)}°C
                </span>
                <div className="w-16 h-1 w-20 bg-brand-bg rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-1000 ${nodeBStatus === 'critical' ? 'bg-primary' : 'bg-green-600'}`}
                    style={{ width: nodeBStatus === 'critical' ? '92%' : '48%' }}
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-600 font-sans text-xs font-semibold">Node C (Main Exhaust Fan Speed)</span>
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs font-bold text-gray-900">1,200 RPM</span>
                <div className="w-16 h-1 w-20 bg-brand-bg rounded-full overflow-hidden">
                  <div className="bg-gray-800 h-full" style={{ width: '60%' }} />
                </div>
              </div>
            </div>

          </div>

          {/* Oscilloscope live waves pattern using custom calculated math SVG */}
          <div className="h-28 w-full mt-4 relative overflow-hidden rounded bg-brand-surface border border-brand-border flex items-center justify-center">
            <svg className="absolute inset-0 w-full h-full text-primary/10 select-none pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path
                d="M0,50 Q10,20 20,50 T40,50 T60,50 T80,50 T100,50"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
              />
            </svg>
            
            {/* Real React oscillating visual path */}
            <motion.svg
              className="absolute inset-0 w-full h-full text-primary"
              viewBox="0 0 200 60"
              preserveAspectRatio="none"
            >
              <motion.path
                d="M0,30 Q25,10 50,30 T100,30 T150,30 T200,30"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                animate={{
                  d: [
                    "M0,30 Q25,10 50,30 T100,30 T150,30 T200,30",
                    "M0,30 Q25,50 50,30 T100,30 T150,30 T200,30",
                    "M0,30 Q25,10 50,30 T100,30 T150,30 T200,30"
                  ]
                }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              />
            </motion.svg>

            <span className="absolute font-mono text-[9px] text-gray-400/85 bg-white/70 px-2 py-0.5 rounded border border-brand-border/40 uppercase tracking-widest select-none font-bold">
              THERMAL_WAVE_VISUALIZATION
            </span>
          </div>
        </section>

        {/* Right Side: Interactive CAD extruded maps and hotspots overlay */}
        <section className="bg-white border border-brand-border rounded-lg p-5 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="font-headline text-base font-extrabold text-gray-950 flex items-center gap-2">
              <Server className="text-secondary w-5 h-5" />
              Fuser Core Assembly CAD
            </h2>
            <span className="font-mono text-[10px] text-secondary font-bold">REDUCIBLE VIEW</span>
          </div>

          <div className="relative h-[220px] flex items-center justify-center bg-brand-surface border border-brand-border rounded group overflow-hidden">
            <div className="absolute inset-0 tech-radial-grid opacity-30 pointer-events-none" />
            
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuVMn0k_onXL4p5d28ulhMeb1ZGNNxdAaASsckp6YTHcEp2FPh3xVxZhtO-mYd6FT9VKyeFC05iil2ZWjmEcQbjP2eSwhk9aFAQzKS1PxpS3UPhYJkK1RY9kFZgeeiTxCzhK6gRZHbN_6jd8n0ZbbsxW5dy0DW00YJhBTF2Q9_dJ61u9M1MkOVXyK0RL7p8aOgTsWb7Y0mqWtDGHvWDEdvNya5VqPViFQcJbWMPfzqIS47nWwONlnM53unPWAAWLKrO7r2SBSPDCxl"
              alt="Fuser assembly isometric vector layout"
              referrerPolicy="no-referrer"
              className="max-h-[190px] object-contain select-none pointer-events-none group-hover:scale-[1.03] transition-transform duration-500"
            />

            {/* Clickable interactive CAD hotspots */}
            <div className="absolute top-[52%] left-[48%] group/hotspot">
              <div className="w-4.5 h-4.5 rounded-full border border-primary bg-white/20 hotspot-ring-anim pointer-events-none absolute" />
              <button
                type="button"
                onClick={() => setSelectedAssemblyNode('heater')}
                className={`w-4 h-4 rounded-full border-2 border-primary relative cursor-pointer shadow transition-colors ${
                  selectedAssemblyNode === 'heater' ? 'bg-primary' : 'bg-white'
                }`}
              />
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-black text-white text-[9px] font-mono p-1 rounded whitespace-nowrap opacity-0 group-hover/hotspot:opacity-100 transition-opacity pointer-events-none select-none">
                PART B-04: CERAMIC HALOGEN HEATING ROLLER
              </div>
            </div>

            <div className="absolute top-[28%] left-[32%] group/hotspot">
              <button
                type="button"
                onClick={() => setSelectedAssemblyNode('mount')}
                className={`w-3.5 h-3.5 rounded-full border-2 border-secondary relative cursor-pointer shadow transition-colors ${
                  selectedAssemblyNode === 'mount' ? 'bg-secondary' : 'bg-white font-bold'
                }`}
              />
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-black text-white text-[9px] font-mono p-1 rounded whitespace-nowrap opacity-0 group-hover/hotspot:opacity-100 transition-opacity pointer-events-none select-none">
                PART A-01: PRESSURE ROLLER SPRING ASSEMBLY
              </div>
            </div>

            <div className="absolute bottom-[22%] right-[32%] group/hotspot">
              <button
                type="button"
                onClick={() => setSelectedAssemblyNode('nozzle')}
                className={`w-3.5 h-3.5 rounded-full border-2 border-secondary relative cursor-pointer shadow transition-colors ${
                  selectedAssemblyNode === 'nozzle' ? 'bg-secondary' : 'bg-white font-bold'
                }`}
              />
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-black text-white text-[9px] font-mono p-1 rounded whitespace-nowrap opacity-0 group-hover/hotspot:opacity-100 transition-opacity pointer-events-none select-none">
                PART C-09: THERMISTOR CONTACT SENSOR
              </div>
            </div>

          </div>

          {/* Interactive node selectors buttons below maps */}
          <div className="grid grid-cols-3 gap-2 pt-1 font-sans text-xs">
            <button
              onClick={() => setSelectedAssemblyNode('mount')}
              className={`p-2 border rounded-md text-center cursor-pointer transition-all ${
                selectedAssemblyNode === 'mount'
                  ? 'border-secondary bg-secondary/5 font-bold text-gray-950'
                  : 'border-brand-border bg-white hover:border-gray-400'
              }`}
            >
              <p className="font-mono text-[9px] text-[#545f73]">A-01</p>
              <p className="font-headline font-semibold">Pressure Frame</p>
            </button>
            
            <button
              onClick={() => setSelectedAssemblyNode('heater')}
              className={`p-2 border rounded-md text-center cursor-pointer transition-all ${
                selectedAssemblyNode === 'heater'
                  ? 'border-primary bg-primary/5 font-bold text-primary'
                  : 'border-brand-border bg-white hover:border-gray-400'
              }`}
            >
              <p className="font-mono text-[9px] text-primary">B-04</p>
              <p className="font-headline font-semibold">Halogen Roller</p>
            </button>

            <button
              onClick={() => setSelectedAssemblyNode('nozzle')}
              className={`p-2 border rounded-md text-center cursor-pointer transition-all ${
                selectedAssemblyNode === 'nozzle'
                  ? 'border-secondary bg-secondary/5 font-bold text-gray-950'
                  : 'border-brand-border bg-white hover:border-gray-400'
              }`}
            >
              <p className="font-mono text-[9px] text-[#545f73]">C-09</p>
              <p className="font-headline font-semibold">Thermistor Sensor</p>
            </button>
          </div>
        </section>

      </div>

    </div>
  );
}
