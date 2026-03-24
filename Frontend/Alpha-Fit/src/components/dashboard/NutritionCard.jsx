// import React, { useState } from "react";
// import { LuFlame, LuDumbbell, LuPlus } from "react-icons/lu";

// const StatCard = ({ icon, label, value, unit, color, bg }) => (
//   <div className={`rounded-xl p-4 text-center ${bg}`}>
//     <div className={`mx-auto h-10 w-10 mb-2 flex items-center justify-center ${color}`}>{icon}</div>
//     <p className="text-lg font-bold text-white">
//       {value}
//       <span className="text-sm text-gray-300 ml-1">{unit}</span>
//     </p>
//     <p className="text-xs text-gray-400">{label}</p>
//   </div>
// );

// const NutritionCard = () => {
//   const [meal, setMeal] = useState({ calories: 0, protein: 0, fat: 0, carbs: 0 });

//   const quickAdd = () =>
//     setMeal((m) => ({
//       calories: m.calories + 450,
//       protein: m.protein + 30,
//       fat: m.fat + 12,
//       carbs: m.carbs + 45,
//     }));

//   return (
//     <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-5 flex flex-col">
//       <div className="flex items-center justify-between mb-4">
//         <h3 className="font-semibold">Nutrition</h3>
//         <LuFlame className="text-orange-400" />
//       </div>

//       <div className="grid grid-cols-2 gap-3 mb-4">
//         <StatCard
//           icon={<LuFlame size={16} />}
//           label="Calories"
//           value={meal.calories}
//           unit="kcal"
//           color="text-orange-400"
//           bg="bg-orange-500/10"
//         />
//         <StatCard
//           icon={<LuDumbbell size={16} />}
//           label="Protein"
//           value={meal.protein}
//           unit="g"
//           color="text-emerald-400"
//           bg="bg-emerald-500/10"
//         />
//         <StatCard
//           icon={<div className="font-bold text-xs">F</div>}
//           label="Fat"
//           value={meal.fat}
//           unit="g"
//           color="text-yellow-400"
//           bg="bg-yellow-500/10"
//         />
//         <StatCard
//           icon={<div className="font-bold text-xs">C</div>}
//           label="Carbs"
//           value={meal.carbs}
//           unit="g"
//           color="text-sky-400"
//           bg="bg-sky-500/10"
//         />
//       </div>

//       <button
//         onClick={quickAdd}
//         className="mt-auto flex items-center justify-center gap-2 py-2 rounded-lg bg-gray-700/50 hover:bg-gray-700 text-sm"
//       >
//         <LuPlus /> Quick Add
//       </button>
//     </div>
//   );
// };

// export default NutritionCard;



// import React, { useState, useEffect } from "react";
// import axios from "../../utils/axiosInstance";
// import { LuFlame, LuDumbbell } from "react-icons/lu";

// // ✅ Reusable stat subcard
// const StatCard = ({ icon, label, value, unit, color, bg }) => (
//   <div className={`rounded-xl p-4 text-center ${bg}`}>
//     <div
//       className={`mx-auto h-10 w-10 mb-2 flex items-center justify-center ${color}`}
//     >
//       {icon}
//     </div>
//     <p className="text-lg font-bold text-white">
//       {value}
//       <span className="text-sm text-gray-300 ml-1">{unit}</span>
//     </p>
//     <p className="text-xs text-gray-400">{label}</p>
//   </div>
// );

// const NutritionCard = () => {
//   const [totals, setTotals] = useState({
//     calories: 0,
//     protein: 0,
//     fat: 0,
//     carbs: 0,
//   });
//   const [loading, setLoading] = useState(true);

//   // ✅ Fetch user's nutrition history from backend
//   const fetchNutritionData = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get("http://localhost:8000/api/dashboard", {
//         withCredentials: true, // if using cookies for auth
//       });

//       // Assuming backend returns `nutritionHistory` for the logged-in user
//       const nutritionHistory = res.data?.nutritionHistory || [];

//       // ✅ Compute totals
//       const totalCalories = nutritionHistory.reduce(
//         (sum, n) => sum + (Number(n.calories) || 0),
//         0
//       );
//       const totalProtein = nutritionHistory.reduce(
//         (sum, n) => sum + (Number(n.protein) || 0),
//         0
//       );
//       const totalFat = nutritionHistory.reduce(
//         (sum, n) => sum + (Number(n.fats) || 0),
//         0
//       );
//       const totalCarbs = nutritionHistory.reduce(
//         (sum, n) => sum + (Number(n.carbs) || 0),
//         0
//       );

//       setTotals({
//         calories: totalCalories,
//         protein: totalProtein,
//         fat: totalFat,
//         carbs: totalCarbs,
//       });
//     } catch (error) {
//       console.error("Error fetching nutrition data:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ✅ Fetch when component loads
//   useEffect(() => {
//     fetchNutritionData();
//   }, []);

//   return (
//     <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-5 flex flex-col">
//       <div className="flex items-center justify-between mb-4">
//         <h3 className="font-semibold text-white">Nutrition</h3>
//         <LuFlame className="text-orange-400" />
//       </div>

//       {loading ? (
//         <div className="text-gray-400 text-center py-6">Loading...</div>
//       ) : (
//         <div className="grid grid-cols-2 gap-3 mb-4">
//           <StatCard
//             icon={<LuFlame size={16} />}
//             label="Calories"
//             value={totals.calories.toFixed(0)}
//             unit="kcal"
//             color="text-orange-400"
//             bg="bg-orange-500/10"
//           />
//           <StatCard
//             icon={<LuDumbbell size={16} />}
//             label="Protein"
//             value={totals.protein.toFixed(1)}
//             unit="g"
//             color="text-emerald-400"
//             bg="bg-emerald-500/10"
//           />
//           <StatCard
//             icon={<div className="font-bold text-xs">F</div>}
//             label="Fat"
//             value={totals.fat.toFixed(1)}
//             unit="g"
//             color="text-yellow-400"
//             bg="bg-yellow-500/10"
//           />
//           <StatCard
//             icon={<div className="font-bold text-xs">C</div>}
//             label="Carbs"
//             value={totals.carbs.toFixed(1)}
//             unit="g"
//             color="text-sky-400"
//             bg="bg-sky-500/10"
//           />
//         </div>
//       )}

//       <button
//         onClick={fetchNutritionData}
//         className="mt-auto flex items-center justify-center gap-2 py-2 rounded-lg bg-gray-700/50 hover:bg-gray-700 text-sm text-white"
//       >
//         Refresh Totals
//       </button>
//     </div>
//   );
// };

// export default NutritionCard;


// import React, { useState, useEffect } from "react";
// import axios from "../../utils/axiosInstance";
// import { LuFlame, LuDumbbell, LuRefreshCcw } from "react-icons/lu";

// // ✅ Reusable stat subcard
// const StatCard = ({ icon, label, value, goal, unit, color, bg }) => {
//   const percent = Math.min((value / goal) * 100, 100);
//   return (
//     <div className={`rounded-xl p-4 text-center ${bg} relative`}>
//       <div
//         className={`mx-auto h-10 w-10 mb-2 flex items-center justify-center ${color}`}
//       >
//         {icon}
//       </div>
//       <p className="text-lg font-bold text-white">
//         {value.toFixed(1)}
//         <span className="text-sm text-gray-300 ml-1">{unit}</span>
//       </p>
//       <p className="text-xs text-gray-400">{label}</p>
//       <div className="w-full h-2 bg-gray-700/40 rounded-full mt-2 overflow-hidden">
//         <div
//           className={`h-2 ${color.replace("text-", "bg-")}`}
//           style={{ width: `${percent}%`, transition: "width 0.6s ease" }}
//         />
//       </div>
//       <p className="text-[10px] text-gray-400 mt-1">
//         {value.toFixed(0)} / {goal} {unit}
//       </p>
//     </div>
//   );
// };

// const NutritionCard = () => {
//   const [totals, setTotals] = useState({
//     calories: 0,
//     protein: 0,
//     fat: 0,
//     carbs: 0,
//   });
//   const [loading, setLoading] = useState(true);

//   // 🎯 Daily goals (can be fetched from user settings later)
//   const dailyGoals = {
//     calories: 2000,
//     protein: 150,
//     fat: 70,
//     carbs: 250,
//   };

//   // ✅ Fetch user's nutrition data
//   const fetchNutritionData = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get("http://localhost:8000/api/dashboard", {
//         withCredentials: true,
//       });

//       const nutritionHistory = res.data?.nutritionHistory || [];

//       // Filter entries for today's date only
//       const today = new Date().toLocaleDateString();
//       const todayEntries = nutritionHistory.filter((n) => {
//         const entryDate = new Date(n.date).toLocaleDateString();
//         return entryDate === today;
//       });

//       // Compute totals for today
//       const totalCalories = todayEntries.reduce(
//         (sum, n) => sum + (Number(n.calories) || 0),
//         0
//       );
//       const totalProtein = todayEntries.reduce(
//         (sum, n) => sum + (Number(n.protein) || 0),
//         0
//       );
//       const totalFat = todayEntries.reduce(
//         (sum, n) => sum + (Number(n.fats) || 0),
//         0
//       );
//       const totalCarbs = todayEntries.reduce(
//         (sum, n) => sum + (Number(n.carbs) || 0),
//         0
//       );

//       setTotals({
//         calories: totalCalories,
//         protein: totalProtein,
//         fat: totalFat,
//         carbs: totalCarbs,
//       });

//       localStorage.setItem("lastNutritionUpdate", today);
//       localStorage.setItem("nutritionTotals", JSON.stringify({
//         calories: totalCalories,
//         protein: totalProtein,
//         fat: totalFat,
//         carbs: totalCarbs,
//       }));

//     } catch (error) {
//       console.error("Error fetching nutrition data:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ✅ Reset totals on new day
//   useEffect(() => {
//     const today = new Date().toLocaleDateString();
//     const lastUpdate = localStorage.getItem("lastNutritionUpdate");

//     if (lastUpdate !== today) {
//       // Reset for new day
//       setTotals({
//         calories: 0,
//         protein: 0,
//         fat: 0,
//         carbs: 0,
//       });
//       localStorage.setItem("nutritionTotals", JSON.stringify({
//         calories: 0,
//         protein: 0,
//         fat: 0,
//         carbs: 0,
//       }));
//       localStorage.setItem("lastNutritionUpdate", today);
//     } else {
//       // Load saved totals
//       const saved = JSON.parse(localStorage.getItem("nutritionTotals") || "{}");
//       if (saved.calories !== undefined) setTotals(saved);
//     }

//     fetchNutritionData();
//   }, []);

//   // ✅ Manual reset (optional)
//   const handleReset = () => {
//     setTotals({
//       calories: 0,
//       protein: 0,
//       fat: 0,
//       carbs: 0,
//     });
//     localStorage.setItem("nutritionTotals", JSON.stringify({
//       calories: 0,
//       protein: 0,
//       fat: 0,
//       carbs: 0,
//     }));
//   };

//   return (
//     <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-5 flex flex-col">
//       {/* Header */}
//       <div className="flex items-center justify-between mb-4">
//         <h3 className="font-semibold text-white">Nutrition</h3>
//         <button
//           onClick={fetchNutritionData}
//           className="text-gray-400 hover:text-white transition"
//           title="Refresh"
//         >
//           <LuRefreshCcw size={18} />
//         </button>
//       </div>

//       {/* Content */}
//       {loading ? (
//         <div className="text-gray-400 text-center py-6">Loading...</div>
//       ) : (
//         <div className="grid grid-cols-2 gap-3 mb-4">
//           <StatCard
//             icon={<LuFlame size={16} />}
//             label="Calories"
//             value={totals.calories}
//             goal={dailyGoals.calories}
//             unit="kcal"
//             color="text-orange-400"
//             bg="bg-orange-500/10"
//           />
//           <StatCard
//             icon={<LuDumbbell size={16} />}
//             label="Protein"
//             value={totals.protein}
//             goal={dailyGoals.protein}
//             unit="g"
//             color="text-emerald-400"
//             bg="bg-emerald-500/10"
//           />
//           <StatCard
//             icon={<div className="font-bold text-xs">F</div>}
//             label="Fat"
//             value={totals.fat}
//             goal={dailyGoals.fat}
//             unit="g"
//             color="text-yellow-400"
//             bg="bg-yellow-500/10"
//           />
//           <StatCard
//             icon={<div className="font-bold text-xs">C</div>}
//             label="Carbs"
//             value={totals.carbs}
//             goal={dailyGoals.carbs}
//             unit="g"
//             color="text-sky-400"
//             bg="bg-sky-500/10"
//           />
//         </div>
//       )}

//       {/* Reset Button */}
//       <button
//         onClick={handleReset}
//         className="mt-auto flex items-center justify-center gap-2 py-2 rounded-lg bg-gray-700/50 hover:bg-gray-700 text-sm text-white"
//       >
//         Reset Today
//       </button>
//     </div>
//   );
// };

// export default NutritionCard;


// import React, { useMemo, useState, useEffect } from "react";
// import axios from "../../utils/axiosInstance";
// import { LuFlame, LuDumbbell, LuRefreshCcw, LuActivity, LuChevronRight } from "react-icons/lu";

// // ✅ Reusable Tactical Stat Subcard
// const StatCard = ({ icon, label, value, goal, unit, color }) => {
//   const percent = Math.min((value / goal) * 100, 100);
//   return (
//     <div className="border border-white/5 bg-neutral-900/50 p-4 relative overflow-hidden group">
//       {/* Visual background indicator */}
//       <div 
//         className={`absolute bottom-0 left-0 h-[2px] transition-all duration-1000 ${color.replace("text-", "bg-")}`} 
//         style={{ width: `${percent}%` }}
//       />

//       <div className="flex items-center justify-between mb-3">
//         <div className={`${color} opacity-80 group-hover:scale-110 transition-transform`}>{icon}</div>
//         <span className="text-[8px] font-black text-white/20 uppercase tracking-widest italic">
//           {Math.round(percent)}% Load
//         </span>
//       </div>

//       <div className="text-left">
//         <p className="text-2xl font-black italic text-white leading-none tracking-tighter">
//           {value.toFixed(0)}
//           <span className="text-[10px] not-italic font-bold text-white/30 ml-1 uppercase">{unit}</span>
//         </p>
//         <p className="text-[9px] font-black text-white/40 uppercase tracking-[0.2em] mt-2 italic">{label}</p>
//       </div>

//       <div className="mt-3 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
//         <span className="text-[7px] font-bold text-white/20 tracking-widest">TARGET: {goal} {unit}</span>
//         <LuChevronRight size={8} className="text-white/20" />
//       </div>
//     </div>
//   );
// };

// const NutritionCard = () => {
//   const [totals, setTotals] = useState({ calories: 0, protein: 0, fat: 0, carbs: 0 });
//   const [loading, setLoading] = useState(true);

//   const dailyGoals = { calories: 2000, protein: 150, fat: 70, carbs: 250 };

//   const fetchNutritionData = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get("http://localhost:8000/api/dashboard", { withCredentials: true });
//       const nutritionHistory = res.data?.nutritionHistory || [];

//       const today = new Date().toLocaleDateString();
//       const todayEntries = nutritionHistory.filter((n) => new Date(n.date).toLocaleDateString() === today);

//       const computed = {
//         calories: todayEntries.reduce((sum, n) => sum + (Number(n.calories) || 0), 0),
//         protein: todayEntries.reduce((sum, n) => sum + (Number(n.protein) || 0), 0),
//         fat: todayEntries.reduce((sum, n) => sum + (Number(n.fats) || 0), 0),
//         carbs: todayEntries.reduce((sum, n) => sum + (Number(n.carbs) || 0), 0),
//       };

//       setTotals(computed);
//       localStorage.setItem("lastNutritionUpdate", today);
//       localStorage.setItem("nutritionTotals", JSON.stringify(computed));
//     } catch (error) {
//       console.error("Critical: Data Sync Failure", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     const today = new Date().toLocaleDateString();
//     const lastUpdate = localStorage.getItem("lastNutritionUpdate");

//     if (lastUpdate !== today) {
//       const reset = { calories: 0, protein: 0, fat: 0, carbs: 0 };
//       setTotals(reset);
//       localStorage.setItem("nutritionTotals", JSON.stringify(reset));
//       localStorage.setItem("lastNutritionUpdate", today);
//     } else {
//       const saved = JSON.parse(localStorage.getItem("nutritionTotals") || "{}");
//       if (saved.calories !== undefined) setTotals(saved);
//     }
//     fetchNutritionData();
//   }, []);

//   return (
//     <div className="bg-neutral-950 border border-white/10 p-8 h-full flex flex-col relative font-sans overflow-hidden">
//       {/* Background Decor */}
//       <div className="absolute top-0 right-0 w-40 h-40 bg-rose-600/5 blur-[100px] -z-10" />

//       {/* Header */}
//       <div className="flex items-center justify-between mb-10">
//         <div>
//           <h3 className="text-xl font-black italic text-white uppercase tracking-tighter flex items-center gap-2">
//             <LuActivity className="text-rose-600" size={20} />
//             Bio_Fuel_Analysis
//           </h3>
//           <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.4em] mt-1 italic">
//             STATUS: {loading ? "SYNCING..." : "DIAGNOSTIC_ACTIVE"}
//           </p>
//         </div>
//         <button onClick={fetchNutritionData} className="p-2 border border-white/5 text-white/20 hover:text-rose-500 hover:border-rose-600/50 transition-all">
//           <LuRefreshCcw size={18} className={loading ? "animate-spin" : ""} />
//         </button>
//       </div>

//       {/* Main Grid */}
//       <div className="grid grid-cols-2 gap-4 mb-10 flex-1">
//         <StatCard
//           icon={<LuFlame size={18} />}
//           label="Thermal Energy"
//           value={totals.calories}
//           goal={dailyGoals.calories}
//           unit="kcal"
//           color="text-rose-500"
//         />
//         <StatCard
//           icon={<LuDumbbell size={18} />}
//           label="Muscle Repair"
//           value={totals.protein}
//           goal={dailyGoals.protein}
//           unit="g"
//           color="text-cyan-400"
//         />
//         <StatCard
//           icon={<div className="font-black text-sm italic">FAT</div>}
//           label="Lipid Intake"
//           value={totals.fat}
//           goal={dailyGoals.fat}
//           unit="g"
//           color="text-yellow-500"
//         />
//         <StatCard
//           icon={<div className="font-black text-sm italic">CRB</div>}
//           label="Glycogen Load"
//           value={totals.carbs}
//           goal={dailyGoals.carbs}
//           unit="g"
//           color="text-sky-400"
//         />
//       </div>

//       {/* Terminal Footer */}
//       <div className="mt-auto pt-6 border-t border-white/5 flex gap-4">
//         <button
//           onClick={() => {
//             const reset = { calories: 0, protein: 0, fat: 0, carbs: 0 };
//             setTotals(reset);
//             localStorage.setItem("nutritionTotals", JSON.stringify(reset));
//           }}
//           className="flex-1 py-3 border border-white/5 bg-neutral-900/50 hover:bg-rose-600/10 hover:border-rose-600/50 text-[10px] font-black uppercase tracking-[0.3em] text-white/40 hover:text-rose-500 transition-all italic"
//         >
//           Flush Daily Logs
//         </button>
//       </div>
//     </div>
//   );
// };

// export default NutritionCard;

// import React, { useMemo, useState, useEffect } from "react";
// import axios from "../../utils/axiosInstance";
// import { LuFlame, LuDumbbell, LuRefreshCcw, LuActivity, LuTarget } from "react-icons/lu";

// // ✅ Tactical Stat Subcard with Target Tracking
// const StatCard = ({ icon, label, value, goal, unit, color }) => {
//   const percent = Math.min((value / goal) * 100, 100);
//   const remaining = Math.max(0, goal - value);

//   return (
//     <div className="border border-white/5 bg-neutral-900/50 p-5 relative overflow-hidden group">
//       {/* Dynamic Progress Bar */}
//       <div 
//         className={`absolute bottom-0 left-0 h-[3px] transition-all duration-1000 ${color.replace("text-", "bg-")}`} 
//         style={{ width: `${percent}%` }}
//       />

//       <div className="flex items-center justify-between mb-4">
//         <div className={`${color} opacity-90`}>{icon}</div>
//         <div className="text-right">
//           <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.2em]">Efficiency</p>
//           <p className={`text-xs font-black italic ${percent >= 100 ? 'text-green-500' : 'text-white/60'}`}>
//             {Math.round(percent)}%
//           </p>
//         </div>
//       </div>

//       <div className="space-y-1">
//         <p className="text-3xl font-black italic text-white leading-none tracking-tighter">
//           {value.toFixed(0)}
//           <span className="text-xs not-italic font-bold text-white/20 ml-1 uppercase">{unit}</span>
//         </p>
//         <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] italic">{label}</p>
//       </div>

//       {/* Goal Comparison Data */}
//       <div className="mt-5 pt-3 border-t border-white/5 flex justify-between items-end">
//         <div>
//           <p className="text-[7px] font-black text-white/20 uppercase tracking-widest">Target_Goal</p>
//           <p className="text-[11px] font-bold text-white/60 uppercase italic">{goal} {unit}</p>
//         </div>
//         <div className="text-right">
//           <p className="text-[7px] font-black text-white/20 uppercase tracking-widest">Remaining</p>
//           <p className={`text-[11px] font-bold uppercase italic ${remaining === 0 ? 'text-green-500' : 'text-white/40'}`}>
//             {remaining.toFixed(0)} {unit}
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// const NutritionCard = () => {
//   const [totals, setTotals] = useState({ calories: 0, protein: 0, fat: 0, carbs: 0 });
//   const [loading, setLoading] = useState(true);

//   // Daily goals - can eventually be linked to biometric calculation
//   const dailyGoals = { calories: 2000, protein: 150, fat: 70, carbs: 250 };

//   const fetchNutritionData = async () => {
//     try {
//       setLoading(true);
//       // Data retrieval for the dashboard from the Jaipur-based server environment
//       const res = await axios.get("http://localhost:8000/api/dashboard", { withCredentials: true });
//       const nutritionHistory = res.data?.nutritionHistory || [];

//       const today = new Date().toLocaleDateString();
//       const todayEntries = nutritionHistory.filter((n) => new Date(n.date).toLocaleDateString() === today);

//       const computed = {
//         calories: todayEntries.reduce((sum, n) => sum + (Number(n.calories) || 0), 0),
//         protein: todayEntries.reduce((sum, n) => sum + (Number(n.protein) || 0), 0),
//         fat: todayEntries.reduce((sum, n) => sum + (Number(n.fats) || 0), 0),
//         carbs: todayEntries.reduce((sum, n) => sum + (Number(n.carbs) || 0), 0),
//       };

//       setTotals(computed);
//       localStorage.setItem("nutritionTotals", JSON.stringify(computed));
//     } catch (error) {
//       console.error("Diagnostic Error: Logic failure in nutrition sync.", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchNutritionData();
//   }, []);

//   return (
//     <div className="bg-neutral-950 border border-white/10 p-8 h-full flex flex-col relative font-sans">
//       {/* Header */}
//       <div className="flex items-center justify-between mb-10">
//         <div>
//           <h3 className="text-xl font-black italic text-white uppercase tracking-tighter flex items-center gap-2">
//             <LuTarget className="text-rose-600" size={20} />
//             Nutritional_Objectives
//           </h3>
//           <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.4em] mt-1 italic">
//             Monitoring Daily Macro Thresholds
//           </p>
//         </div>
//         <button onClick={fetchNutritionData} className="p-2 border border-white/5 text-white/20 hover:text-rose-500 transition-all">
//           <LuRefreshCcw size={18} className={loading ? "animate-spin" : ""} />
//         </button>
//       </div>

//       {/* Main Grid: Data Visualization based on user's physical fitness interests */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
//         <StatCard
//           icon={<LuFlame size={20} />}
//           label="Total Calories"
//           value={totals.calories}
//           goal={dailyGoals.calories}
//           unit="kcal"
//           color="text-rose-500"
//         />
//         <StatCard
//           icon={<LuDumbbell size={20} />}
//           label="Protein Intake"
//           value={totals.protein}
//           goal={dailyGoals.protein}
//           unit="g"
//           color="text-cyan-400"
//         />
//         <StatCard
//           icon={<div className="font-black text-sm italic">FAT</div>}
//           label="Lipid Profile"
//           value={totals.fat}
//           goal={dailyGoals.fat}
//           unit="g"
//           color="text-yellow-500"
//         />
//         <StatCard
//           icon={<div className="font-black text-sm italic">CRB</div>}
//           label="Glycogen Load"
//           value={totals.carbs}
//           goal={dailyGoals.carbs}
//           unit="g"
//           color="text-sky-400"
//         />
//       </div>

//       {/* System Status Footer */}
//       <div className="mt-auto pt-6 border-t border-white/5 text-center">
//         <p className="text-[9px] font-black text-white/20 uppercase tracking-[0.5em]">
//           AlphaFit_BioData_Analyzer // Terminal_Status: {loading ? 'UPDATING' : 'STABLE'}
//         </p>
//       </div>
//     </div>
//   );
// };

// export default NutritionCard;


// import React, { useState, useEffect } from "react";
// import axios from "../../utils/axiosInstance";
// import { LuFlame, LuDumbbell, LuRefreshCcw, LuTarget } from "react-icons/lu";

// // ✅ Simplified & High-Visibility Stat Row
// const StatRow = ({ icon, label, value, goal, unit, color }) => {
//   const percent = Math.min((value / goal) * 100, 100);
//   const remaining = Math.max(0, goal - value);

//   return (
//     <div className="border border-white/5 bg-neutral-900/30 p-4 relative overflow-hidden group flex items-center justify-between">
//       {/* Progress Bar Floor */}
//       <div 
//         className={`absolute bottom-0 left-0 h-[3px] transition-all duration-1000 ${color.replace("text-", "bg-")}`} 
//         style={{ width: `${percent}%` }}
//       />

//       <div className="flex items-center gap-4">
//         <div className={`${color} opacity-90 group-hover:scale-125 transition-transform`}>{icon}</div>
//         <div>
//           {/* Increased font size for value visibility */}
//           <p className="text-xl font-black italic text-white leading-none">
//             {value.toFixed(0)} <span className="text-[10px] opacity-40 uppercase not-italic tracking-widest">{unit}</span>
//           </p>
//           <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mt-1 italic">{label}</p>
//         </div>
//       </div>

//       <div className="text-right">
//         <p className="text-[9px] font-black text-white/20 uppercase tracking-tighter">Goal: {goal}</p>
//         <p className={`text-sm font-black italic mt-1 ${remaining === 0 ? 'text-green-500' : 'text-white/50'}`}>
//           -{remaining.toFixed(0)}
//         </p>
//       </div>
//     </div>
//   );
// };

// const NutritionCard = () => {
//   const [totals, setTotals] = useState({ calories: 0, protein: 0, fat: 0, carbs: 0 });
//   const [loading, setLoading] = useState(true);

//   // Targets based on athletic performance goals
//   const dailyGoals = { calories: 2000, protein: 150, fat: 70, carbs: 250 };

//   const fetchNutritionData = async () => {
//     try {
//       setLoading(true);
//       // Fetching daily log data from the Jaipur-based server environment
//       const res = await axios.get("http://localhost:8000/api/dashboard", { withCredentials: true });
//       const nutritionHistory = res.data?.nutritionHistory || [];

//       const today = new Date().toLocaleDateString();
//       const todayEntries = nutritionHistory.filter((n) => new Date(n.date).toLocaleDateString() === today);

//       const computed = {
//         calories: todayEntries.reduce((sum, n) => sum + (Number(n.calories) || 0), 0),
//         protein: todayEntries.reduce((sum, n) => sum + (Number(n.protein) || 0), 0),
//         fat: todayEntries.reduce((sum, n) => sum + (Number(n.fats) || 0), 0),
//         carbs: todayEntries.reduce((sum, n) => sum + (Number(n.carbs) || 0), 0),
//       };

//       setTotals(computed);
//     } catch (error) {
//       console.error("System Error: Macro sync failed.", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchNutritionData();
//   }, []);

//   return (
//     <div className="bg-neutral-950 border border-white/10 p-8 h-full flex flex-col relative font-sans overflow-hidden">
//       {/* Simplified Header */}
//       <div className="flex items-center justify-between mb-8">
//         <div>
//           <h3 className="text-lg font-black italic text-white uppercase tracking-tighter flex items-center gap-2">
//             <LuTarget className="text-rose-600" size={18} />
//             Daily Fuel
//           </h3>
//         </div>
//         <button onClick={fetchNutritionData} className="text-white/20 hover:text-rose-500 transition-all">
//           <LuRefreshCcw size={18} className={loading ? "animate-spin" : ""} />
//         </button>
//       </div>

//       {/* Main Grid: Simplified Row display for quick data analysis */}
//       <div className="grid grid-cols-1 gap-3 flex-1">
//         <StatRow
//           icon={<LuFlame size={18} />}
//           label="Calories"
//           value={totals.calories}
//           goal={dailyGoals.calories}
//           unit="kcal"
//           color="text-rose-500"
//         />
//         <StatRow
//           icon={<LuDumbbell size={18} />}
//           label="Protein"
//           value={totals.protein}
//           goal={dailyGoals.protein}
//           unit="g"
//           color="text-cyan-400"
//         />
//         <StatRow
//           icon={<div className="font-black text-xs italic">FAT</div>}
//           label="Fats"
//           value={totals.fat}
//           goal={dailyGoals.fat}
//           unit="g"
//           color="text-yellow-500"
//         />
//         <StatRow
//           icon={<div className="font-black text-xs italic">CRB</div>}
//           label="Carbs"
//           value={totals.carbs}
//           goal={dailyGoals.carbs}
//           unit="g"
//           color="text-sky-400"
//         />
//       </div>

//       {/* System Status Footnote */}
//       <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center opacity-30">
//         <p className="text-[8px] font-black text-white/50 uppercase tracking-[0.4em]">Unit_23_Sync</p>
//         <div className="h-1 w-12 bg-white/10 rounded-full overflow-hidden">
//            <div className="h-full bg-rose-600 w-1/3 animate-infinite-scroll" />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default NutritionCard;


// import React, { useState, useEffect } from "react";
// import axios from "../../utils/axiosInstance";
// import { LuFlame, LuDumbbell, LuRefreshCcw, LuTarget } from "react-icons/lu";

// // StatRow with Fixed Progress Line Logic
// const StatRow = ({ icon, label, value, goal, unit, color }) => {
//   // Ensure we are working with numbers to prevent NaN width
//   const numericValue = Number(value) || 0;
//   const numericGoal = Number(goal) || 1; 
//   const percent = Math.min((numericValue / numericGoal) * 100, 100);
//   const remaining = Math.max(0, numericGoal - numericValue);

//   // Robust color mapping: replace fails if Tailwind hasn't pre-compiled the specific bg- class
//   const getBarColor = (textColor) => {
//     if (textColor.includes("rose")) return "bg-rose-600 shadow-[0_0_10px_rgba(225,29,72,0.5)]";
//     if (textColor.includes("cyan")) return "bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]";
//     if (textColor.includes("yellow")) return "bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]";
//     if (textColor.includes("sky")) return "bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.5)]";
//     return "bg-white";
//   };

//   return (
//     <div className="border border-white/5 bg-neutral-900/30 p-4 relative overflow-hidden group flex items-center justify-between transition-all hover:bg-neutral-900/50">
//       {/* 🛠️ FIXED: Progress Bar Line */}
//       <div 
//         className={`absolute bottom-0 left-0 h-3px transition-all duration-1000 ease-out ${getBarColor(color)}`} 
//         style={{ width: `${percent}%` }}
//       />

//       <div className="flex items-center gap-4 relative z-10">
//         <div className={`${color} opacity-90 group-hover:scale-110 transition-transform`}>{icon}</div>
//         <div>
//           <p className="text-xl font-black italic text-white leading-none">
//             {numericValue.toFixed(0)} <span className="text-[10px] opacity-40 uppercase not-italic tracking-widest">{unit}</span>
//           </p>
//           <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mt-1 italic">{label}</p>
//         </div>
//       </div>

//       <div className="text-right relative z-10">
//         <p className="text-[9px] font-black text-white/20 uppercase tracking-tighter italic">Goal: {goal}</p>
//         <p className={`text-sm font-black italic mt-1 ${remaining === 0 ? 'text-green-500' : 'text-white/50'}`}>
//           {remaining === 0 ? "TARGET_MET" : `-${remaining.toFixed(0)}`}
//         </p>
//       </div>
//     </div>
//   );
// };

// const NutritionCard = ({ nutrition }) => {
//   const [totals, setTotals] = useState({ calories: 0, protein: 0, fat: 0, carbs: 0 });
//   const [loading, setLoading] = useState(true);

//   // Daily targets for athletic performance
//   const dailyGoals = { calories: 2000, protein: 150, fat: 70, carbs: 250 };

//   // const fetchNutritionData = async () => {
//   //   try {
//   //     setLoading(true);
//   //     const res = await axios.get("http://localhost:8000/api/dashboard", { withCredentials: true });
//   //     const nutritionHistory = res.data?.nutritionHistory || [];

//   //     const today = new Date().toLocaleDateString();
//   //     const todayEntries = nutritionHistory.filter((n) => new Date(n.date).toLocaleDateString() === today);

//   //     // 🛠️ DATA SYNC FIX: Handling possible plural/singular naming variations
//   //     const computed = {
//   //       calories: todayEntries.reduce((sum, n) => sum + (Number(n.calories) || 0), 0),
//   //       protein: todayEntries.reduce((sum, n) => sum + (Number(n.protein) || 0), 0),
//   //       fat: todayEntries.reduce((sum, n) => sum + (Number(n.fats) || Number(n.fat) || 0), 0),
//   //       carbs: todayEntries.reduce((sum, n) => sum + (Number(n.carbs) || Number(n.carbohydrates) || 0), 0),
//   //     };

//   //     setTotals(computed);
//   //   } catch (error) {
//   //     console.error("Critical: Macro sync failure.", error);
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };

//   const fetchNutritionData = async () => {
//   try {
//     setLoading(true);

//     const res = await axios.get("/dashboard");

//     const today = res.data?.data?.today || {
//       totalCalories: 0,
//       totalProtein: 0,
//       totalCarbs: 0,
//       totalFats: 0,
//     };

//     setTotals({
//       calories: today.totalCalories,
//       protein: today.totalProtein,
//       fat: today.totalFats,
//       carbs: today.totalCarbs,
//     });

//   } catch (error) {
//     console.error("Critical: Macro sync failure.", error);
//   } finally {
//     setLoading(false);
//   }
// };

//   useEffect(() => {
//     fetchNutritionData();
//   }, []);

//   return (
//     <div className="bg-neutral-950 border border-white/10 p-8 h-full flex flex-col relative font-sans overflow-hidden animate-in fade-in duration-700">
//       <div className="flex items-center justify-between mb-8">
//         <div>
//           <h3 className="text-lg font-black italic text-white uppercase tracking-tighter flex items-center gap-2">
//             <LuTarget className="text-rose-600" size={18} />
//             Fuel_Analysis
//           </h3>
//         </div>
//         <button onClick={fetchNutritionData} className="text-white/20 hover:text-rose-500 transition-all">
//           <LuRefreshCcw size={18} className={loading ? "animate-spin" : ""} />
//         </button>
//       </div>

//       <div className="grid grid-cols-1 gap-3 flex-1">
//         <StatRow
//           icon={<LuFlame size={18} />}
//           label="Calories"
//           value={totals.calories}
//           goal={dailyGoals.calories}
//           unit="kcal"
//           color="text-rose-500"
//         />
//         <StatRow
//           icon={<LuDumbbell size={18} />}
//           label="Protein"
//           value={totals.protein}
//           goal={dailyGoals.protein}
//           unit="g"
//           color="text-cyan-400"
//         />
//         <StatRow
//           icon={<div className="font-black text-[9px] italic border border-white/10 px-1">FAT</div>}
//           label="Fats"
//           value={totals.fat}
//           goal={dailyGoals.fat}
//           unit="g"
//           color="text-yellow-500"
//         />
//         <StatRow
//           icon={<div className="font-black text-[9px] italic border border-white/10 px-1">CRB</div>}
//           label="Carbs"
//           value={totals.carbs}
//           goal={dailyGoals.carbs}
//           unit="g"
//           color="text-sky-400"
//         />
//       </div>

//       <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center opacity-30">
//         <p className="text-[8px] font-black text-white/50 uppercase tracking-[0.4em]">Unit_23_Jaipur_Node</p>
//         <div className="flex gap-1">
//             <div className="w-1 h-1 bg-rose-600 rounded-full animate-pulse" />
//             <div className="w-1 h-1 bg-rose-600 rounded-full animate-pulse delay-75" />
//             <div className="w-1 h-1 bg-rose-600 rounded-full animate-pulse delay-150" />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default NutritionCard;

import React from "react";
import { LuFlame, LuDumbbell, LuTarget } from "react-icons/lu";

/* ===============================
   STAT ROW COMPONENT
=============================== */
const StatRow = ({ icon, label, value, goal, unit, color }) => {
  const numericValue = Number(value) || 0;
  const numericGoal = Number(goal) || 1;
  const percent = Math.min((numericValue / numericGoal) * 100, 100);
  const remaining = Math.max(0, numericGoal - numericValue);

  const getBarColor = (textColor) => {
    if (textColor.includes("rose")) return "bg-rose-600 shadow-[0_0_10px_rgba(225,29,72,0.5)]";
    if (textColor.includes("cyan")) return "bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]";
    if (textColor.includes("yellow")) return "bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]";
    if (textColor.includes("sky")) return "bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.5)]";
    return "bg-white";
  };

  return (
    <div className="border border-white/5 bg-neutral-900/30 p-4 relative overflow-hidden flex items-center justify-between transition-all hover:bg-neutral-900/50">

      {/* Progress Bar */}
      <div
        className={`absolute bottom-0 left-0 h-[3px] transition-all duration-1000 ease-out ${getBarColor(color)}`}
        style={{ width: `${percent}%` }}
      />

      <div className="flex items-center gap-4 relative z-10">
        <div className={color}>{icon}</div>
        <div>
          <p className="text-xl font-black italic text-white leading-none">
            {numericValue.toFixed(0)}{" "}
            <span className="text-[10px] opacity-40 uppercase tracking-widest">
              {unit}
            </span>
          </p>
          <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mt-1 italic">
            {label}
          </p>
        </div>
      </div>

      <div className="text-right relative z-10">
        <p className="text-[9px] font-black text-white/20 uppercase tracking-tighter italic">
          Goal: {goal}
        </p>
        <p
          className={`text-sm font-black italic mt-1 ${remaining === 0 ? "text-green-500" : "text-white/50"
            }`}
        >
          {remaining === 0 ? "TARGET_MET" : `-${remaining.toFixed(0)}`}
        </p>
      </div>
    </div>
  );
};

/* ===============================
   MAIN NUTRITION CARD
=============================== */

const NutritionCard = ({ nutrition }) => {
  const dailyGoals = {
    calories: 2000,
    protein: 150,
    fat: 70,
    carbs: 250,
  };

  const totals = {
    calories: nutrition?.todayCalories || 0,
    protein: nutrition?.todayProtein || 0,
    fat: nutrition?.todayFat || 0,
    carbs: nutrition?.todayCarbs || 0,
  };

  return (
    <div className="bg-neutral-950 border border-white/10 p-8 h-full flex flex-col relative font-sans overflow-hidden animate-in fade-in duration-700">

      <div className="mb-8">
        <h3 className="text-lg font-black italic text-white uppercase tracking-tighter flex items-center gap-2">
          <LuTarget className="text-rose-600" size={18} />
          Fuel_Analysis
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-3 flex-1">
        <StatRow
          icon={<LuFlame size={18} />}
          label="Calories"
          value={totals.calories}
          goal={dailyGoals.calories}
          unit="kcal"
          color="text-rose-500"
        />

        <StatRow
          icon={<LuDumbbell size={18} />}
          label="Protein"
          value={totals.protein}
          goal={dailyGoals.protein}
          unit="g"
          color="text-cyan-400"
        />

        <StatRow
          icon={<div className="font-black text-[9px] italic border border-white/10 px-1">FAT</div>}
          label="Fats"
          value={totals.fat}
          goal={dailyGoals.fat}
          unit="g"
          color="text-yellow-500"
        />

        <StatRow
          icon={<div className="font-black text-[9px] italic border border-white/10 px-1">CRB</div>}
          label="Carbs"
          value={totals.carbs}
          goal={dailyGoals.carbs}
          unit="g"
          color="text-sky-400"
        />
      </div>

      <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center opacity-30">
        <p className="text-[8px] font-black text-white/50 uppercase tracking-[0.4em]">
          Unit_23_Jaipur_Node
        </p>
        <div className="flex gap-1">
          <div className="w-1 h-1 bg-rose-600 rounded-full animate-pulse" />
          <div className="w-1 h-1 bg-rose-600 rounded-full animate-pulse delay-75" />
          <div className="w-1 h-1 bg-rose-600 rounded-full animate-pulse delay-150" />
        </div>
      </div>
    </div>
  );
};

export default NutritionCard;