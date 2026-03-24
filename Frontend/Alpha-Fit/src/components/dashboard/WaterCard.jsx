// import React, { useMemo, useState, useEffect } from "react";
// import { LuDroplet, LuSettings, LuRotateCcw } from "react-icons/lu";

// const CircleProgress = ({ percent, size = 80, stroke = 8 }) => {
//   const r = (size - stroke) / 2;
//   const c = 2 * Math.PI * r;
//   const dash = c - (percent / 100) * c;
//   return (
//     <svg width={size} height={size}>
//       <circle
//         cx={size / 2}
//         cy={size / 2}
//         r={r}
//         stroke="rgba(59,130,246,0.2)"
//         strokeWidth={stroke}
//         fill="none"
//       />
//       <circle
//         cx={size / 2}
//         cy={size / 2}
//         r={r}
//         stroke="#3b82f6"
//         strokeWidth={stroke}
//         strokeDasharray={c}
//         strokeDashoffset={dash}
//         strokeLinecap="round"
//         transform={`rotate(-90 ${size / 2} ${size / 2})`}
//       />
//     </svg>
//   );
// };

// const WaterCard = () => {
//   const [goal, setGoal] = useState(3500);
//   const [water, setWater] = useState(0);
//   const [tempGoal, setTempGoal] = useState(goal);
//   const [showSettings, setShowSettings] = useState(false);

//   useEffect(() => {
//     const saved = localStorage.getItem("waterMl");
//     if (saved) setWater(Number(saved));
//   }, []);

//   useEffect(() => {
//     localStorage.setItem("waterMl", water);
//   }, [water]);

//   const pct = useMemo(() => Math.min(100, Math.round((water / goal) * 100)), [water, goal]);

//   return (
//     <div className="relative bg-gray-800/50 border border-gray-700 rounded-2xl p-5">
//       <div className="flex items-center justify-between mb-4">
//         <h3 className="font-semibold">Water Intake</h3>
//         <div className="flex gap-2">
//           <button onClick={() => setShowSettings(!showSettings)}>
//             <LuSettings className="text-blue-400" />
//           </button>
//           <LuDroplet className="text-blue-400" />
//         </div>
//       </div>

//       {showSettings && (
//         <div className="mb-4 bg-gray-700/50 p-3 rounded-lg">
//           <p className="text-xs text-gray-400 mb-2">Daily Goal (ml)</p>
//           <input
//             type="number"
//             value={tempGoal}
//             onChange={(e) => setTempGoal(Number(e.target.value))}
//             className="w-full p-2 bg-gray-800 rounded text-sm"
//             min="500"
//             step="250"
//           />
//           <div className="flex gap-2 mt-2">
//             <button
//               onClick={() => {
//                 setGoal(tempGoal);
//                 setShowSettings(false);
//               }}
//               className="flex-1 bg-blue-600 hover:bg-blue-500 px-3 py-1 text-xs rounded"
//             >
//               Save
//             </button>
//             <button
//               onClick={() => {
//                 setGoal(3500);
//                 setTempGoal(3500);
//                 setShowSettings(false);
//               }}
//               className="bg-gray-600 hover:bg-gray-500 px-3 py-1 rounded text-xs"
//             >
//               <LuRotateCcw size={12} />
//             </button>
//           </div>
//         </div>
//       )}

//       <div className="flex items-center gap-4">
//         <div className="relative">
//           <CircleProgress percent={pct} />
//           <div className="absolute inset-0 flex items-center justify-center font-bold text-lg">
//             {pct}%
//           </div>
//         </div>
//         <div className="flex-1">
//           <p className="text-2xl font-bold">
//             {water}
//             <span className="text-sm text-gray-400"> / {goal}ml</span>
//           </p>
//           <div className="mt-2 flex gap-2">
//             {[150, 250, 500].map((amt) => (
//               <button
//                 key={amt}
//                 onClick={() => setWater((v) => Math.max(0, v + amt))}
//                 className="p-2 rounded-full bg-blue-500/20 hover:bg-blue-500/40 text-xs"
//               >
//                 +{amt}
//               </button>
//             ))}
//             <button
//               onClick={() => setWater(0)}
//               className="p-2 rounded-full bg-red-500/20 hover:bg-red-500/40"
//             >
//               <LuRotateCcw size={12} />
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default WaterCard;


import React, { useMemo, useState, useEffect } from "react";
import { LuDroplet, LuSettings, LuRotateCcw, LuPlus } from "react-icons/lu";

const CircleProgress = ({ percent, size = 100, stroke = 8 }) => {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const dash = c - (percent / 100) * c;
  return (
    <svg width={size} height={size} className="transform -rotate-90">
      <circle
        cx={size / 2} cy={size / 2} r={r}
        stroke="#171717" strokeWidth={stroke} fill="none"
      />
      <circle
        cx={size / 2} cy={size / 2} r={r}
        stroke="#3b82f6" strokeWidth={stroke}
        strokeDasharray={c} strokeDashoffset={dash}
        strokeLinecap="square"
        className="transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(59,130,246,0.5)]"
      />
    </svg>
  );
};

const WaterCard = () => {
  const [goal, setGoal] = useState(() => Number(localStorage.getItem("waterGoal")) || 3500);
  const [water, setWater] = useState(0);
  const [tempGoal, setTempGoal] = useState(goal);
  const [showSettings, setShowSettings] = useState(false);

  // Persistence: Load & Save water levels
  useEffect(() => {
    const saved = localStorage.getItem("waterMl");
    const lastSavedDate = localStorage.getItem("waterDate");
    const today = new Date().toDateString();

    // Reset daily at midnight (Jaipur Standard Time)
    if (lastSavedDate !== today) {
      setWater(0);
      localStorage.setItem("waterMl", 0);
      localStorage.setItem("waterDate", today);
    } else if (saved) {
      setWater(Number(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("waterMl", water);
    localStorage.setItem("waterGoal", goal);
  }, [water, goal]);

  const pct = useMemo(() => Math.min(100, Math.round((water / goal) * 100)), [water, goal]);

  return (
    <div className="relative bg-neutral-950 border border-white/10 p-8 overflow-hidden group font-sans h-full">
      {/* Header Area */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-sm font-black uppercase tracking-[0.3em] text-white italic">Hydration_Protocol</h3>
          <p className="text-[9px] font-bold text-blue-500 uppercase tracking-widest mt-1">Status: Fluid Levels {pct < 100 ? 'Low' : 'Optimal'}</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 border border-white/5 text-blue-400 hover:bg-blue-500/10 transition-colors"
          >
            <LuSettings size={18} />
          </button>
          <div className="p-2 border border-white/5 text-blue-400">
            <LuDroplet size={18} className={water > 0 ? "animate-pulse" : ""} />
          </div>
        </div>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div className="mb-8 bg-neutral-900 border border-blue-500/30 p-4 animate-in fade-in slide-in-from-top-4 duration-300">
          <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-3">Target Volume (ML)</p>
          <div className="flex gap-2">
            <input
              type="number"
              value={tempGoal}
              onChange={(e) => setTempGoal(Number(e.target.value))}
              className="flex-1 bg-black border border-white/10 p-3 text-lg font-black italic text-white focus:border-blue-500 outline-none"
              step="250"
            />
            <button
              onClick={() => { setGoal(tempGoal); setShowSettings(false); }}
              className="bg-blue-600 hover:bg-blue-500 px-6 font-black text-[10px] uppercase tracking-widest"
            >
              Update
            </button>
          </div>
        </div>
      )}

      {/* Main Stats Display */}
      <div className="flex flex-col md:flex-row items-center gap-10">
        <div className="relative flex items-center justify-center">
          <CircleProgress percent={pct} size={140} stroke={10} />
          <div className="absolute text-center">
            <p className="text-4xl font-black italic text-white tracking-tighter">{pct}%</p>
            <p className="text-[8px] font-black text-blue-500 uppercase tracking-widest">Cap_Reached</p>
          </div>
        </div>

        <div className="flex-1 w-full">
          <div className="mb-6">
             <div className="flex items-baseline gap-2">
                <span className="text-5xl font-black italic text-white leading-none tracking-tighter">{water}</span>
                <span className="text-xl font-black text-white/20 uppercase italic">/ {goal}ml</span>
             </div>
          </div>

          {/* Liquid Dosage Buttons */}
          <div className="grid grid-cols-4 gap-2">
            {[250, 500, 1000].map((amt) => (
              <button
                key={amt}
                onClick={() => setWater((v) => Math.min(goal * 2, v + amt))}
                className="group relative h-12 bg-neutral-900 border border-white/5 hover:border-blue-500 transition-all flex flex-col items-center justify-center"
              >
                <LuPlus size={10} className="text-blue-500 mb-0.5 group-hover:scale-125 transition-transform" />
                <span className="text-[10px] font-black text-white uppercase">{amt}</span>
              </button>
            ))}
            <button
              onClick={() => setWater(0)}
              className="h-12 bg-neutral-900 border border-white/5 hover:border-red-600 transition-all flex items-center justify-center text-white/20 hover:text-red-500"
            >
              <LuRotateCcw size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Aesthetic Footer */}
      <div className="mt-10 pt-4 border-t border-white/5 flex justify-between items-center opacity-40">
        <span className="text-[8px] font-black uppercase tracking-[0.4em]">Resource_Index: 0xHYD-99</span>
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <div key={i} className={`h-1 w-3 ${i < pct/20 ? 'bg-blue-500' : 'bg-white/10'}`} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default WaterCard;