// import React, { useState, useEffect } from "react";
// import { LuTrophy, LuFlame, LuCalendar, LuZap, LuBadgeCheck, LuTarget } from "react-icons/lu";

// export default function GamifiedPage() {
//   const [challenges, setChallenges] = useState([
//     {
//       id: 1,
//       title: "Push-Up Beast Mode 💪",
//       description: "Complete 500 push-ups this week to earn 200 XP.",
//       goal: 500,
//       progress: 280,
//       points: 200,
//       startDate: "2025-10-25",
//       endDate: "2025-11-01",
//       type: "strength",
//     },
//     {
//       id: 2,
//       title: "Hydration Hero 💧",
//       description: "Drink 2L of water every day for 7 days straight.",
//       goal: 7,
//       progress: 5,
//       points: 100,
//       startDate: "2025-10-27",
//       endDate: "2025-11-03",
//       type: "consistency",
//     },
//     {
//       id: 3,
//       title: "Cardio Crusher 🏃‍♂️",
//       description: "Run a total of 15 km this week to boost endurance.",
//       goal: 15,
//       progress: 10,
//       points: 300,
//       startDate: "2025-10-28",
//       endDate: "2025-11-04",
//       type: "endurance",
//     },
//   ]);

//   const [xp, setXp] = useState(1200);
//   const [level, setLevel] = useState(1);

//   // Level up when XP threshold reached
//   useEffect(() => {
//     setLevel(Math.floor(xp / 1000) + 1);
//   }, [xp]);

//   const completeChallenge = (id) => {
//     setChallenges((prev) =>
//       prev.map((ch) =>
//         ch.id === id
//           ? { ...ch, progress: ch.goal }
//           : ch
//       )
//     );
//     const completedChallenge = challenges.find((ch) => ch.id === id);
//     if (completedChallenge) {
//       setXp((prev) => prev + completedChallenge.points);
//     }
//   };

//   const progressPercentage = (progress, goal) => Math.min((progress / goal) * 100, 100);

//   return (
//     <div className="bg-gray-900 text-white min-h-screen p-6 space-y-10 animate-fadeIn">
//       {/* Header Section */}
//       <header className="flex flex-col md:flex-row justify-between items-center bg-gray-800/50 border border-gray-700 rounded-2xl p-6 shadow-lg">
//         <div>
//           <h2 className="text-3xl font-bold text-white flex items-center gap-2">
//             <LuTrophy className="text-yellow-400" /> Fitness Challenges
//           </h2>
//           <p className="text-gray-400 mt-1">Stay consistent. Earn rewards. Level up.</p>
//         </div>
//         <div className="flex items-center gap-6 mt-4 md:mt-0">
//           <div className="text-center">
//             <p className="text-gray-400 text-sm">Level</p>
//             <p className="text-2xl font-bold text-teal-400">{level}</p>
//           </div>
//           <div className="text-center">
//             <p className="text-gray-400 text-sm">XP</p>
//             <p className="text-2xl font-bold text-orange-400">{xp}</p>
//           </div>
//         </div>
//       </header>

//       {/* Active Challenges */}
//       <section>
//         <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
//           <LuFlame className="text-red-400" /> Active Challenges
//         </h3>

//         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//           {challenges.map((ch) => {
//             const percent = progressPercentage(ch.progress, ch.goal);
//             const isComplete = percent >= 100;

//             return (
//               <div
//                 key={ch.id}
//                 className={`p-5 rounded-2xl border shadow-lg transition-all duration-300
//                   ${isComplete ? "border-emerald-500 bg-emerald-900/20" : "border-gray-700 bg-gray-800/50"}
//                   hover:border-blue-500`}
//               >
//                 <div className="flex justify-between items-start mb-3">
//                   <h4 className="text-lg font-bold">{ch.title}</h4>
//                   {isComplete ? (
//                     <LuBadgeCheck className="text-emerald-400 text-2xl" />
//                   ) : (
//                     <LuTarget className="text-sky-400 text-2xl" />
//                   )}
//                 </div>

//                 <p className="text-gray-400 text-sm mb-3">{ch.description}</p>

//                 {/* Progress Bar */}
//                 <div className="w-full bg-gray-700/40 h-2 rounded-full mb-2 overflow-hidden">
//                   <div
//                     className={`h-2 transition-all duration-500 ${
//                       isComplete ? "bg-emerald-500" : "bg-blue-500"
//                     }`}
//                     style={{ width: `${percent}%` }}
//                   ></div>
//                 </div>

//                 <p className="text-xs text-gray-400 mb-3">
//                   {ch.progress}/{ch.goal} completed • {ch.points} XP
//                 </p>

//                 {/* Challenge Dates */}
//                 <div className="flex justify-between text-xs text-gray-500 mb-4">
//                   <span className="flex items-center gap-1">
//                     <LuCalendar size={14} /> {ch.startDate}
//                   </span>
//                   <span className="flex items-center gap-1">
//                     <LuCalendar size={14} /> {ch.endDate}
//                   </span>
//                 </div>

//                 {/* Button */}
//                 <button
//                   disabled={isComplete}
//                   onClick={() => completeChallenge(ch.id)}
//                   className={`w-full py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
//                     isComplete
//                       ? "bg-emerald-600/30 text-emerald-400 cursor-not-allowed"
//                       : "bg-blue-600 hover:bg-blue-500 text-white"
//                   }`}
//                 >
//                   {isComplete ? "Completed" : "Mark as Complete"}
//                 </button>
//               </div>
//             );
//           })}
//         </div>
//       </section>

//       {/* Weekly Goal Section */}
//       <section className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6 shadow-lg">
//         <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
//           <LuZap className="text-yellow-400" /> Progressive Overload Tracker
//         </h3>
//         <p className="text-gray-400 text-sm mb-4">
//           Track your personal records and continuously challenge your limits.
//         </p>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {[
//             { name: "Bench Press", pr: "85kg", goal: "90kg", color: "text-red-400" },
//             { name: "Squat", pr: "120kg", goal: "130kg", color: "text-yellow-400" },
//             { name: "Deadlift", pr: "150kg", goal: "160kg", color: "text-purple-400" },
//           ].map((lift, i) => (
//             <div
//               key={i}
//               className="p-4 rounded-xl bg-gray-900/60 border border-gray-700 hover:border-blue-500 transition-all duration-300"
//             >
//               <p className="text-gray-400 text-sm mb-1">{lift.name}</p>
//               <p className="text-lg font-bold">
//                 <span className={lift.color}>{lift.pr}</span>{" "}
//                 <span className="text-gray-400 text-sm">/ Goal {lift.goal}</span>
//               </p>
//               <div className="w-full bg-gray-700/40 h-2 mt-2 rounded-full overflow-hidden">
//                 <div
//                   className="h-2 bg-gradient-to-r from-blue-500 to-purple-500"
//                   style={{
//                     width: `${Math.min(
//                       (parseInt(lift.pr) / parseInt(lift.goal)) * 100,
//                       100
//                     )}%`,
//                   }}
//                 ></div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// }


// import React, { useState, useEffect } from "react";
// import { 
//   LuTrophy, LuFlame, LuCalendar, LuZap, 
//   LuBadgeCheck, LuTarget, LuTrendingUp, LuDumbbell 
// } from "react-icons/lu";
// import toast from "react-hot-toast";

// export default function GamifiedPage() {
//   // 1. DYNAMIC STATE MANAGEMENT
//   const [challenges, setChallenges] = useState([
//     {
//       id: 1,
//       title: "Push-Up Beast Mode 💪",
//       description: "Complete 500 push-ups this week.",
//       goal: 500,
//       progress: 280,
//       points: 200,
//       type: "strength",
//       status: "active"
//     },
//     {
//       id: 2,
//       title: "Arm Day Domination 🔥",
//       description: "Perform 10 heavy Bicep/Tricep supersets.",
//       goal: 10,
//       progress: 4,
//       points: 150,
//       type: "strength",
//       status: "active"
//     },
//     {
//       id: 3,
//       title: "Hydration Protocol 💧",
//       description: "Drink 3L of water daily for 7 days.",
//       goal: 7,
//       progress: 5,
//       points: 100,
//       type: "consistency",
//       status: "active"
//     }
//   ]);

//   const [xp, setXp] = useState(() => Number(localStorage.getItem("user_xp")) || 1200);
//   const [level, setLevel] = useState(1);

//   // 2. PERSISTENCE & LEVEL LOGIC
//   useEffect(() => {
//     localStorage.setItem("user_xp", xp);
//     setLevel(Math.floor(xp / 1000) + 1);
//   }, [xp]);

//   // 3. DYNAMIC PROGRESS HANDLER
//   const updateProgress = (id) => {
//     setChallenges((prev) =>
//       prev.map((ch) => {
//         if (ch.id === id && ch.progress < ch.goal) {
//           const newProgress = ch.progress + 1;
          
//           // Trigger reward if goal reached
//           if (newProgress === ch.goal) {
//             setXp((prevXp) => prevXp + ch.points);
//             toast.success(`CHALLENGE COMPLETE: +${ch.points} XP`, {
//                 style: { background: '#000', color: '#e11d48', border: '1px solid #e11d48' }
//             });
//           }
//           return { ...ch, progress: newProgress };
//         }
//         return ch;
//       })
//     );
//   };

//   const calculatePercent = (progress, goal) => Math.min((progress / goal) * 100, 100);

//   return (
//     <div className="bg-neutral-950 text-white min-h-screen p-8 space-y-10 font-sans animate-in fade-in duration-500">
      
//       {/* CADET STATUS HEADER */}
//       <header className="bg-neutral-900 border border-white/5 p-8 flex flex-col md:flex-row justify-between items-center relative overflow-hidden">
//         <div className="absolute top-0 right-0 w-64 h-64 bg-rose-600/5 blur-[100px] -z-0" />
        
//         <div className="z-10">
//           <h2 className="text-4xl font-black italic uppercase text-white flex items-center gap-3">
//             <LuTrophy className="text-rose-600" /> Elite_Challenges
//           </h2>
//           <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mt-2">
//             Unit_23 // Jaipur_Sector // Authorized
//           </p>
//         </div>

//         <div className="flex gap-12 mt-6 md:mt-0 z-10 border-l border-white/10 pl-12">
//           <div className="text-center">
//             <p className="text-[10px] font-black text-rose-600 uppercase tracking-widest">Level</p>
//             <p className="text-4xl font-black italic text-white">{level}</p>
//           </div>
//           <div className="text-center">
//             <p className="text-[10px] font-black text-rose-600 uppercase tracking-widest">Global_XP</p>
//             <p className="text-4xl font-black italic text-white">{xp}</p>
//           </div>
//         </div>
//       </header>

//       {/* CHALLENGE FEED */}
//       <section>
//         <h3 className="text-[12px] font-black uppercase tracking-[0.3em] text-white/40 mb-6 flex items-center gap-2">
//           <LuFlame className="text-rose-600 animate-pulse" /> Active_Protocols
//         </h3>

//         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//           {challenges.map((ch) => {
//             const percent = calculatePercent(ch.progress, ch.goal);
//             const isComplete = percent >= 100;

//             return (
//               <div
//                 key={ch.id}
//                 className={`p-6 border transition-all duration-500 relative group
//                   ${isComplete ? "border-emerald-500/50 bg-emerald-500/5" : "border-white/5 bg-neutral-900/50"}
//                   hover:border-rose-600/50`}
//               >
//                 <div className="flex justify-between items-start mb-4">
//                   <h4 className="text-sm font-black italic uppercase tracking-tight">{ch.title}</h4>
//                   {isComplete ? <LuBadgeCheck className="text-emerald-500" /> : <LuTarget className="text-rose-600" />}
//                 </div>

//                 <p className="text-[11px] text-white/40 leading-relaxed mb-6 h-8">{ch.description}</p>

//                 {/* PROGRESS BAR  */}
//                 <div className="w-full bg-white/5 h-1 mb-2 overflow-hidden">
//                   <div
//                     className={`h-full transition-all duration-1000 ease-out ${isComplete ? "bg-emerald-500" : "bg-rose-600"}`}
//                     style={{ width: `${percent}%` }}
//                   ></div>
//                 </div>

//                 <div className="flex justify-between items-center mb-6">
//                    <p className="text-[10px] font-black italic text-white/20">
//                     {ch.progress} / {ch.goal} UNITS
//                   </p>
//                   <p className="text-[10px] font-black text-rose-600">+{ch.points} XP</p>
//                 </div>

//                 <button
//                   disabled={isComplete}
//                   onClick={() => updateProgress(ch.id)}
//                   className={`w-full py-3 text-[10px] font-black uppercase tracking-[0.2em] transition-all
//                     ${isComplete 
//                       ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 cursor-not-allowed" 
//                       : "bg-white/5 hover:bg-rose-600 text-white border border-white/10 hover:border-rose-600 italic"}
//                   `}
//                 >
//                   {isComplete ? "Protocol_Success" : "Update_Progress"}
//                 </button>
//               </div>
//             );
//           })}
//         </div>
//       </section>

//       {/* OVERLOAD TRACKER */}
//       <section className="bg-neutral-900 border border-white/5 p-8 relative overflow-hidden">
//         <div className="flex items-center gap-3 mb-8">
//             <LuTrendingUp className="text-rose-600" />
//             <h3 className="text-sm font-black uppercase tracking-[0.3em]">Overload_Archive</h3>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {[
//             { name: "Bicep Curl PR", pr: "20kg", goal: "25kg", icon: <LuDumbbell /> },
//             { name: "Tricep Pushdown", pr: "45kg", goal: "50kg", icon: <LuZap /> },
//             { name: "Bench Press", pr: "85kg", goal: "90kg", icon: <LuTarget /> },
//           ].map((lift, i) => (
//             <div key={i} className="space-y-4">
//               <div className="flex justify-between items-end">
//                 <p className="text-[10px] font-black text-white/30 uppercase tracking-widest flex items-center gap-2">
//                     {lift.icon} {lift.name}
//                 </p>
//                 <p className="text-xs font-black italic text-rose-600">{lift.pr} <span className="text-white/20 not-italic">/ {lift.goal}</span></p>
//               </div>
//               <div className="w-full bg-white/5 h-1 overflow-hidden">
//                 <div
//                   className="h-full bg-white/20 group-hover:bg-rose-600 transition-all duration-1000"
//                   style={{ width: `${(parseInt(lift.pr) / parseInt(lift.goal)) * 100}%` }}
//                 ></div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import {
  LuTrophy,
  LuFlame,
  LuBadgeCheck,
  LuTarget,
} from "react-icons/lu";
import toast from "react-hot-toast";
import axiosInstance from "../../utils/axiosInstance";

export default function ChallengesPage() {
  const [challenges, setChallenges] = useState([]);
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(1);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState("daily");

  /* ---------------- FETCH CHALLENGES ---------------- */

  const fetchChallenges = async () => {
    try {
      const res = await axiosInstance.get("/challenges");

      setChallenges(res.data.challenges);
      setXp(res.data.xp);
      setLevel(res.data.level);
    } catch (error) {
      toast.error("Failed to load challenges");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChallenges();
  }, []);

  /* ---------------- UPDATE PROGRESS ---------------- */

  const updateProgress = async (challengeId) => {
    try {
      await axiosInstance.post("/challenges/progress", {
        challengeId,
        increment: 1,
      });

      toast.success("Progress Updated");
      fetchChallenges(); // refresh state
    } catch (error) {
      toast.error("Update failed");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center text-white">
        Loading Challenges...
      </div>
    );
  }

  return (
    <div className="bg-neutral-950 text-white min-h-screen p-8 space-y-10">

      {/* HEADER */}
      <header className="bg-neutral-900 border border-white/5 p-8 flex justify-between items-center">
        <h2 className="text-3xl font-black flex items-center gap-3">
          <LuTrophy className="text-rose-600" /> Challenges
        </h2>

        <div className="flex gap-10">
          <div>
            <p className="text-xs text-rose-600 uppercase">Level</p>
            <p className="text-3xl font-black">{level}</p>
          </div>
          <div>
            <p className="text-xs text-rose-600 uppercase">XP</p>
            <p className="text-3xl font-black">{xp}</p>
          </div>
        </div>
      </header>

      {/* CHALLENGES */}
      <section>
        <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center mb-6 gap-4 border-b border-white/5 pb-4">
          <h3 className="text-sm font-black uppercase text-white/40 flex items-center gap-2 tracking-[0.2em] italic">
            <LuFlame className="text-rose-600 animate-pulse" /> Active_Protocols
          </h3>

          <div className="flex gap-2">
            {["daily", "weekly", "monthly"].map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all italic border ${
                  selectedPeriod === period
                    ? "bg-rose-600 text-white border-rose-600 shadow-[0_0_15px_rgba(225,29,72,0.3)]"
                    : "bg-transparent text-white/40 border-white/10 hover:border-white/20"
                }`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {challenges
            .filter((item) => item.challenge && (item.challenge.period || "daily") === selectedPeriod)
            .sort((a, b) => (a.challenge?.order || 0) - (b.challenge?.order || 0))
            .map((item) => {
            const ch = item.challenge;
            const percent = Math.min(
              (item.progress / ch.goal) * 100,
              100
            );
            const isComplete = item.status === "completed";

            return (
              <div
                key={item._id}
                className={`p-6 border ${
                  isComplete
                    ? "border-emerald-500/50 bg-emerald-500/5"
                    : "border-white/5 bg-neutral-900/50"
                }`}
              >
                <div className="flex justify-between mb-4">
                  <h4 className="font-black text-sm uppercase">
                    {ch.title}
                  </h4>
                  {isComplete ? (
                    <LuBadgeCheck className="text-emerald-500" />
                  ) : (
                    <LuTarget className="text-rose-600" />
                  )}
                </div>

                <p className="text-xs text-white/40 mb-4">
                  {ch.description}
                </p>

                {/* PROGRESS BAR */}
                <div className="w-full bg-white/5 h-1 mb-2">
                  <div
                    className={`h-full ${
                      isComplete
                        ? "bg-emerald-500"
                        : "bg-rose-600"
                    }`}
                    style={{ width: `${percent}%` }}
                  />
                </div>

                <div className="flex justify-between text-xs mb-4">
                  <span>
                    {item.progress} / {ch.goal}
                  </span>
                  <span className="text-rose-600">
                    +{ch.points} XP
                  </span>
                </div>

                <button
                  disabled={isComplete}
                  onClick={() =>
                    updateProgress(ch._id)
                  }
                  className={`w-full py-2 text-xs uppercase font-bold ${
                    isComplete
                      ? "bg-emerald-500/10 text-emerald-500 cursor-not-allowed"
                      : "bg-white/5 hover:bg-rose-600"
                  }`}
                >
                  {isComplete ? "Completed" : "Update Progress"}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}