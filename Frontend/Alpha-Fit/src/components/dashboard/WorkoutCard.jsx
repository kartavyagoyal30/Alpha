// import React, { useEffect, useState } from "react";
// import { LuDumbbell } from "react-icons/lu";
// import { Link } from "react-router-dom";

// const WorkoutCard = () => {
//   const [workout, setWorkout] = useState(null);

//   useEffect(() => {
//     const loadWorkout = async () => {
//       setWorkout({
//         title: "Upper Body Strength",
//         durationMin: 45,
//         focus: "Chest/Back",
//         scheduledAt: "6:30 PM",
//       });
//     };
//     loadWorkout();
//   }, []);

//   return (
//     <div className="bg-gray-800/50 border border-gray-700 rounded-2xl shadow-lg p-6">
//       <div className="flex items-center justify-between">
//         <h3 className="font-semibold text-lg">Today's Workout</h3>
//         <Link to="/user/workouts" className="text-sm text-blue-400 hover:underline">
//           View Schedule
//         </Link>
//       </div>

//       {workout ? (
//         <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-center">
//           <div className="rounded-lg bg-gray-800 p-4">
//             <p className="text-xs text-gray-400">Title</p>
//             <p className="font-medium mt-1">{workout.title}</p>
//           </div>
//           <div className="rounded-lg bg-gray-800 p-4">
//             <p className="text-xs text-gray-400">Focus</p>
//             <p className="font-medium mt-1">{workout.focus}</p>
//           </div>
//           <div className="rounded-lg bg-gray-800 p-4">
//             <p className="text-xs text-gray-400">Duration</p>
//             <p className="font-medium mt-1">{workout.durationMin} min</p>
//           </div>
//           <div className="rounded-lg bg-gray-800 p-4">
//             <p className="text-xs text-gray-400">Scheduled</p>
//             <p className="font-medium mt-1">{workout.scheduledAt}</p>
//           </div>
//         </div>
//       ) : (
//         <p className="text-sm text-gray-400 mt-4">No workout scheduled for today.</p>
//       )}

//       <div className="mt-5">
//         <button className="inline-flex items-center gap-2 px-6 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 text-white font-semibold shadow-lg hover:scale-105 transition-transform">
//           <LuDumbbell /> Start Workout
//         </button>
//       </div>
//     </div>
//   );
// };

// export default WorkoutCard;
    

import React, { useEffect, useState } from "react";
import { LuDumbbell, LuClock, LuTarget, LuActivity } from "react-icons/lu";
import { Link } from "react-router-dom";

const WorkoutCard = () => {
  const [workout, setWorkout] = useState(null);

  useEffect(() => {
    // Simulated load - eventually link to your C++ logic or backend history
    const loadWorkout = async () => {
      setWorkout({
        title: "Bicep & Tricep Superset", // Tailored to your workout preference
        durationMin: 45,
        focus: "Arms/Strength",
        scheduledAt: "6:30 PM",
      });
    };
    loadWorkout();
  }, []);

  return (
    <div className="bg-neutral-950 border border-white/10 p-8 relative overflow-hidden group font-sans h-full">
      {/* Background UI Grid */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-rose-600/5 blur-[100px] -z-10" />
      
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-4">
        <div>
          <h3 className="text-2xl font-black italic text-white uppercase tracking-tighter flex items-center gap-3">
            <LuActivity className="text-rose-600 animate-pulse" />
            Current_Routine
          </h3>
          <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.4em] mt-2">
            Unit_Status: Ready for Engagement
          </p>
        </div>
        <Link to="/user/workouts" className="text-[10px] font-black text-rose-500 hover:text-white uppercase tracking-widest border border-rose-600/30 px-4 py-2 hover:bg-rose-600 transition-all italic">
          Access Schedule
        </Link>
      </div>

      {workout ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Title Module */}
          <div className="border border-white/5 bg-neutral-900/50 p-6 group hover:border-rose-600/50 transition-colors">
            <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-2 flex items-center gap-2">
              <LuTarget size={12} className="text-rose-600" /> Identifier
            </p>
            <p className="text-xl font-black italic text-white uppercase leading-tight">{workout.title}</p>
          </div>

          {/* Focus Module */}
          <div className="border border-white/5 bg-neutral-900/50 p-6 group hover:border-rose-600/50 transition-colors">
            <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-2 flex items-center gap-2">
              <LuDumbbell size={12} className="text-rose-600" /> Target_Zone
            </p>
            <p className="text-xl font-black italic text-white uppercase leading-tight">{workout.focus}</p>
          </div>

          {/* Duration Module */}
          <div className="border border-white/5 bg-neutral-900/50 p-6 group hover:border-rose-600/50 transition-colors">
            <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-2 flex items-center gap-2">
              <LuClock size={12} className="text-rose-600" /> Time_Window
            </p>
            <p className="text-xl font-black italic text-white uppercase leading-tight">{workout.durationMin} MIN</p>
          </div>

          {/* Schedule Module */}
          <div className="border border-white/5 bg-neutral-900/50 p-6 group hover:border-rose-600/50 transition-colors">
            <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-2 flex items-center gap-2 text-rose-600 animate-pulse">
              ● SYNCED_TIME
            </p>
            <p className="text-xl font-black italic text-white uppercase leading-tight">{workout.scheduledAt}</p>
          </div>
        </div>
      ) : (
        <div className="py-12 border-2 border-dashed border-white/5 text-center">
          <p className="text-xs font-black text-white/20 uppercase tracking-[0.4em]">No Active Routine Detected</p>
        </div>
      )}

      {/* Action Button */}
      <div className="mt-10">
        <button className="group relative inline-flex items-center gap-4 px-10 py-4 bg-white text-black font-black uppercase italic tracking-widest hover:bg-rose-600 hover:text-white transition-all overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-rose-600 group-hover:w-0 transition-all" />
          <LuDumbbell className="text-xl" />
          <span className="text-sm">Initialize Training_Session</span>
        </button>
      </div>
    </div>
  );
};

export default WorkoutCard;