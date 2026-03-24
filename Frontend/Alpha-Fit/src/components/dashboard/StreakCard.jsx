// import React, { useMemo, useState } from "react";
// import { LuX } from "react-icons/lu";

// const CircleProgress = ({ percent, size = 60, stroke = 6, color }) => {
//   const r = (size - stroke) / 2;
//   const c = 2 * Math.PI * r;
//   const dash = c - (percent / 100) * c;
//   return (
//     <svg width={size} height={size}>
//       <circle cx={size / 2} cy={size / 2} r={r} stroke="#2d3748" strokeWidth={stroke} fill="none" />
//       <circle
//         cx={size / 2}
//         cy={size / 2}
//         r={r}
//         stroke={color}
//         strokeWidth={stroke}
//         strokeLinecap="round"
//         strokeDasharray={c}
//         strokeDashoffset={dash}
//         transform={`rotate(-90 ${size / 2} ${size / 2})`}
//       />
//     </svg>
//   );
// };

// const StreakCard = () => {
//   const [showStreak, setShowStreak] = useState(false);
//   const [days, setDays] = useState([
//     { d: "Mon", done: true },
//     { d: "Tue", done: true },
//     { d: "Wed", done: false },
//     { d: "Thu", done: false },
//     { d: "Fri", done: false },
//     { d: "Sat", done: false },
//     { d: "Sun", done: false },
//   ]);

//   const streak = useMemo(() => days.filter((d) => d.done).length, [days]);

//   const toggleDay = (idx) =>
//     setDays((arr) => arr.map((d, i) => (i === idx ? { ...d, done: !d.done } : d)));

//   return (
//     <div className="relative bg-gray-800/50 border border-gray-700 rounded-2xl p-6 flex justify-center items-center">
//       {!showStreak ? (
//         <div
//           onClick={() => setShowStreak(true)}
//           className="text-center cursor-pointer transition-all duration-300"
//         >
//           <p className="text-gray-400 text-sm">Current Streak</p>
//           <p className="text-7xl font-bold text-teal-400 my-2">{streak}</p>
//           <p className="text-xl text-white">Day{streak !== 1 && "s"}</p>
//           <span className="mt-4 inline-block text-sm text-blue-400 hover:underline">
//             View Streak
//           </span>
//         </div>
//       ) : (
//         <div className="relative w-64 h-64">
//           {days.map((day, idx) => {
//             const angle = (idx / days.length) * 360 - 90;
//             return (
//               <div
//                 key={idx}
//                 className="absolute top-1/2 left-1/2"
//                 style={{
//                   transform: `rotate(${angle}deg) translate(100px) rotate(${-angle}deg)`,
//                 }}
//               >
//                 <div
//                   onClick={() => toggleDay(idx)}
//                   className="cursor-pointer text-center"
//                 >
//                   <CircleProgress
//                     percent={day.done ? 100 : 5}
//                     color={day.done ? "#10b981" : "#4b5563"}
//                   />
//                   <span
//                     className={`block text-sm font-bold mt-1 ${
//                       day.done ? "text-emerald-400" : "text-gray-400"
//                     }`}
//                   >
//                     {day.d}
//                   </span>
//                 </div>
//               </div>
//             );
//           })}
//           <button
//             onClick={() => setShowStreak(false)}
//             className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-900 rounded-full p-2 hover:bg-gray-700"
//           >
//             <LuX />
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default StreakCard;


// import React, { useEffect, useState } from "react";
// import { motion } from "framer-motion";

// const CircleProgress = ({ percent, size = 120, stroke = 8, color }) => {
//   const r = (size - stroke) / 2;
//   const c = 2 * Math.PI * r;
//   const dash = c - (percent / 100) * c;

//   return (
//     <svg width={size} height={size} className="transform -rotate-90">
//       <circle
//         cx={size / 2}
//         cy={size / 2}
//         r={r}
//         stroke="#2d3748"
//         strokeWidth={stroke}
//         fill="none"
//       />
//       <motion.circle
//         cx={size / 2}
//         cy={size / 2}
//         r={r}
//         stroke={color}
//         strokeWidth={stroke}
//         strokeLinecap="round"
//         strokeDasharray={c}
//         strokeDashoffset={dash}
//         initial={{ strokeDashoffset: c }}
//         animate={{ strokeDashoffset: dash }}
//         transition={{ duration: 0.8 }}
//       />
//     </svg>
//   );
// };

// const StreakCard = ({ todayWorkoutPercent = 0 }) => {
//   const [streak, setStreak] = useState(() => {
//     // Load previous streak from localStorage (optional)
//     return parseInt(localStorage.getItem("user_streak")) || 0;
//   });
//   const [lastUpdated, setLastUpdated] = useState(
//     localStorage.getItem("last_streak_update")
//   );

//   const today = new Date().toDateString();

//   useEffect(() => {
//     // Only update once per day
//     if (lastUpdated === today) return;

//     if (todayWorkoutPercent >= 50) {
//       setStreak((prev) => {
//         const newStreak = prev + 1;
//         localStorage.setItem("user_streak", newStreak);
//         localStorage.setItem("last_streak_update", today);
//         return newStreak;
//       });
//     } else {
//       setStreak(0);
//       localStorage.setItem("user_streak", 0);
//       localStorage.setItem("last_streak_update", today);
//     }
//   }, [todayWorkoutPercent, lastUpdated, today]);

//   const progress = Math.min((todayWorkoutPercent / 100) * 100, 100);

//   return (
//     <div className="relative bg-gradient-to-br from-gray-800/60 to-gray-900 border border-gray-700 rounded-2xl p-6 flex flex-col items-center justify-center shadow-lg hover:shadow-emerald-500/10 transition-all duration-300">
//       <div className="relative flex items-center justify-center">
//         <CircleProgress
//           percent={progress}
//           color={todayWorkoutPercent >= 50 ? "#10b981" : "#ef4444"}
//         />
//         <div className="absolute text-center">
//           <p className="text-gray-400 text-sm">Workout</p>
//           <p
//             className={`text-3xl font-bold ${
//               todayWorkoutPercent >= 50 ? "text-emerald-400" : "text-red-400"
//             }`}
//           >
//             {todayWorkoutPercent}%
//           </p>
//         </div>
//       </div>

//       <motion.div
//         className="mt-4 text-center"
//         initial={{ opacity: 0, y: 10 }}
//         animate={{ opacity: 1, y: 0 }}
//       >
//         <p className="text-gray-400 text-sm">🔥 Current Streak</p>
//         <motion.p
//           key={streak}
//           initial={{ scale: 0.7, opacity: 0 }}
//           animate={{ scale: 1, opacity: 1 }}
//           transition={{ type: "spring", stiffness: 100 }}
//           className="text-6xl font-bold text-emerald-400 my-2"
//         >
//           {streak}
//         </motion.p>
//         <p className="text-gray-300 text-sm">
//           {streak === 0
//             ? "Start your first streak!"
//             : `Keep going! Infinite potential 🔁`}
//         </p>
//       </motion.div>
//     </div>
//   );
// };

// export default StreakCard;


// import React, { useEffect, useState } from "react";

// const CircleProgress = ({ percent, size = 120, stroke = 8, color }) => {
//   const r = (size - stroke) / 2;
//   const c = 2 * Math.PI * r;
//   const dash = c - (percent / 100) * c;

//   return (
//     <svg
//       width={size}
//       height={size}
//       className="transform -rotate-90 transition-all duration-700"
//     >
//       <circle
//         cx={size / 2}
//         cy={size / 2}
//         r={r}
//         stroke="#2d3748"
//         strokeWidth={stroke}
//         fill="none"
//       />
//       <circle
//         cx={size / 2}
//         cy={size / 2}
//         r={r}
//         stroke={color}
//         strokeWidth={stroke}
//         strokeLinecap="round"
//         strokeDasharray={c}
//         strokeDashoffset={dash}
//         className="transition-all duration-700 ease-in-out"
//       />
//     </svg>
//   );
// };

// const StreakCard = ({ todayWorkoutPercent = 0 }) => {
//   const [streak, setStreak] = useState(() => {
//     return parseInt(localStorage.getItem("user_streak")) || 0;
//   });
//   const [lastUpdated, setLastUpdated] = useState(
//     localStorage.getItem("last_streak_update")
//   );

//   const today = new Date().toDateString();

//   useEffect(() => {
//     if (lastUpdated === today) return;

//     if (todayWorkoutPercent >= 50) {
//       setStreak((prev) => {
//         const newStreak = prev + 1;
//         localStorage.setItem("user_streak", newStreak);
//         localStorage.setItem("last_streak_update", today);
//         return newStreak;
//       });
//     } else {
//       setStreak(0);
//       localStorage.setItem("user_streak", 0);
//       localStorage.setItem("last_streak_update", today);
//     }
//   }, [todayWorkoutPercent, lastUpdated, today]);

//   const progress = Math.min(todayWorkoutPercent, 100);
//   const activeColor = todayWorkoutPercent >= 50 ? "#10b981" : "#ef4444";

//   return (
//     <div className="bg-gradient-to-br from-gray-800/60 to-gray-900 border border-gray-700 rounded-2xl p-6 flex flex-col items-center justify-center shadow-lg hover:shadow-emerald-500/10 transition-all duration-300">
//       {/* Circle Progress */}
//       <div className="relative flex items-center justify-center mb-4">
//         <CircleProgress percent={progress} color={activeColor} />
//         <div className="absolute text-center">
//           <p className="text-gray-400 text-sm">Workout</p>
//           <p
//             className={`text-3xl font-bold transition-colors duration-500 ${
//               todayWorkoutPercent >= 50 ? "text-emerald-400" : "text-red-400"
//             }`}
//           >
//             {todayWorkoutPercent}%
//           </p>
//         </div>
//       </div>

//       {/* Streak Info */}
//       <div className="text-center">
//         <p className="text-gray-400 text-sm">🔥 Current Streak</p>
//         <p className="text-6xl font-bold text-emerald-400 my-2 transition-transform duration-500 transform hover:scale-105">
//           {streak}
//         </p>
//         <p className="text-gray-300 text-sm">
//           {streak === 0
//             ? "Start your first streak!"
//             : "Infinite growth ahead 🔁"}
//         </p>
//       </div>
//     </div>
//   );
// };

// export default StreakCard;


// import React, { useEffect, useState, useMemo } from "react";

// const CircleProgress = ({ percent, size = 100, stroke = 6, color }) => {
//   const r = (size - stroke) / 2;
//   const c = 2 * Math.PI * r;
//   const dash = c - (percent / 100) * c;

//   return (
//     <svg width={size} height={size} className="transform -rotate-90">
//       <circle cx={size / 2} cy={size / 2} r={r} stroke="#171717" strokeWidth={stroke} fill="none" />
//       <circle
//         cx={size / 2} cy={size / 2} r={r}
//         stroke={color} strokeWidth={stroke} strokeLinecap="square"
//         strokeDasharray={c} strokeDashoffset={dash}
//         className="transition-all duration-1000 ease-out"
//       />
//     </svg>
//   );
// };

// const StreakCard = ({ todayWorkoutPercent = 0 }) => {
//   const [streak, setStreak] = useState(() => parseInt(localStorage.getItem("user_streak")) || 0);
//   const today = new Date().toDateString();

//   // Generate last 14 days for the calendar grid
//   const activityLog = useMemo(() => {
//     return Array.from({ length: 14 }).map((_, i) => {
//       const d = new Date();
//       d.setDate(d.getDate() - (13 - i));
//       return {
//         day: d.getDate(),
//         isToday: d.toDateString() === today,
//         // Simulation: Active if part of current streak (in a real app, fetch from DB)
//         active: i > 13 - streak 
//       };
//     });
//   }, [streak, today]);

//   useEffect(() => {
//     const lastUpdated = localStorage.getItem("last_streak_update");
//     if (lastUpdated === today) return;

//     if (todayWorkoutPercent >= 50) {
//       setStreak((prev) => {
//         const newStreak = prev + 1;
//         localStorage.setItem("user_streak", newStreak);
//         localStorage.setItem("last_streak_update", today);
//         return newStreak;
//       });
//     } else if (lastUpdated !== null) {
//       // Only reset if a day was actually missed
//       setStreak(0);
//       localStorage.setItem("user_streak", 0);
//       localStorage.setItem("last_streak_update", today);
//     }
//   }, [todayWorkoutPercent, today]);

//   const activeColor = todayWorkoutPercent >= 50 ? "#e11d48" : "#404040";

//   return (
//     <div className="bg-neutral-950 border border-white/10 p-6 relative overflow-hidden group">
//       {/* Background technical accent */}
//       <div className="absolute top-0 right-0 p-2 opacity-20">
//         <div className="text-[8px] font-black text-white uppercase tracking-widest">Log_0x{streak.toString(16)}</div>
//       </div>

//       <div className="flex flex-col space-y-6">
//         {/* Top Section: BMI & Progress */}
//         <div className="flex items-center justify-between">
//           <div className="relative flex items-center justify-center">
//             <CircleProgress percent={todayWorkoutPercent} color={activeColor} />
//             <div className="absolute text-center">
//               <span className="block text-[8px] font-black text-white/40 uppercase">Output</span>
//               <span className="text-lg font-black italic text-white">{todayWorkoutPercent}%</span>
//             </div>
//           </div>
          
//           <div className="text-right">
//             <p className="text-[10px] font-black text-rose-500 uppercase tracking-widest mb-1">Current Streak</p>
//             <div className="flex items-baseline justify-end gap-1">
//               <span className="text-5xl font-black italic text-white leading-none">{streak}</span>
//               <span className="text-xs font-bold text-white/40 uppercase italic">Days</span>
//             </div>
//           </div>
//         </div>

//         {/* Middle Section: Interactive Calendar Grid */}
//         <div className="space-y-3">
//           <div className="flex justify-between items-center">
//             <span className="text-[9px] font-black text-white/40 uppercase tracking-[0.2em]">Activity Ledger (14D)</span>
//             <span className="h-[1px] flex-1 bg-white/5 mx-4" />
//           </div>
          
//           <div className="grid grid-cols-7 gap-2">
//             {activityLog.map((item, i) => (
//               <div key={i} className="flex flex-col items-center gap-1">
//                 <div 
//                   className={`w-full aspect-square border ${
//                     item.active 
//                       ? "bg-rose-600 border-rose-500 shadow-[0_0_8px_rgba(225,29,72,0.4)]" 
//                       : item.isToday ? "border-rose-600/50 bg-rose-600/5" : "border-white/5 bg-white/5"
//                   } transition-all duration-500`}
//                 />
//                 <span className={`text-[7px] font-bold ${item.isToday ? "text-rose-500" : "text-white/20"}`}>
//                   {item.day}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Footer: System Status */}
//         <div className="pt-2 border-t border-white/5">
//           <p className="text-[8px] font-black text-white/30 uppercase tracking-widest italic">
//             {streak === 0 
//               ? "> INITIATE MOVEMENT TO START LOG" 
//               : `> STREAK STABILIZED. CONTINUITY AT ${Math.min(streak * 7, 100)}%`}
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default StreakCard;

import React, { useState, useMemo, useEffect } from "react";
import { LuFlame, LuChevronLeft, LuChevronRight } from "react-icons/lu";

const StreakCard = ({ todayWorkoutPercent = 0 }) => {
  const [streak, setStreak] = useState(() => parseInt(localStorage.getItem("user_streak")) || 0);
  const [viewDate, setViewDate] = useState(new Date()); 
  const now = new Date();
  const todayStr = now.toDateString();

  const changeMonth = (offset) => {
    setViewDate(prev => new Date(prev.getFullYear(), prev.getMonth() + offset, 1));
  };

  const calendarDays = useMemo(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const startOfMonth = new Date(year, month, 1);
    const endOfMonth = new Date(year, month + 1, 0);
    
    const days = [];
    const startPadding = (startOfMonth.getDay() + 6) % 7;
    for (let i = 0; i < startPadding; i++) days.push({ padding: true });

    for (let d = 1; d <= endOfMonth.getDate(); d++) {
      const currentIterDate = new Date(year, month, d);
      const isToday = currentIterDate.toDateString() === todayStr;
      const diffInDays = Math.floor((now - currentIterDate) / (1000 * 60 * 60 * 24));
      const isCompleted = diffInDays > 0 && diffInDays <= streak;

      days.push({
        date: d,
        isToday,
        completed: isCompleted || (isToday && todayWorkoutPercent >= 50)
      });
    }
    return days;
  }, [viewDate, streak, todayWorkoutPercent, todayStr]);

  useEffect(() => {
    const lastUpdated = localStorage.getItem("last_streak_update");
    if (lastUpdated === todayStr) return;

    if (todayWorkoutPercent >= 50) {
      setStreak((prev) => {
        const newStreak = prev + 1;
        localStorage.setItem("user_streak", newStreak);
        localStorage.setItem("last_streak_update", todayStr);
        return newStreak;
      });
    } else if (lastUpdated !== null) {
      setStreak(0);
      localStorage.setItem("user_streak", 0);
      localStorage.setItem("last_streak_update", todayStr);
    }
  }, [todayWorkoutPercent, todayStr]);

  return (
    <div className="bg-neutral-950 border border-white/10 p-8 relative overflow-hidden group font-sans h-full">
      {/* HEADER: LARGER TEXT & BETTER NAVIGATION */}
      <div className="flex justify-between items-center mb-10">
        <div className="flex items-baseline gap-3">
          <span className="text-xl font-black uppercase text-white tracking-widest border-b-4 border-rose-600 pb-1">
            {viewDate.toLocaleString('default', { month: 'long' })}
          </span>
          <span className="text-sm font-black uppercase text-white/40 tracking-widest">
            {viewDate.getFullYear()}
          </span>
        </div>
        
        <div className="flex gap-3">
          <button onClick={() => changeMonth(-1)} className="p-2 hover:bg-white/10 border border-white/5 transition-colors text-white/60 hover:text-rose-500">
            <LuChevronLeft size={20} />
          </button>
          <button onClick={() => setViewDate(new Date())} className="px-4 text-[10px] font-black uppercase border border-white/5 hover:text-rose-500 text-white/40">
            Current
          </button>
          <button onClick={() => changeMonth(1)} className="p-2 hover:bg-white/10 border border-white/5 transition-colors text-white/60 hover:text-rose-500">
            <LuChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* WEEKDAY LABELS - BIGGER & CLEARER */}
      <div className="grid grid-cols-7 gap-2 mb-6">
        {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((d, i) => (
          <span key={i} className="text-[10px] font-black text-white/30 text-center tracking-widest">{d}</span>
        ))}
      </div>

      {/* DYNAMIC GRID - LARGER CELLS */}
      <div className="grid grid-cols-7 gap-3">
        {calendarDays.map((item, i) => (
          <div key={i} className="aspect-square relative flex items-center justify-center">
            {!item.padding && (
              <>
                <div className={`absolute inset-0 border-2 transition-all duration-300 ${
                  item.completed 
                    ? "bg-rose-600/20 border-rose-600 shadow-[0_0_15px_rgba(225,29,72,0.2)]" 
                    : item.isToday ? "border-white/60 bg-white/10" : "border-white/5 bg-neutral-900/40"
                }`} />
                
                <span className={`relative z-10 text-sm font-black tracking-tighter ${
                  item.completed ? "text-rose-500" : item.isToday ? "text-white scale-110" : "text-white/30"
                }`}>
                  {item.date}
                </span>

                {item.completed && (
                  <LuFlame className="absolute -top-2 -right-2 text-rose-500 text-sm drop-shadow-[0_0_5px_rgba(225,29,72,0.9)] animate-pulse" />
                )}
              </>
            )}
          </div>
        ))}
      </div>

      {/* DATA FOOTER - HIGH IMPACT DISPLAY */}
      <div className="mt-12 pt-6 border-t border-white/10 flex justify-between items-end">
        <div>
          <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.4em] mb-2">Continuity Protocol</p>
          <div className="flex items-baseline gap-2">
            <span className="text-6xl font-black italic text-white leading-none tracking-tighter">{streak}</span>
            <span className="text-xl font-black text-rose-600 uppercase italic">Days</span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.4em] mb-2">Daily Yield</p>
          <p className={`text-3xl font-black italic leading-none ${todayWorkoutPercent >= 50 ? "text-green-500" : "text-rose-500"}`}>
            {todayWorkoutPercent}%
          </p>
        </div>
      </div>
    </div>
  );
};

export default StreakCard;