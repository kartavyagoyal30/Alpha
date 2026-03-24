// import React, { useState } from "react";
// import { exercises } from "../../utils/exercisesData";
// import ExerciseCard from "../../components/workout/ExerciseCard";
// import WorkoutPlanner from "../../components/workout/WorkoutPlanner";
// import ExerciseAlternatives from "../../components/workout/ExerciseAlternatives";

// const WorkoutPage = () => {
//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [selectedExercise, setSelectedExercise] = useState(null);

//   const categories = ["All", ...new Set(exercises.map((e) => e.category))];

//   const filtered = selectedCategory === "All"
//     ? exercises
//     : exercises.filter((e) => e.category === selectedCategory);

//   return (
//     <div className="p-6 text-white">
//       <h2 className="text-2xl font-bold mb-6">🏋️‍♀️ Workout Library & Planner</h2>

//       {/* Category Filter */}
//       <div className="flex flex-wrap gap-3 mb-6">
//         {categories.map((cat) => (
//           <button
//             key={cat}
//             onClick={() => setSelectedCategory(cat)}
//             className={`px-4 py-2 rounded-full text-sm border ${
//               selectedCategory === cat
//                 ? "bg-emerald-500 text-white border-emerald-500"
//                 : "border-gray-600 text-gray-300 hover:bg-gray-700"
//             }`}
//           >
//             {cat}
//           </button>
//         ))}
//       </div>

//       {/* Exercise Grid */}
//       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
//         {filtered.map((ex) => (
//           <ExerciseCard key={ex.id} exercise={ex} onSelect={setSelectedExercise} />
//         ))}
//       </div>

//       {/* Planner & Alternatives */}
//       <WorkoutPlanner selectedExercise={selectedExercise} />
//       <ExerciseAlternatives exercise={selectedExercise} />
//     </div>
//   );
// };

// export default WorkoutPage;


// import React, { useState, useEffect } from "react";
// import { exercises } from "../../utils/exercisesData";
// import ExerciseCard from "../../components/workout/ExerciseCard";
// import WorkoutPlanner from "../../components/workout/WorkoutPlanner";
// import ExerciseAlternatives from "../../components/workout/ExerciseAlternatives";
// import { LuDumbbell, LuListFilter, LuLayoutGrid, LuActivity } from "react-icons/lu";

// const WorkoutPage = () => {
//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [selectedExercise, setSelectedExercise] = useState(null);
//   const [isSupersetMode, setIsSupersetMode] = useState(false);

//   // Dynamic Categories
//   const categories = ["All", ...new Set(exercises.map((e) => e.category))];

//   const filtered = selectedCategory === "All"
//     ? exercises
//     : exercises.filter((e) => e.category === selectedCategory);

//   // Auto-scroll to planner when an exercise is selected
//   useEffect(() => {
//     if (selectedExercise) {
//       window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
//     }
//   }, [selectedExercise]);

//   return (
//     <div className="bg-neutral-950 min-h-screen p-8 text-white font-sans animate-in fade-in duration-500">
      
//       {/* 01. HEADER: Combat Routine Terminal */}
//       <header className="mb-10 border-b border-white/5 pb-6 flex justify-between items-end">
//         <div>
//           <h2 className="text-4xl font-black italic uppercase tracking-tighter flex items-center gap-3">
//             <LuDumbbell className="text-rose-600" /> Combat_Routines
//           </h2>
//           <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mt-2">
//             Unit_23 // Jaipur_Sector // Exercise_Archive
//           </p>
//         </div>
        
//         <div className="flex gap-4">
//            <button 
//              onClick={() => setIsSupersetMode(!isSupersetMode)}
//              className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest border transition-all italic ${
//                isSupersetMode ? "bg-rose-600 border-rose-600 text-white" : "border-white/10 text-white/40 hover:border-white/20"
//              }`}
//            >
//              {isSupersetMode ? "Superset_Active" : "Standard_Mode"}
//            </button>
//         </div>
//       </header>

//       {/* 02. CATEGORY FILTERS */}
//       <div className="flex items-center gap-4 mb-8 overflow-x-auto pb-4 scrollbar-hide">
//         <LuListFilter className="text-rose-600 shrink-0" size={18} />
//         <div className="flex gap-2">
//           {categories.map((cat) => (
//             <button
//               key={cat}
//               onClick={() => setSelectedCategory(cat)}
//               className={`px-5 py-2 text-[10px] font-black uppercase tracking-widest transition-all italic border whitespace-nowrap ${
//                 selectedCategory === cat
//                   ? "bg-white text-black border-white"
//                   : "bg-transparent border-white/10 text-white/40 hover:border-white/20"
//               }`}
//             >
//               {cat}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* 03. EXERCISE SELECTION GRID */}
//       <section className="mb-12">
//         <div className="flex items-center gap-2 mb-6 opacity-30">
//             <LuLayoutGrid size={14} />
//             <h3 className="text-[10px] font-black uppercase tracking-[0.3em]">Available_Modules</h3>
//         </div>
        
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
//           {filtered.map((ex) => (
//             <ExerciseCard 
//               key={ex.id} 
//               exercise={ex} 
//               onSelect={setSelectedExercise}
//               isActive={selectedExercise?.id === ex.id} 
//             />
//           ))}
//         </div>
//       </section>

//       {/* 04. DYNAMIC PLANNER & ALTERNATIVES  */}
//       {selectedExercise && (
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12 pt-12 border-t border-white/5 animate-in slide-in-from-bottom-8 duration-700">
          
//           <div className="lg:col-span-2">
//             <div className="flex items-center gap-2 mb-6 text-rose-600">
//                 <LuActivity size={18} />
//                 <h3 className="text-sm font-black uppercase tracking-[0.2em]">Active_Planner</h3>
//             </div>
//             <WorkoutPlanner 
//               selectedExercise={selectedExercise} 
//               isSuperset={isSupersetMode} // Custom logic for arm supersets
//             />
//           </div>

//           <div className="bg-neutral-900/50 border border-white/5 p-6 h-fit">
//             <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-6">Alternative_Archives</h3>
//             <ExerciseAlternatives exercise={selectedExercise} />
//           </div>
          
//         </div>
//       )}

//       {/* SYSTEM STATUS FOOTER */}
//       <footer className="mt-20 pt-8 border-t border-white/5 opacity-10 flex justify-between items-center">
//         <p className="text-[8px] font-black text-white uppercase tracking-[0.5em]">AlphaFit_Exercise_Library // Node_Jaipur</p>
//         <div className="w-2 h-2 bg-rose-600 rounded-full animate-pulse" />
//       </footer>
//     </div>
//   );
// };

// export default WorkoutPage;

// import React from "react";

// const WorkoutDashboard = ({ workout }) => {
//   if (!workout) return <div>Loading...</div>;

//   return (
//     <div className="space-y-6">

//       {/* Weekly Summary */}
//       <div className="grid grid-cols-2 gap-6">
//         <StatCard label="Weekly Volume" value={`${workout.weeklyVolume} kg`} />
//         <StatCard label="Weekly Sessions" value={workout.weeklySessions} />
//       </div>

//       {/* Streak */}
//       <StatCard label="Workout Streak 🔥" value={`${workout.streak} days`} />

//       {/* Recent PRs */}
//       <div className="bg-gray-800 p-4 rounded-xl">
//         <h2 className="text-lg font-semibold mb-3">Recent PRs</h2>
//         {workout.recentPRs.length === 0 ? (
//           <p>No PRs yet</p>
//         ) : (
//           workout.recentPRs.map((pr) => (
//             <div key={pr._id} className="flex justify-between py-1">
//               <span>{pr.exercise}</span>
//               <span>{pr.weight} kg</span>
//             </div>
//           ))
//         )}
//       </div>

//       {/* Exercise Progress */}
//       <div className="bg-gray-800 p-4 rounded-xl">
//         <h2 className="text-lg font-semibold mb-3">Top Exercises</h2>
//         {workout.exerciseProgress.map((ex) => (
//           <div key={ex._id} className="flex justify-between py-1">
//             <span>{ex._id}</span>
//             <span>{ex.maxWeight} kg</span>
//           </div>
//         ))}
//       </div>

//     </div>
//   );
// };

// const StatCard = ({ label, value }) => (
//   <div className="bg-gray-800 p-4 rounded-xl">
//     <p className="text-sm text-gray-400">{label}</p>
//     <p className="text-xl font-bold">{value}</p>
//   </div>
// );

// export default WorkoutDashboard;

import React from "react";

const toTitleCase = (str = "") =>
  str.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1));

export default function WorkoutDashboard({ workout }) {
  if (!workout) {
    return (
      <div className="h-40 flex items-center justify-center text-white/40">
        Loading workout analytics...
      </div>
    );
  }

  const {
    weeklyVolume = 0,
    weeklySessions = 0,
    streak = 0,
    recentPRs = [],
    exerciseProgress = []
  } = workout;

  return (
    <div className="space-y-8">

      {/* ===================== */}
      {/* 1️⃣ Weekly Overview */}
      {/* ===================== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          label="Weekly Volume"
          value={`${weeklyVolume.toLocaleString()} kg`}
        />
        <StatCard
          label="Weekly Sessions"
          value={weeklySessions}
        />
        <StatCard
          label="Workout Streak 🔥"
          value={`${streak} days`}
          highlight={streak > 0}
        />
      </div>

      {/* ===================== */}
      {/* 2️⃣ Recent PRs */}
      {/* ===================== */}
      <div className="bg-neutral-900 border border-white/5 p-6 rounded-2xl">
        <h2 className="text-lg font-bold mb-4 uppercase tracking-wide text-white/80">
          Recent PRs
        </h2>

        {recentPRs.length === 0 ? (
          <p className="text-white/30 text-sm">
            No personal records yet.
          </p>
        ) : (
          <div className="space-y-2">
            {recentPRs.map((pr) => (
              <div
                key={pr._id}
                className="flex justify-between items-center border-b border-white/5 pb-2"
              >
                <span className="font-medium">
                  {toTitleCase(pr.exercise)}
                </span>
                <span className="text-rose-500 font-bold">
                  {pr.weight} kg
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ===================== */}
      {/* 3️⃣ Top Exercises */}
      {/* ===================== */}
      <div className="bg-neutral-900 border border-white/5 p-6 rounded-2xl">
        <h2 className="text-lg font-bold mb-4 uppercase tracking-wide text-white/80">
          Top Exercises (Last 30 Days)
        </h2>

        {exerciseProgress.length === 0 ? (
          <p className="text-white/30 text-sm">
            No logged exercises yet.
          </p>
        ) : (
          <div className="space-y-2">
            {exerciseProgress.map((ex) => (
              <div
                key={ex._id}
                className="flex justify-between items-center border-b border-white/5 pb-2"
              >
                <span className="font-medium">
                  {toTitleCase(ex._id)}
                </span>
                <div className="text-right">
                  <p className="text-rose-500 font-bold">
                    {ex.maxWeight} kg
                  </p>
                  <p className="text-xs text-white/40">
                    {ex.totalVolume.toLocaleString()} kg volume
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

function StatCard({ label, value, highlight }) {
  return (
    <div
      className={`p-6 rounded-2xl border ${
        highlight
          ? "border-rose-600 bg-rose-600/10"
          : "border-white/5 bg-neutral-900"
      }`}
    >
      <p className="text-xs uppercase tracking-widest text-white/40">
        {label}
      </p>
      <p className="text-3xl font-extrabold mt-2">
        {value}
      </p>
    </div>
  );
}