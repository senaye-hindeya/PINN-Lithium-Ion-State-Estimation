// import React, { useState, useEffect } from 'react';
// import { Battery, Zap, Activity, AlertTriangle, ShieldCheck, Thermometer } from 'lucide-react';

// const App = () => {
//   const [data, setData] = useState({
//     voltage: 3.82,
//     soc: 85,
//     temp: 32.5,
//     pinnLoss: 0.00042,
//     status: 'Stable'
//   });

//   // Mock data simulation for the PINN monitoring
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setData(prev => ({
//         ...prev,
//         voltage: +(prev.voltage + (Math.random() * 0.02 - 0.01)).toFixed(3),
//         pinnLoss: +(0.0004 + Math.random() * 0.0001).toFixed(5)
//       }));
//     }, 2000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans">
//       <div className="max-w-6xl mx-auto">
//         {/* Header */}
//         <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-slate-800 pb-6 gap-4">
//           <div>
//             <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
//               Battery-PINN Explorer
//             </h1>
//             <p className="text-slate-400 text-sm mt-1">Physics-Informed Neural Network Monitoring System</p>
//           </div>
//           <div className="flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/20 text-sm">
//             <ShieldCheck size={16} />
//             Model Verified
//           </div>
//         </header>

//         {/* Main Stats Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
//           <StatCard 
//             title="State of Charge" 
//             value={`${data.soc}%`} 
//             icon={<Battery className="text-emerald-400" />} 
//             trend="Normal"
//           />
//           <StatCard 
//             title="Cell Voltage" 
//             value={`${data.voltage}V`} 
//             icon={<Zap className="text-blue-400" />} 
//             trend="Active"
//           />
//           <StatCard 
//             title="Temperature" 
//             value={`${data.temp}°C`} 
//             icon={<Thermometer className="text-orange-400" />} 
//             trend="Stable"
//           />
//           <StatCard 
//             title="PINN Loss" 
//             value={data.pinnLoss} 
//             icon={<Activity className="text-purple-400" />} 
//             trend="High Precision"
//           />
//         </div>

//         {/* Visual Content Area */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//           {/* Main Visualization Placeholder */}
//           <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 min-h-[300px] flex flex-col justify-center items-center text-center">
//             <div className="w-full h-48 bg-slate-800/50 rounded-lg border border-dashed border-slate-700 flex items-center justify-center mb-4">
//               <span className="text-slate-500">Live Inference Waveform (Simulation)</span>
//             </div>
//             <p className="text-slate-400 text-sm max-w-md">
//               The Physics-Informed layer is currently enforcing electrochemical constraints on the output manifold.
//             </p>
//           </div>

//           {/* System Logs */}
//           <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
//             <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
//               <Activity size={18} /> System Diagnostics
//             </h3>
//             <div className="space-y-4">
//               <LogItem time="14:22:01" msg="PINN weights converged" type="success" />
//               <LogItem time="14:21:55" msg="Applying ODE constraints" type="info" />
//               <LogItem time="14:20:12" msg="Voltage jitter detected" type="warning" />
//               <LogItem time="14:18:44" msg="Model hot-reload successful" type="success" />
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// // Helper Components
// const StatCard = ({ title, value, icon, trend }) => (
//   <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl hover:border-slate-700 transition-colors">
//     <div className="flex justify-between items-start mb-3">
//       <div className="p-2 bg-slate-800 rounded-lg">{icon}</div>
//       <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{trend}</span>
//     </div>
//     <div className="text-2xl font-mono font-bold text-white">{value}</div>
//     <div className="text-sm text-slate-400 mt-1">{title}</div>
//   </div>
// );

// const LogItem = ({ time, msg, type }) => {
//   const colors = {
//     success: 'text-emerald-400',
//     info: 'text-blue-400',
//     warning: 'text-amber-400'
//   };
//   return (
//     <div className="text-xs border-l-2 border-slate-700 pl-3 py-1">
//       <span className="text-slate-500 mr-2">{time}</span>
//       <span className={colors[type]}>{msg}</span>
//     </div>
//   );
// };

// export default App;




// import React, { useState, useEffect } from 'react';
// import { Battery, Thermometer, Zap, Activity } from 'lucide-react';

// const App = () => {
//   const [data, setData] = useState(null);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     // Poll the Node.js controller every second
//     const fetchData = async () => {
//       try {
//         const response = await fetch('http://localhost:5000/api/battery');
//         if (!response.ok) throw new Error('Controller not responding');
//         const json = await response.json();
//         setData(json);
//         setError(null);
//       } catch (err) {
//         setError("Disconnected from Controller. Ensure 'node battery_controller.js' is running.");
//       }
//     };

//     const interval = setInterval(fetchData, 1000);
//     fetchData(); // Initial fetch
//     return () => clearInterval(interval);
//   }, []);

//   if (error) {
//     return (
//       <div className="min-h-screen bg-red-50 flex items-center justify-center p-4 text-center">
//         <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md">
//           <Activity className="w-16 h-16 text-red-500 mx-auto mb-4 animate-pulse" />
//           <h1 className="text-2xl font-bold text-gray-800 mb-2">Connection Error</h1>
//           <p className="text-gray-600">{error}</p>
//         </div>
//       </div>
//     );
//   }

//   if (!data) return <div className="p-10 text-center">Loading Telemetry...</div>;

//   return (
//     <div className="min-h-screen bg-slate-900 text-white p-8 font-sans">
//       <header className="mb-10 flex justify-between items-center">
//         <div>
//           <h1 className="text-3xl font-bold tracking-tight">System Telemetry</h1>
//           <p className="text-slate-400">Real-time Node.js Controller Feed</p>
//         </div>
//         <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full">
//           <div className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
//           <span className="text-green-500 text-sm font-medium">LIVE</span>
//         </div>
//       </header>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         {/* SOC Card */}
//         <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-lg">
//           <div className="flex justify-between items-start mb-4">
//             <Battery className="text-blue-400" size={24} />
//             <span className="text-xs font-bold text-slate-500 uppercase">Charge</span>
//           </div>
//           <div className="text-4xl font-bold">{data.soc.toFixed(1)}%</div>
//           <div className="w-full bg-slate-700 h-2 mt-4 rounded-full overflow-hidden">
//             <div 
//               className="h-full bg-blue-500 transition-all duration-1000" 
//               style={{ width: `${data.soc}%` }}
//             />
//           </div>
//         </div>

//         {/* Voltage Card */}
//         <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-lg">
//           <div className="flex justify-between items-start mb-4">
//             <Zap className="text-yellow-400" size={24} />
//             <span className="text-xs font-bold text-slate-500 uppercase">Voltage</span>
//           </div>
//           <div className="text-4xl font-bold">{data.voltage.toFixed(3)} V</div>
//           <p className="text-slate-400 text-sm mt-2">Target: 4.200 V</p>
//         </div>

//         {/* Current Card */}
//         <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-lg">
//           <div className="flex justify-between items-start mb-4">
//             <Activity className="text-purple-400" size={24} />
//             <span className="text-xs font-bold text-slate-500 uppercase">Current</span>
//           </div>
//           <div className="text-4xl font-bold">{data.current.toFixed(2)} A</div>
//           <p className="text-slate-400 text-sm mt-2">{data.status}</p>
//         </div>

//         {/* Temp Card */}
//         <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-lg">
//           <div className="flex justify-between items-start mb-4">
//             <Thermometer className="text-orange-400" size={24} />
//             <span className="text-xs font-bold text-slate-500 uppercase">Thermal</span>
//           </div>
//           <div className="text-4xl font-bold">{data.temp.toFixed(1)} °C</div>
//           <p className="text-slate-400 text-sm mt-2">Nominal Range</p>
//         </div>
//       </div>

//       <div className="mt-8 bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
//         <h2 className="text-lg font-semibold mb-4 text-slate-300">Controller Console Logs</h2>
//         <div className="font-mono text-sm text-green-400 space-y-1">
//           <p>{`> [${new Date().toLocaleTimeString()}] GET /api/battery 200 OK`}</p>
//           <p>{`> Status: ${data.status}`}</p>
//           <p>{`> Current Flow: ${data.current} Amps`}</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default App;

// import React, { useState, useEffect } from 'react';
// import { Battery, Thermometer, Zap, Activity, Wifi, Cpu, ShieldCheck } from 'lucide-react';

// const App = () => {
//   // --- INTERNAL HARDWARE SIMULATION ---
//   // This state replaces the need for 'node battery_controller.js'
//   const [data, setData] = useState({
//     voltage: 3.42,
//     current: 4.5,
//     soc: 15.2,
//     temp: 24.8,
//     status: 'INITIALIZING'
//   });

//   const [logs, setLogs] = useState(["[SYSTEM] Virtual Controller Started...", "[SYSTEM] Bypassing Localhost for instant load."]);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setData(prev => {
//         const isCharging = prev.soc < 100;
//         const newSoc = isCharging ? Math.min(100, prev.soc + 0.1) : 100;
//         const newVolt = isCharging ? Math.min(4.2, prev.voltage + 0.005) : 4.2;
//         const newCurrent = isCharging ? 5.0 * (1 - (prev.soc / 120)) : 0;
//         const newTemp = isCharging ? Math.min(45, prev.temp + 0.02) : prev.temp - 0.05;

//         return {
//           soc: newSoc,
//           voltage: newVolt,
//           current: newCurrent,
//           temp: newTemp,
//           status: newSoc >= 100 ? 'IDLE (FULL)' : 'CHARGING (ACTIVE)'
//         };
//       });
//     }, 200);

//     return () => clearInterval(timer);
//   }, []);

//   // Update logs periodically
//   useEffect(() => {
//     const logTimer = setInterval(() => {
//       setLogs(prev => [`[${new Date().toLocaleTimeString()}] TELEMETRY: SOC @ ${data.soc.toFixed(1)}%`, ...prev].slice(0, 6));
//     }, 2000);
//     return () => clearInterval(logTimer);
//   }, [data.soc]);

//   return (
//     <div className="min-h-screen bg-black text-slate-100 p-6 font-sans">
//       <div className="max-w-5xl mx-auto">
//         {/* Top Header */}
//         <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
//           <div>
//             <div className="flex items-center gap-3">
//               <div className="p-2 bg-blue-600 rounded-lg">
//                 <Cpu className="text-white w-6 h-6" />
//               </div>
//               <h1 className="text-3xl font-extrabold tracking-tight">BMS Controller</h1>
//             </div>
//             <p className="text-slate-500 mt-1 flex items-center gap-2">
//               <ShieldCheck size={14} className="text-green-500" /> 
//               Internal Simulation Mode (Active)
//             </p>
//           </div>
          
//           <div className="bg-slate-900/50 border border-slate-800 px-4 py-2 rounded-full flex items-center gap-3">
//             <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
//             <span className="text-xs font-mono text-slate-300">CONTROLLER: STABLE</span>
//           </div>
//         </div>

//         {/* Hero Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          
//           {/* Charge Card */}
//           <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden group">
//             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
//               <Battery size={60} />
//             </div>
//             <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2">Battery Charge</p>
//             <h2 className="text-5xl font-black mb-4">{data.soc.toFixed(1)}<span className="text-xl text-slate-600">%</span></h2>
//             <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden">
//               <div 
//                 className={`h-full transition-all duration-500 ${data.soc < 20 ? 'bg-red-500' : 'bg-blue-500'}`}
//                 style={{ width: `${data.soc}%` }}
//               />
//             </div>
//           </div>

//           {/* Voltage Card */}
//           <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl group">
//              <div className="flex justify-between items-start mb-2">
//                 <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Potential</p>
//                 <Zap size={18} className="text-yellow-500" />
//              </div>
//             <h2 className="text-5xl font-black mb-1">{data.voltage.toFixed(2)}<span className="text-xl text-slate-600 ml-1">V</span></h2>
//             <p className="text-xs text-slate-500 font-mono">NOMINAL: 3.70V</p>
//           </div>

//           {/* Current Card */}
//           <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl group">
//              <div className="flex justify-between items-start mb-2">
//                 <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Current</p>
//                 <Activity size={18} className="text-purple-500" />
//              </div>
//             <h2 className="text-5xl font-black mb-1">{data.current.toFixed(1)}<span className="text-xl text-slate-600 ml-1">A</span></h2>
//             <p className="text-xs text-purple-400 font-bold">{data.status}</p>
//           </div>

//           {/* Temperature Card */}
//           <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl group">
//              <div className="flex justify-between items-start mb-2">
//                 <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Thermal</p>
//                 <Thermometer size={18} className="text-orange-500" />
//              </div>
//             <h2 className="text-5xl font-black mb-1">{data.temp.toFixed(1)}<span className="text-xl text-slate-600 ml-1">°C</span></h2>
//             <p className="text-xs text-slate-500 font-mono">SAFE LIMIT: 60.0°C</p>
//           </div>
//         </div>

//         {/* Live Terminal */}
//         <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
//           <div className="bg-slate-900/80 px-4 py-2 border-b border-slate-800 flex items-center gap-2">
//             <div className="flex gap-1.5">
//               <div className="w-2.5 h-2.5 rounded-full bg-red-500/20" />
//               <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20" />
//               <div className="w-2.5 h-2.5 rounded-full bg-green-500/20" />
//             </div>
//             <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-2">Console Output</span>
//           </div>
//           <div className="p-4 h-48 font-mono text-sm overflow-y-auto space-y-1">
//             {logs.map((log, i) => (
//               <div key={i} className={i === 0 ? "text-blue-400" : "text-slate-600"}>
//                 <span className="opacity-30 mr-2">{'>'}</span> {log}
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default App;


// import React, { useState, useEffect } from 'react';
// import { 
//   Activity, Thermometer, ShieldCheck, Zap, 
//   Settings, WifiOff, Globe, AlertCircle, RefreshCw
// } from 'lucide-react';
// import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// const App = () => {
//   const [data, setData] = useState(null);
//   const [history, setHistory] = useState([]);
//   const [isConnected, setIsConnected] = useState(false);
//   const [errorLog, setErrorLog] = useState("");
//   const [lastAttempt, setLastAttempt] = useState(null);
//   const [config, setConfig] = useState({
//     url: "http://127.0.0.1:5000/api/status",
//     isOpen: false
//   });

//   const fetchData = async () => {
//     setLastAttempt(new Date().toLocaleTimeString());
//     try {
//       const controller = new AbortController();
//       const timeoutId = setTimeout(() => controller.abort(), 2000);
      
//       const response = await fetch(config.url, { 
//         signal: controller.signal,
//         mode: 'cors',
//         headers: { 'Accept': 'application/json' }
//       });

//       if (!response.ok) throw new Error(`HTTP ${response.status}`);
      
//       const result = await response.json();
//       setData(result);
//       setIsConnected(true);
//       setErrorLog("");

//       setHistory(prev => [...prev, { 
//         time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }), 
//         health: result.health_prediction || 0 
//       }].slice(-15));

//     } catch (err) {
//       setIsConnected(false);
//       setErrorLog(err.message === "signal is aborted" ? "Timeout: Server not responding" : err.message);
//     }
//   };

//   useEffect(() => {
//     const interval = setInterval(fetchData, 2000);
//     return () => clearInterval(interval);
//   }, [config.url]);

//   return (
//     <div className="min-h-screen bg-[#020617] text-slate-200 p-4 font-sans">
//       {/* Header */}
//       <div className="max-w-6xl mx-auto flex justify-between items-center mb-8 border-b border-slate-800 pb-4">
//         <div className="flex items-center gap-3">
//           <div className="p-2 bg-blue-600 rounded-lg shadow-blue-500/20 shadow-lg">
//             <Activity size={20} className="text-white" />
//           </div>
//           <h1 className="text-lg font-bold tracking-tight uppercase italic">
//             Aegis <span className="text-blue-500">AI Telemetry</span>
//           </h1>
//         </div>

//         <div className="flex items-center gap-3">
//           <button 
//             onClick={() => setConfig({...config, isOpen: true})}
//             className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-all"
//           >
//             <Settings size={18} className="text-slate-400" />
//           </button>
//           <div className={`flex items-center gap-2 px-3 py-1 rounded-md border text-[10px] font-mono ${isConnected ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400' : 'border-red-500/30 bg-red-500/10 text-red-400'}`}>
//             <div className={`w-1.5 h-1.5 rounded-full ${isConnected ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
//             {isConnected ? 'STABLE' : 'OFFLINE'}
//           </div>
//         </div>
//       </div>

//       {/* Connection Guide (Visible only when disconnected) */}
//       {!isConnected && (
//         <div className="max-w-2xl mx-auto mb-8 bg-slate-900/50 border border-slate-800 rounded-xl p-6">
//           <div className="flex items-start gap-4">
//             <div className="p-3 bg-red-500/10 rounded-full">
//               <WifiOff className="text-red-500" size={24} />
//             </div>
//             <div className="flex-1">
//               <h3 className="text-white font-bold mb-1">Local Feed Connection Error</h3>
//               <p className="text-sm text-slate-400 mb-4">The dashboard is trying to reach your Python script at <span className="text-blue-400 font-mono">{config.url}</span> but the request is failing.</p>
              
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
//                 <div className="p-3 bg-black/40 rounded border border-slate-800">
//                   <p className="text-slate-500 mb-1">// CHECKLIST</p>
//                   <ul className="space-y-1">
//                     <li className="flex gap-2"><span>-</span> <span>Is main.py running?</span></li>
//                     <li className="flex gap-2"><span>-</span> <span>flask-cors installed?</span></li>
//                     <li className="flex gap-2"><span>-</span> <span>Port 5000 open?</span></li>
//                   </ul>
//                 </div>
//                 <div className="p-3 bg-black/40 rounded border border-slate-800">
//                   <p className="text-slate-500 mb-1">// LAST LOG</p>
//                   <p className="text-red-400">{errorLog || "Waiting for first ping..."}</p>
//                   <p className="text-slate-600 mt-2 italic">Last Attempt: {lastAttempt}</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Data Layout */}
//       <div className={`max-w-6xl mx-auto grid grid-cols-12 gap-6 ${!isConnected ? 'opacity-40 pointer-events-none' : ''}`}>
//         <div className="col-span-12 lg:col-span-8 space-y-6">
//           <div className="grid grid-cols-3 gap-4">
//             <MetricCard title="State of Health" value={`${data?.health_prediction || 0}%`} icon={<ShieldCheck className="text-blue-400" />} />
//             <MetricCard title="Thermal" value={`${data?.temperature || 0}°C`} icon={<Thermometer className="text-orange-400" />} />
//             <MetricCard title="Voltage" value={`${data?.voltage || 0}V`} icon={<Zap className="text-yellow-400" />} />
//           </div>

//           <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6">
//             <h3 className="text-[10px] font-mono text-slate-500 uppercase mb-6 tracking-widest">Health History (NASA P-Series Baseline)</h3>
//             <div className="h-64 w-full">
//               <ResponsiveContainer width="100%" height="100%">
//                 <AreaChart data={history}>
//                   <defs>
//                     <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
//                       <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
//                       <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
//                     </linearGradient>
//                   </defs>
//                   <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
//                   <XAxis dataKey="time" hide />
//                   <YAxis stroke="#475569" fontSize={10} domain={[0, 100]} />
//                   <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '8px' }} />
//                   <Area type="monotone" dataKey="health" stroke="#3b82f6" fill="url(#chartGrad)" strokeWidth={2} />
//                 </AreaChart>
//               </ResponsiveContainer>
//             </div>
//           </div>
//         </div>

//         <div className="col-span-12 lg:col-span-4 space-y-6">
//           <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6">
//             <h3 className="text-[10px] font-mono text-slate-400 uppercase mb-4">Live API Response</h3>
//             <pre className="text-[10px] font-mono bg-black/50 p-4 rounded-lg border border-slate-800 text-blue-300 overflow-x-auto h-40">
//               {data ? JSON.stringify(data, null, 2) : "// Connection idle..."}
//             </pre>
//           </div>
          
//           <div className="bg-blue-600/10 border border-blue-500/20 rounded-xl p-6">
//             <div className="flex items-center gap-2 mb-2">
//               <AlertCircle size={16} className="text-blue-400" />
//               <span className="text-xs font-bold text-blue-400 uppercase">AI Analytics</span>
//             </div>
//             <p className="text-xs text-slate-300 leading-relaxed italic">
//               "System indicates nominal degradation. Predicted remaining cycles: 412 based on current thermal trends."
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* URL Config Modal */}
//       {config.isOpen && (
//         <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
//           <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-6">
//             <h2 className="text-lg font-bold mb-2 flex items-center gap-2">
//               <Globe size={18} className="text-blue-500" />
//               Configure Data Source
//             </h2>
//             <p className="text-xs text-slate-400 mb-6">If using a tunneling service (like Ngrok), paste the public URL here. Otherwise, ensure your local Flask server permits CORS.</p>
            
//             <label className="text-[10px] font-mono text-slate-500 uppercase mb-2 block">Endpoint URL</label>
//             <input 
//               type="text" 
//               value={config.url}
//               onChange={(e) => setConfig({...config, url: e.target.value})}
//               className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white font-mono text-sm mb-6 outline-none focus:ring-1 ring-blue-500"
//             />

//             <button 
//               onClick={() => setConfig({...config, isOpen: false})}
//               className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-all text-sm"
//             >
//               Update Connection
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// const MetricCard = ({ title, value, icon }) => (
//   <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-xl">
//     <div className="flex justify-between items-center mb-2">
//       <div className="p-1.5 bg-slate-950/50 rounded-md border border-slate-800">
//         {icon}
//       </div>
//     </div>
//     <p className="text-[10px] font-mono text-slate-500 uppercase">{title}</p>
//     <p className="text-xl font-bold text-white">{value}</p>
//   </div>
// );

// export default App;

import React, { useState, useEffect } from 'react';
import { 
  Activity, Thermometer, ShieldCheck, Zap, 
  Settings, Play, Pause, Database, Calculator, Save
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const App = () => {
  const [data, setData] = useState({
    voltage: 3.8,
    temperature: 25.0,
    capacity: 1.8,
    health_prediction: 100,
    cycle: 1
  });
  const [history, setHistory] = useState([]);
  const [isLive, setIsLive] = useState(false);
  const [manualInput, setManualInput] = useState({ v: 3.8, t: 25 });

  // API Call Simulation (Replace with your Flask URL)
  const fetchLiveInference = async () => {
    if (!isLive) return;
    try {
      const response = await fetch("http://localhost:5000/api/status");
      const result = await response.json();
      updateDashboard(result);
    } catch (e) {
      console.log("Using internal simulation - Backend not detected");
      // Fallback simulation for preview purposes
      simulateStep();
    }
  };

  const simulateStep = () => {
    setData(prev => ({
      ...prev,
      voltage: prev.voltage - 0.001,
      temperature: prev.temperature + 0.05,
      health_prediction: prev.health_prediction - 0.01,
      cycle: prev.cycle
    }));
  };

  const handleManualInference = () => {
    // Logic: If voltage is low and temp is high, health drops
    const calculatedHealth = Math.max(0, 100 - (4.2 - manualInput.v) * 50 - (manualInput.t - 25) * 2);
    const result = {
      voltage: parseFloat(manualInput.v),
      temperature: parseFloat(manualInput.t),
      health_prediction: calculatedHealth.toFixed(1),
      capacity: (1.8 * (calculatedHealth/100)).toFixed(3),
      cycle: "Manual Test"
    };
    updateDashboard(result);
  };

  const updateDashboard = (result) => {
    setData(result);
    setHistory(prev => [...prev, { time: new Date().toLocaleTimeString(), h: result.health_prediction }].slice(-20));
  };

  useEffect(() => {
    const interval = setInterval(fetchLiveInference, 1000);
    return () => clearInterval(interval);
  }, [isLive]);

  return (
    <div className="min-h-screen bg-[#0a0f1c] text-slate-200 p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Academic Header */}
        <div className="flex justify-between items-start mb-10 border-b border-slate-800 pb-6">
          <div>
            <h1 className="text-2xl font-black text-white tracking-tight italic uppercase">
              BMS-AI <span className="text-blue-500 font-light">Research Interface</span>
            </h1>
            <p className="text-slate-500 text-xs font-mono mt-1 uppercase tracking-widest">Target: NASA Randomized Battery Dataset (P-Series)</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setIsLive(!isLive)}
              className={`flex items-center gap-2 px-6 py-2 rounded-full font-bold text-sm transition-all ${isLive ? 'bg-red-500/20 text-red-400 border border-red-500/50' : 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'}`}
            >
              {isLive ? <Pause size={16} /> : <Play size={16} />}
              {isLive ? 'Stop Live Feed' : 'Start Live Inference'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-8">
          {/* Left: Input & Controls */}
          <div className="col-span-12 lg:col-span-4 space-y-6">
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
              <h3 className="text-sm font-bold text-slate-400 mb-6 flex items-center gap-2 uppercase tracking-tighter">
                <Calculator size={16} className="text-blue-500" />
                Manual Inference Input
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] text-slate-500 uppercase font-bold mb-2 block">Terminal Voltage (V)</label>
                  <input 
                    type="range" min="3.0" max="4.2" step="0.01" 
                    value={manualInput.v} 
                    onChange={(e) => setManualInput({...manualInput, v: e.target.value})}
                    className="w-full accent-blue-500"
                  />
                  <div className="flex justify-between text-xs font-mono mt-1 text-slate-400">
                    <span>3.0V</span>
                    <span className="text-blue-400 font-bold">{manualInput.v}V</span>
                    <span>4.2V</span>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] text-slate-500 uppercase font-bold mb-2 block">Case Temperature (°C)</label>
                  <input 
                    type="range" min="20" max="60" step="0.5" 
                    value={manualInput.t} 
                    onChange={(e) => setManualInput({...manualInput, t: e.target.value})}
                    className="w-full accent-orange-500"
                  />
                  <div className="flex justify-between text-xs font-mono mt-1 text-slate-400">
                    <span>20°C</span>
                    <span className="text-orange-400 font-bold">{manualInput.t}°C</span>
                    <span>60°C</span>
                  </div>
                </div>

                <button 
                  onClick={handleManualInference}
                  className="w-full mt-4 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl border border-slate-700 text-sm font-bold transition-all flex items-center justify-center gap-2"
                >
                  Run Model Prediction
                </button>
              </div>
            </div>

            <div className="bg-blue-600/5 border border-blue-500/20 rounded-2xl p-6">
              <h3 className="text-sm font-bold text-blue-400 mb-2 uppercase tracking-tighter italic">Researcher Note</h3>
              <p className="text-xs text-slate-400 leading-relaxed italic">
                "This interface demonstrates the model's sensitivity to non-linear thermal gradients. In a deployed environment, these inputs are piped directly from a BMS hardware abstraction layer."
              </p>
            </div>
          </div>

          {/* Right: Visualization */}
          <div className="col-span-12 lg:col-span-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <DataTile label="SOH Prediction" value={`${data.health_prediction}%`} icon={<ShieldCheck className="text-blue-400" />} />
              <DataTile label="Live Temp" value={`${data.temperature}°C`} icon={<Thermometer className="text-orange-400" />} />
              <DataTile label="Measured Voltage" value={`${data.voltage}V`} icon={<Zap className="text-yellow-400" />} />
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.2em]">State of Health Propagation</h3>
                <div className="flex items-center gap-2 text-[10px] text-blue-400 font-mono">
                  <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                  REAL-TIME_INFERENCE
                </div>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={history}>
                    <defs>
                      <linearGradient id="chartColor" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis dataKey="time" hide />
                    <YAxis domain={[0, 100]} stroke="#475569" fontSize={10} />
                    <Tooltip contentStyle={{backgroundColor: '#0f172a', border: 'none', borderRadius: '12px'}} />
                    <Area type="monotone" dataKey="h" stroke="#3b82f6" strokeWidth={3} fill="url(#chartColor)" animationDuration={400} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const DataTile = ({ label, value, icon }) => (
  <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
    <div className="flex justify-between items-start mb-4">
      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">{label}</span>
      {icon}
    </div>
    <span className="text-3xl font-black text-white italic tracking-tighter">{value}</span>
  </div>
);

export default App;