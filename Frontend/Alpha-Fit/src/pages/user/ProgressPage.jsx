// import React, { useState, useEffect } from "react";
// import {
//   LineChart,
//   Line,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   CartesianGrid,
//   Legend,
//   PieChart,
//   Pie,
//   Cell,
// } from "recharts";

// const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444"];

// // Mock Data (Replace with your real API later)
// const weeklyWorkoutData = [
//   { day: "Mon", workouts: 2 },
//   { day: "Tue", workouts: 1 },
//   { day: "Wed", workouts: 3 },
//   { day: "Thu", workouts: 2 },
//   { day: "Fri", workouts: 1 },
//   { day: "Sat", workouts: 3 },
//   { day: "Sun", workouts: 2 },
// ];

// const nutritionCompletion = [
//   { name: "Consumed", value: 1600 },
//   { name: "Remaining", value: 400 },
// ];

// const exerciseProgress = [
//   { exercise: "Bench Press", start: 40, current: 70 },
//   { exercise: "Squat", start: 60, current: 100 },
//   { exercise: "Deadlift", start: 80, current: 120 },
//   { exercise: "Bicep Curl", start: 10, current: 18 },
// ];

// const prRecords = [
//   { name: "Bench Press", pr: 70 },
//   { name: "Squat", pr: 100 },
//   { name: "Deadlift", pr: 120 },
//   { name: "Overhead Press", pr: 45 },
// ];

// const ProgressPage = () => {
//   const [calorieGoal, setCalorieGoal] = useState(2000);

//   const nutritionPercentage =
//     (nutritionCompletion[0].value / calorieGoal) * 100;

//   return (
//     <div className="p-8 space-y-8">
//       <h2 className="text-3xl font-bold text-white mb-4">📈 Progress Overview</h2>

//       {/* 1️⃣ Weekly Workout Summary */}
//       <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 shadow-lg">
//         <h3 className="text-xl font-semibold text-white mb-3">
//           Weekly Workout Frequency
//         </h3>
//         <ResponsiveContainer width="100%" height={250}>
//           <BarChart data={weeklyWorkoutData}>
//             <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
//             <XAxis dataKey="day" stroke="#9ca3af" />
//             <YAxis stroke="#9ca3af" />
//             <Tooltip />
//             <Bar dataKey="workouts" fill="#10b981" radius={[6, 6, 0, 0]} />
//           </BarChart>
//         </ResponsiveContainer>
//         <p className="text-gray-400 text-sm mt-2">
//           Your most active days: Wednesday & Saturday
//         </p>
//       </div>

//       {/* 2️⃣ Nutrition Completion */}
//       <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 shadow-lg flex flex-col md:flex-row justify-between items-center gap-6">
//         <div>
//           <h3 className="text-xl font-semibold text-white mb-3">
//             Nutrition Completion
//           </h3>
//           <p className="text-gray-300 mb-2">
//             You’ve consumed <span className="text-emerald-400">{nutritionCompletion[0].value} kcal</span> out of your{" "}
//             <span className="text-blue-400">{calorieGoal} kcal goal</span>.
//           </p>
//           <p className="text-sm text-gray-400">
//             {nutritionPercentage.toFixed(1)}% of your daily goal achieved!
//           </p>
//         </div>
//         <ResponsiveContainer width="40%" height={200}>
//           <PieChart>
//             <Pie
//               data={nutritionCompletion}
//               dataKey="value"
//               cx="50%"
//               cy="50%"
//               outerRadius={80}
//               label
//             >
//               {nutritionCompletion.map((entry, index) => (
//                 <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//               ))}
//             </Pie>
//             <Tooltip />
//           </PieChart>
//         </ResponsiveContainer>
//       </div>

//       {/* 3️⃣ Exercise Progress Comparison */}
//       <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 shadow-lg">
//         <h3 className="text-xl font-semibold text-white mb-3">
//           Strength Progress (Start vs Current)
//         </h3>
//         <ResponsiveContainer width="100%" height={300}>
//           <LineChart data={exerciseProgress}>
//             <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
//             <XAxis dataKey="exercise" stroke="#9ca3af" />
//             <YAxis stroke="#9ca3af" />
//             <Tooltip />
//             <Legend />
//             <Line
//               type="monotone"
//               dataKey="start"
//               stroke="#3b82f6"
//               strokeWidth={2}
//               dot={{ r: 4 }}
//             />
//             <Line
//               type="monotone"
//               dataKey="current"
//               stroke="#10b981"
//               strokeWidth={3}
//               dot={{ r: 5 }}
//             />
//           </LineChart>
//         </ResponsiveContainer>
//         <p className="text-gray-400 text-sm mt-2">
//           You’ve improved significantly in strength training!
//         </p>
//       </div>

//       {/* 4️⃣ Personal Records (PR) */}
//       <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 shadow-lg">
//         <h3 className="text-xl font-semibold text-white mb-3">
//           Personal Records (PRs)
//         </h3>
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//           {prRecords.map((record, idx) => (
//             <div
//               key={idx}
//               className="bg-gray-900/60 border border-gray-700 rounded-xl p-4 text-center"
//             >
//               <p className="text-gray-300 text-sm mb-1">{record.name}</p>
//               <p className="text-2xl font-bold text-emerald-400">{record.pr} kg</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProgressPage;




// import React, { useState, useEffect } from "react";
// import axios from "../../utils/axiosInstance";
// import {
//   LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip,
//   ResponsiveContainer, CartesianGrid, Legend, PieChart, Pie, Cell,
// } from "recharts";
// import { LuTrendingUp, LuActivity, LuFlame, LuTrophy } from "react-icons/lu";

// const ROSE_COLORS = ["#e11d48", "#111111", "#262626", "#404040"];

// export default function ProgressPage() {
//   const [dashboardData, setDashboardData] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // 01. DYNAMIC DATA FETCHING
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await axios.get("http://localhost:8000/api/dashboard");
//         setDashboardData(res.data);
//       } catch (error) {
//         console.error("System_Error: Progress data sync failed.", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, []);

//   // 02. NUTRITION CALCULATION
//   const today = new Date().toLocaleDateString();
//   const todayNutrition = dashboardData?.nutritionHistory?.filter(
//     (n) => new Date(n.date).toLocaleDateString() === today
//   ) || [];

//   const totalCalories = todayNutrition.reduce((sum, n) => sum + (n.calories || 0), 0);
//   const calorieGoal = 2000;

//   const nutritionPieData = [
//     { name: "Consumed", value: totalCalories },
//     { name: "Remaining", value: Math.max(0, calorieGoal - totalCalories) },
//   ];

//   // 03. STRENGTH DATA (Derived from Workout History)
//   const armProgress = [
//     { exercise: "Bicep Curl", start: 10, current: dashboardData?.stats?.bicepPR || 18 },
//     { exercise: "Tricep Ext", start: 15, current: dashboardData?.stats?.tricepPR || 25 },
//     { exercise: "Bench Press", start: 40, current: 70 },
//     { exercise: "Squat", start: 60, current: 100 },
//   ];

//   if (loading) return <div className="p-8 text-rose-600 font-black animate-pulse">SYNCING_PROGRESS_ARCHIVE...</div>;

//   return (
//     <div className="bg-neutral-950 p-8 space-y-8 font-sans animate-in fade-in duration-500">

//       {/* HEADER */}
//       <div className="border-b border-white/5 pb-6">
//         <h2 className="text-4xl font-black italic text-white uppercase tracking-tighter flex items-center gap-3">
//           <LuTrendingUp className="text-rose-600" /> Neural_Progress
//         </h2>
//         <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mt-1">
//           Sector_Jaipur // Unit_23 // Performance_Metrics
//         </p>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

//         {/* 1. WEEKLY FREQUENCY */}
//         <div className="bg-neutral-900 border border-white/5 p-6">
//           <h3 className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-6 flex items-center gap-2">
//             <LuActivity size={14} /> Weekly_Workout_Frequency
//           </h3>
//           <ResponsiveContainer width="100%" height={250}>
//             <BarChart data={dashboardData?.weeklyStats || []}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
//               <XAxis dataKey="day" stroke="#ffffff20" fontSize={10} tickLine={false} />
//               <YAxis stroke="#ffffff20" fontSize={10} tickLine={false} />
//               <Tooltip 
//                 contentStyle={{ background: "#111", border: "1px solid #ffffff10", fontSize: "10px" }}
//                 cursor={{ fill: '#ffffff05' }}
//               />
//               <Bar dataKey="workouts" fill="#e11d48" radius={[2, 2, 0, 0]} />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>

//         {/* 2. NUTRITION SYNC */}
//         <div className="bg-neutral-900 border border-white/5 p-6 flex flex-col md:flex-row items-center gap-6">
//           <div className="flex-1">
//             <h3 className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-4 flex items-center gap-2">
//                 <LuFlame size={14} /> Fuel_Efficiency
//             </h3>
//             <p className="text-2xl font-black italic text-white mb-1">
//               {totalCalories} <span className="text-xs text-white/20 not-italic">KCAL_LOGGED</span>
//             </p>
//             <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest leading-relaxed">
//               Target: {calorieGoal} KCAL // {((totalCalories/calorieGoal)*100).toFixed(1)}% REFRESHED
//             </p>
//           </div>
//           <ResponsiveContainer width={160} height={160}>
//             <PieChart>
//               <Pie data={nutritionPieData} dataKey="value" innerRadius={50} outerRadius={70} stroke="none" paddingAngle={5}>
//                 {nutritionPieData.map((entry, index) => (
//                   <Cell key={`cell-${index}`} fill={ROSE_COLORS[index % ROSE_COLORS.length]} />
//                 ))}
//               </Pie>
//               <Tooltip />
//             </PieChart>
//           </ResponsiveContainer>
//         </div>

//         {/* 3. STRENGTH EVOLUTION */}
//         <div className="bg-neutral-900 border border-white/5 p-6 lg:col-span-2">
//           <h3 className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-6 flex items-center gap-2">
//             <LuTrendingUp size={14} /> Strength_Evolution_Protocol
//           </h3>
//           <ResponsiveContainer width="100%" height={300}>
//             <LineChart data={armProgress}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
//               <XAxis dataKey="exercise" stroke="#ffffff20" fontSize={10} />
//               <YAxis stroke="#ffffff20" fontSize={10} />
//               <Tooltip contentStyle={{ background: "#111", border: "1px solid #ffffff10" }} />
//               <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '20px' }} />
//               <Line type="monotone" dataKey="start" stroke="#ffffff20" strokeWidth={2} dot={false} name="BASELINE" />
//               <Line type="monotone" dataKey="current" stroke="#e11d48" strokeWidth={4} dot={{ r: 4, fill: '#e11d48' }} name="CURRENT_LEVEL" />
//             </LineChart>
//           </ResponsiveContainer>
//         </div>

//         {/* 4. PERSONAL RECORDS */}
//         <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-4">
//             {[
//                 { label: "Bench Press", val: "70kg", icon: <LuTrophy /> },
//                 { label: "Squat", val: "100kg", icon: <LuTrophy /> },
//                 { label: "Bicep Curl", val: "18kg", icon: <LuTrophy /> },
//                 { label: "Tricep Ext", val: "25kg", icon: <LuTrophy /> },
//             ].map((pr, i) => (
//                 <div key={i} className="bg-neutral-900 border border-white/5 p-4 flex flex-col items-center justify-center group hover:border-rose-600/50 transition-all">
//                     <div className="text-rose-600 mb-2 opacity-50 group-hover:opacity-100 transition-opacity">{pr.icon}</div>
//                     <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.3em] mb-1">{pr.label}</p>
//                     <p className="text-xl font-black italic text-white">{pr.val}</p>
//                 </div>
//             ))}
//         </div>
//       </div>

//       <footer className="pt-8 opacity-10 text-[8px] font-black text-white uppercase tracking-[0.5em] text-center">
//         AlphaFit_v1.0.4 // Progress_Archive_Jaipur
//       </footer>
//     </div>
//   );
// }



// import React, { useState, useEffect } from "react";
// import axios from "../../utils/axiosInstance";
// import {
//   LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip,
//   ResponsiveContainer, CartesianGrid, Legend, PieChart, Pie, Cell,
//   Area
// } from "recharts";
// import { LuTrendingUp, LuActivity, LuFlame, LuTrophy } from "react-icons/lu";

// const ROSE_COLORS = ["#e11d48", "#111111", "#262626", "#404040"];

// export default function ProgressPage() {
//   const [dashboardData, setDashboardData] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await axios.get("http://localhost:8000/api/dashboard");
//         setDashboardData(res.data);
//       } catch (error) {
//         console.error("System_Error: Progress data sync failed.", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, []);

//   /* ---------------------- NUTRITION ---------------------- */

//   const today = new Date().toLocaleDateString();
//   const todayNutrition =
//     dashboardData?.nutritionHistory?.filter(
//       (n) => new Date(n.date).toLocaleDateString() === today
//     ) || [];

//   const totalCalories = todayNutrition.reduce(
//     (sum, n) => sum + (n.calories || 0),
//     0
//   );

//   const calorieGoal = 2000;

//   const nutritionPieData = [
//     { name: "Consumed", value: totalCalories },
//     { name: "Remaining", value: Math.max(0, calorieGoal - totalCalories) },
//   ];

//   const caloriePercentage = ((totalCalories / calorieGoal) * 100).toFixed(1);

//   /* ---------------------- WEIGHT ANALYTICS ---------------------- */

//   const weightHistory = dashboardData?.weightHistory || [];

//   const sortedWeight = [...weightHistory].sort(
//     (a, b) => new Date(a.date) - new Date(b.date)
//   );

//   const movingAverageData = sortedWeight.map((item, index, arr) => {
//     const slice = arr.slice(Math.max(0, index - 6), index + 1);
//     const avg =
//       slice.reduce((sum, val) => sum + val.weight, 0) / slice.length;

//     return {
//       ...item,
//       movingAvg: Number(avg.toFixed(2)),
//     };
//   });

//   let weeklyChange = 0;

//   if (sortedWeight.length >= 14) {
//     const thisWeek =
//       sortedWeight.slice(-7).reduce((sum, w) => sum + w.weight, 0) / 7;
//     const lastWeek =
//       sortedWeight.slice(-14, -7).reduce((sum, w) => sum + w.weight, 0) / 7;

//     weeklyChange = (((thisWeek - lastWeek) / lastWeek) * 100).toFixed(2);
//   }

//   const startWeight = sortedWeight[0]?.weight || 0;
//   const currentWeight =
//     sortedWeight[sortedWeight.length - 1]?.weight || 0;

//   const goalWeight = dashboardData?.goals?.weightGoal || 70;

//   const goalProgress =
//     startWeight && goalWeight !== startWeight
//       ? (
//           ((startWeight - currentWeight) /
//             (startWeight - goalWeight)) *
//           100
//         ).toFixed(1)
//       : 0;

//   /* ---------------------- WORKOUT CONSISTENCY ---------------------- */

//   const weeklyStats = dashboardData?.weeklyStats || [];

//   const totalWorkouts = weeklyStats.reduce(
//     (sum, day) => sum + (day.workouts || 0),
//     0
//   );

//   const consistency = ((totalWorkouts / 7) * 100).toFixed(0);

//   /* ---------------------- STRENGTH ---------------------- */

//   const armProgress = [
//     { exercise: "Bicep Curl", start: 10, current: dashboardData?.stats?.bicepPR || 18 },
//     { exercise: "Tricep Ext", start: 15, current: dashboardData?.stats?.tricepPR || 25 },
//     { exercise: "Bench Press", start: 40, current: dashboardData?.stats?.benchPR || 70 },
//     { exercise: "Squat", start: 60, current: dashboardData?.stats?.squatPR || 100 },
//   ];

//   if (loading)
//     return (
//       <div className="p-8 text-rose-600 font-black animate-pulse">
//         SYNCING_PROGRESS_ARCHIVE...
//       </div>
//     );

//   return (
//     <div className="bg-neutral-950 p-8 space-y-8 font-sans animate-in fade-in duration-500">

//       {/* HEADER */}
//       <div className="border-b border-white/5 pb-6">
//         <h2 className="text-4xl font-black italic text-white uppercase tracking-tighter flex items-center gap-3">
//           <LuTrendingUp className="text-rose-600" /> Neural_Progress
//         </h2>
//         <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mt-1">
//           Sector_Jaipur // Unit_23 // Performance_Metrics
//         </p>
//       </div>

//       {/* SMART INSIGHTS */}
//       <div className="bg-neutral-900 border border-white/5 p-6">
//         <h3 className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-4">
//           Neural_Insights
//         </h3>
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-white text-xs font-bold">
//           <div>Weekly Change: <span className="text-rose-600">{weeklyChange}%</span></div>
//           <div>Goal Completion: <span className="text-rose-600">{goalProgress}%</span></div>
//           <div>Workout Consistency: <span className="text-rose-600">{consistency}%</span></div>
//           <div>Calorie Target Hit: <span className="text-rose-600">{caloriePercentage}%</span></div>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

//         {/* WEEKLY WORKOUT */}
//         <div className="bg-neutral-900 border border-white/5 p-6">
//           <h3 className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-6 flex items-center gap-2">
//             <LuActivity size={14} /> Weekly_Workout_Frequency
//           </h3>
//           <ResponsiveContainer width="100%" height={250}>
//             <BarChart data={weeklyStats}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
//               <XAxis dataKey="day" stroke="#ffffff20" fontSize={10} />
//               <YAxis stroke="#ffffff20" fontSize={10} />
//               <Tooltip contentStyle={{ background: "#111", border: "1px solid #ffffff10" }} />
//               <Bar dataKey="workouts" fill="#e11d48" radius={[2,2,0,0]} />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>

//         {/* NUTRITION */}
//         <div className="bg-neutral-900 border border-white/5 p-6 flex flex-col md:flex-row items-center gap-6">
//           <div className="flex-1">
//             <h3 className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-4 flex items-center gap-2">
//               <LuFlame size={14} /> Fuel_Efficiency
//             </h3>
//             <p className="text-2xl font-black italic text-white mb-1">
//               {totalCalories} KCAL
//             </p>
//             <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">
//               Target: {calorieGoal} KCAL // {caloriePercentage}%
//             </p>
//           </div>
//           <ResponsiveContainer width={160} height={160}>
//             <PieChart>
//               <Pie data={nutritionPieData} dataKey="value" innerRadius={50} outerRadius={70}>
//                 {nutritionPieData.map((entry, index) => (
//                   <Cell key={index} fill={ROSE_COLORS[index]} />
//                 ))}
//               </Pie>
//               <Tooltip />
//             </PieChart>
//           </ResponsiveContainer>
//         </div>

//         {/* WEIGHT TREND */}
//         <div className="bg-neutral-900 border border-white/5 p-6 lg:col-span-2">
//           <h3 className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-6">
//             Body_Weight_Trend
//           </h3>
//           <ResponsiveContainer width="100%" height={300}>
//             <LineChart data={movingAverageData}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
//               <XAxis dataKey="date" stroke="#ffffff20" fontSize={10} />
//               <YAxis stroke="#ffffff20" fontSize={10} />
//               <Tooltip contentStyle={{ background: "#111", border: "1px solid #ffffff10" }} />
//               <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '20px' }} />
//               <Line type="monotone" dataKey="weight" stroke="#ffffff30" strokeWidth={2} dot={false} name="RAW_WEIGHT" />
//               <Line type="monotone" dataKey="movingAvg" stroke="#e11d48" strokeWidth={4} dot={false} name="7D_AVG" />
//             </LineChart>
//           </ResponsiveContainer>
//         </div>

//         {/* STRENGTH */}
//         <div className="bg-neutral-900 border border-white/5 p-6 lg:col-span-2">
//           <h3 className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-6">
//             Strength_Evolution_Protocol
//           </h3>
//           <ResponsiveContainer width="100%" height={300}>
//             <LineChart data={armProgress}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
//               <XAxis dataKey="exercise" stroke="#ffffff20" fontSize={10} />
//               <YAxis stroke="#ffffff20" fontSize={10} />
//               <Tooltip contentStyle={{ background: "#111", border: "1px solid #ffffff10" }} />
//               <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '20px' }} />
//               <Line type="monotone" dataKey="start" stroke="#ffffff20" strokeWidth={2} dot={false} name="BASELINE" />
//               <Line type="monotone" dataKey="current" stroke="#e11d48" strokeWidth={4} dot={{ r: 4, fill: '#e11d48' }} name="CURRENT_LEVEL" />
//             </LineChart>
//           </ResponsiveContainer>
//         </div>

//       </div>

//       <footer className="pt-8 opacity-10 text-[8px] font-black text-white uppercase tracking-[0.5em] text-center">
//         AlphaFit_v1.0.4 // Progress_Archive_Jaipur
//       </footer>
//     </div>
//   );
// }

// import React, { useState, useEffect } from "react";
// import axios from "../../utils/axiosInstance";
// import {
//   LineChart,
//   Line,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   CartesianGrid,
//   Legend,
//   PieChart,
//   Pie,
//   Cell,
// } from "recharts";
// import { LuTrendingUp, LuActivity, LuFlame } from "react-icons/lu";

// const ROSE_COLORS = ["#e11d48", "#111111"];

// export default function ProgressPage() {
//   const [dashboardData, setDashboardData] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await axios.get("/dashboard");
//         setDashboardData(res.data.data);
//       } catch (error) {
//         console.error("System_Error: Progress data sync failed.", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, []);

//   if (loading)
//     return (
//       <div className="p-8 text-rose-600 font-black animate-pulse">
//         SYNCING_PROGRESS_ARCHIVE...
//       </div>
//     );

//   const nutrition = dashboardData?.nutrition;
//   const weight = dashboardData?.weight;

//   const nutritionPieData = [
//     { name: "Consumed", value: nutrition?.todayCalories || 0 },
//     {
//       name: "Remaining",
//       value: Math.max(
//         0,
//         (nutrition?.calorieGoal || 0) - (nutrition?.todayCalories || 0)
//       ),
//     },
//   ];

//   return (
//     <div className="bg-neutral-950 p-8 space-y-8 font-sans animate-in fade-in duration-500">

//       {/* HEADER */}
//       <div className="border-b border-white/5 pb-6">
//         <h2 className="text-4xl font-black italic text-white uppercase tracking-tighter flex items-center gap-3">
//           <LuTrendingUp className="text-rose-600" /> Neural_Progress
//         </h2>
//       </div>

//       {/* SMART INSIGHTS */}
//       <div className="bg-neutral-900 border border-white/5 p-6">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-white text-xs font-bold">
//           <div>
//             Weekly Change:{" "}
//             <span className="text-rose-600">
//               {weight?.weeklyChange || 0}%
//             </span>
//           </div>
//           <div>
//             Goal Completion:{" "}
//             <span className="text-rose-600">
//               {weight?.goalProgress || 0}%
//             </span>
//           </div>
//           <div>
//             Calorie Target Hit:{" "}
//             <span className="text-rose-600">
//               {nutrition?.caloriePercentage || 0}%
//             </span>
//           </div>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

//         {/* WEEKLY CALORIES */}
//         <div className="bg-neutral-900 border border-white/5 p-6">
//           <h3 className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-6 flex items-center gap-2">
//             <LuActivity size={14} /> Weekly_Calories
//           </h3>
//           <ResponsiveContainer width="100%" height={250}>
//             <BarChart data={nutrition?.weekly || []}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
//               <XAxis dataKey="period" stroke="#ffffff20" fontSize={10} />
//               <YAxis stroke="#ffffff20" fontSize={10} />
//               <Tooltip />
//               <Bar dataKey="calories" fill="#e11d48" radius={[2,2,0,0]} />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>

//         {/* NUTRITION PIE */}
//         <div className="bg-neutral-900 border border-white/5 p-6 flex flex-col md:flex-row items-center gap-6">
//           <div className="flex-1">
//             <h3 className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-4 flex items-center gap-2">
//               <LuFlame size={14} /> Fuel_Efficiency
//             </h3>
//             <p className="text-2xl font-black italic text-white mb-1">
//               {nutrition?.todayCalories || 0} KCAL
//             </p>
//             <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">
//               Target: {nutrition?.calorieGoal || 0} KCAL //{" "}
//               {nutrition?.caloriePercentage || 0}%
//             </p>
//           </div>

//           <ResponsiveContainer width={160} height={160}>
//             <PieChart>
//               <Pie
//                 data={nutritionPieData}
//                 dataKey="value"
//                 innerRadius={50}
//                 outerRadius={70}
//               >
//                 {nutritionPieData.map((entry, index) => (
//                   <Cell key={index} fill={ROSE_COLORS[index]} />
//                 ))}
//               </Pie>
//               <Tooltip />
//             </PieChart>
//           </ResponsiveContainer>
//         </div>

//         {/* WEIGHT TREND */}
//         <div className="bg-neutral-900 border border-white/5 p-6 lg:col-span-2">
//           <h3 className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-6">
//             Body_Weight_Trend
//           </h3>
//           <ResponsiveContainer width="100%" height={300}>
//             <LineChart data={weight?.trend || []}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
//               <XAxis dataKey="date" stroke="#ffffff20" fontSize={10} />
//               <YAxis stroke="#ffffff20" fontSize={10} />
//               <Tooltip />
//               <Legend wrapperStyle={{ fontSize: "10px", paddingTop: "20px" }} />
//               <Line
//                 type="monotone"
//                 dataKey="weight"
//                 stroke="#ffffff30"
//                 strokeWidth={2}
//                 dot={false}
//                 name="RAW_WEIGHT"
//               />
//               <Line
//                 type="monotone"
//                 dataKey="movingAvg"
//                 stroke="#e11d48"
//                 strokeWidth={4}
//                 dot={false}
//                 name="7D_AVG"
//               />
//             </LineChart>
//           </ResponsiveContainer>
//         </div>
//       </div>

//       <footer className="pt-8 opacity-10 text-[8px] font-black text-white uppercase tracking-[0.5em] text-center">
//         AlphaFit_v1.0.5 // Backend_Authoritative_Analytics
//       </footer>
//     </div>
//   );
// }

//   import React, { useState, useEffect } from "react";
// import axios from "../../utils/axiosInstance";
// import {
//   LineChart,
//   Line,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   CartesianGrid,
//   Legend,
//   PieChart,
//   Pie,
//   Cell,
// } from "recharts";
// import { LuTrendingUp, LuActivity, LuFlame } from "react-icons/lu";

// export default function ProgressPage() {
//   const [dashboardData, setDashboardData] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await axios.get("/dashboard");
//         setDashboardData(res.data.data);
//       } catch (error) {
//         console.error("System_Error: Progress data sync failed.", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, []);

//   if (loading)
//     return (
//       <div className="p-8 text-rose-600 font-black animate-pulse">
//         SYNCING_PROGRESS_ARCHIVE...
//       </div>
//     );

//   const nutrition = dashboardData?.nutrition;
//   const weight = dashboardData?.weight;

//   const macroGoals = {
//     protein: nutrition?.proteinGoal || 150,
//     carbs: nutrition?.carbsGoal || 250,
//     fat: nutrition?.fatGoal || 70,
//   };

//   return (
//     <div className="bg-neutral-950 p-8 space-y-8 font-sans animate-in fade-in duration-500">

//       {/* HEADER */}
//       <div className="border-b border-white/5 pb-6">
//         <h2 className="text-4xl font-black italic text-white uppercase tracking-tighter flex items-center gap-3">
//           <LuTrendingUp className="text-rose-600" /> Neural_Progress
//         </h2>
//       </div>

//       {/* SMART INSIGHTS */}
//       <div className="bg-neutral-900 border border-white/5 p-6">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-white text-xs font-bold">
//           <div>
//             Weekly Change:{" "}
//             <span className="text-rose-600">
//               {weight?.weeklyChange || 0}%
//             </span>
//           </div>
//           <div>
//             Goal Completion:{" "}
//             <span className="text-rose-600">
//               {weight?.goalProgress || 0}%
//             </span>
//           </div>
//           <div>
//             Calorie Target Hit:{" "}
//             <span className="text-rose-600">
//               {nutrition?.caloriePercentage || 0}%
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* DAILY NUTRITION CIRCLES */}
//       <div className="bg-neutral-900 border border-white/5 p-6">
//         <h3 className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-6 flex items-center gap-2">
//           <LuFlame size={14} /> Daily_Nutrition
//         </h3>

//         <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

//           {/* Calories */}
//           <div className="text-center">
//             <ResponsiveContainer width="100%" height={140}>
//               <PieChart>
//                 <Pie
//                   data={[
//                     { value: nutrition?.todayCalories || 0 },
//                     {
//                       value:
//                         (nutrition?.calorieGoal || 0) -
//                         (nutrition?.todayCalories || 0),
//                     },
//                   ]}
//                   dataKey="value"
//                   innerRadius={40}
//                   outerRadius={55}
//                 >
//                   <Cell fill="#e11d48" />
//                   <Cell fill="#111111" />
//                 </Pie>
//               </PieChart>
//             </ResponsiveContainer>
//             <p className="text-xs font-bold text-white mt-2">Calories</p>
//           </div>

//           {/* Protein */}
//           <div className="text-center">
//             <ResponsiveContainer width="100%" height={140}>
//               <PieChart>
//                 <Pie
//                   data={[
//                     { value: nutrition?.todayProtein || 0 },
//                     {
//                       value:
//                         macroGoals.protein -
//                         (nutrition?.todayProtein || 0),
//                     },
//                   ]}
//                   dataKey="value"
//                   innerRadius={40}
//                   outerRadius={55}
//                 >
//                   <Cell fill="#22c55e" />
//                   <Cell fill="#111111" />
//                 </Pie>
//               </PieChart>
//             </ResponsiveContainer>
//             <p className="text-xs font-bold text-white mt-2">Protein</p>
//           </div>

//           {/* Carbs */}
//           <div className="text-center">
//             <ResponsiveContainer width="100%" height={140}>
//               <PieChart>
//                 <Pie
//                   data={[
//                     { value: nutrition?.todayCarbs || 0 },
//                     {
//                       value:
//                         macroGoals.carbs -
//                         (nutrition?.todayCarbs || 0),
//                     },
//                   ]}
//                   dataKey="value"
//                   innerRadius={40}
//                   outerRadius={55}
//                 >
//                   <Cell fill="#3b82f6" />
//                   <Cell fill="#111111" />
//                 </Pie>
//               </PieChart>
//             </ResponsiveContainer>
//             <p className="text-xs font-bold text-white mt-2">Carbs</p>
//           </div>

//           {/* Fat */}
//           <div className="text-center">
//             <ResponsiveContainer width="100%" height={140}>
//               <PieChart>
//                 <Pie
//                   data={[
//                     { value: nutrition?.todayFat || 0 },
//                     {
//                       value:
//                         macroGoals.fat -
//                         (nutrition?.todayFat || 0),
//                     },
//                   ]}
//                   dataKey="value"
//                   innerRadius={40}
//                   outerRadius={55}
//                 >
//                   <Cell fill="#facc15" />
//                   <Cell fill="#111111" />
//                 </Pie>
//               </PieChart>
//             </ResponsiveContainer>
//             <p className="text-xs font-bold text-white mt-2">Fat</p>
//           </div>

//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

//         {/* WEEKLY CALORIES */}
//         <div className="bg-neutral-900 border border-white/5 p-6">
//           <h3 className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-6 flex items-center gap-2">
//             <LuActivity size={14} /> Weekly_Calories
//           </h3>
//           <ResponsiveContainer width="100%" height={250}>
//             <BarChart data={nutrition?.weekly || []}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
//               <XAxis dataKey="period" stroke="#ffffff20" fontSize={10} />
//               <YAxis stroke="#ffffff20" fontSize={10} />
//               <Tooltip />
//               <Bar dataKey="calories" fill="#e11d48" radius={[2,2,0,0]} />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>

//         {/* WEEKLY MACRO TRENDS */}
//         <div className="bg-neutral-900 border border-white/5 p-6">
//           <h3 className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-6">
//             Weekly_Macro_Trends
//           </h3>

//           <ResponsiveContainer width="100%" height={250}>
//             <LineChart data={nutrition?.weekly || []}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
//               <XAxis dataKey="period" stroke="#ffffff20" fontSize={10} />
//               <YAxis stroke="#ffffff20" fontSize={10} />
//               <Tooltip />
//               <Legend wrapperStyle={{ fontSize: "10px" }} />

//               <Line type="monotone" dataKey="calories" stroke="#e11d48" strokeWidth={3} />
//               <Line type="monotone" dataKey="protein" stroke="#22c55e" strokeWidth={2} />
//               <Line type="monotone" dataKey="carbs" stroke="#3b82f6" strokeWidth={2} />
//               <Line type="monotone" dataKey="fat" stroke="#facc15" strokeWidth={2} />

//             </LineChart>
//           </ResponsiveContainer>
//         </div>

//         {/* WEIGHT TREND */}
//         <div className="bg-neutral-900 border border-white/5 p-6 lg:col-span-2">
//           <h3 className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-6">
//             Body_Weight_Trend
//           </h3>
//           <ResponsiveContainer width="100%" height={300}>
//             <LineChart data={weight?.trend || []}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
//               <XAxis dataKey="date" stroke="#ffffff20" fontSize={10} />
//               <YAxis stroke="#ffffff20" fontSize={10} />
//               <Tooltip />
//               <Legend wrapperStyle={{ fontSize: "10px", paddingTop: "20px" }} />

//               <Line
//                 type="monotone"
//                 dataKey="weight"
//                 stroke="#ffffff30"
//                 strokeWidth={2}
//                 dot={false}
//                 name="RAW_WEIGHT"
//               />

//               <Line
//                 type="monotone"
//                 dataKey="movingAvg"
//                 stroke="#e11d48"
//                 strokeWidth={4}
//                 dot={false}
//                 name="7D_AVG"
//               />
//             </LineChart>
//           </ResponsiveContainer>
//         </div>
//       </div>

//       <footer className="pt-8 opacity-10 text-[8px] font-black text-white uppercase tracking-[0.5em] text-center">
//         AlphaFit_v1.0.5 // Backend_Authoritative_Analytics
//       </footer>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import axios from "../../utils/axiosInstance";
import exerciseLibrary from "../../data/exerciseLibrary";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { LuTrendingUp, LuActivity, LuFlame, LuCalendar, LuDumbbell } from "react-icons/lu";

/* ======================================
   CUSTOM X AXIS (DATE + DAY)
====================================== */

// const CustomXAxis = ({ x, y, payload }) => {

//   if (!payload || !payload.payload) return null;

//   const data = payload.payload;

//   return (
//     <g transform={`translate(${x},${y})`}>
//       <text
//         x={0}
//         y={0}
//         dy={10}
//         textAnchor="middle"
//         fill="#ffffff80"
//         fontSize="10"
//       >
//         {data.period}
//       </text>

//       <text
//         x={0}
//         y={0}
//         dy={22}
//         textAnchor="middle"
//         fill="#e11d48"
//         fontSize="10"
//       >
//         {data.day}
//       </text>
//     </g>
//   );
// };

const CustomXAxis = ({ x, y, payload }) => {
  if (!payload) return null;

  const label = payload.value;
  const day = payload.payload?.day || "";

  return (
    <g transform={`translate(${x},${y})`}>
      <text
        x={0}
        y={0}
        dy={10}
        textAnchor="middle"
        fill="#ffffff80"
        fontSize="10"
      >
        {label}
      </text>

      <text
        x={0}
        y={0}
        dy={22}
        textAnchor="middle"
        fill="#e11d48"
        fontSize="10"
      >
        {day}
      </text>
    </g>
  );
};

export default function ProgressPage() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedMacro, setSelectedMacro] = useState("calories");
  const [weightInput, setWeightInput] = useState("");
  const [isSavingWeight, setIsSavingWeight] = useState(false);

  // ─── Strength Intel state ────────────────────────────────
  const [selectedStrengthExercise, setSelectedStrengthExercise] = useState("");
  const [strengthProgress, setStrengthProgress] = useState([]);
  const [strengthLoading, setStrengthLoading] = useState(false);

  // All exercises as a flat list from the library
  const allExercises = Object.values(exerciseLibrary).flat();

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/dashboard");
      setDashboardData(res.data.data);
    } catch (error) {
      console.error("System_Error: Progress data sync failed.", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Fetch Strength Progress when exercise changes
  useEffect(() => {
    if (!selectedStrengthExercise) return;
    const fetch = async () => {
      setStrengthLoading(true);
      try {
        const res = await axios.get(`/workout/history`);
        const logs = res.data.data || [];
        // Filter by exercise name (using string since logs use string exercise field)
        const exerciseLower = selectedStrengthExercise.toLowerCase().trim();
        const filtered = logs
          .filter(l => {
            const exName = typeof l.exercise === "string"
              ? l.exercise
              : l.exercise?.name || "";
            return exName.toLowerCase() === exerciseLower;
          })
          .sort((a, b) => new Date(a.date) - new Date(b.date))
          .map(l => ({
            date: new Date(l.date).toLocaleDateString("en-GB", { day: "2-digit", month: "short" }),
            volume: l.volume || 0,
            topSet: l.sets ? Math.max(...l.sets.map(s => s.weight)) : 0,
            sets: l.sets ? l.sets.length : 0,
            isPR: l.isPR,
          }));
        setStrengthProgress(filtered);
      } catch (e) {
        console.error("Strength fetch error", e);
      } finally {
        setStrengthLoading(false);
      }
    };
    fetch();
  }, [selectedStrengthExercise]);

  const handleSaveWeight = async () => {
    if (!weightInput || isNaN(weightInput) || Number(weightInput) <= 0) return;

    setIsSavingWeight(true);
    try {
      await axios.post("/dashboard/weight", { weight: Number(weightInput) });
      setWeightInput("");
      await fetchData(); // Refresh the chart completely
    } catch (error) {
      console.error("Failed to save weight", error);
    } finally {
      setIsSavingWeight(false);
    }
  };

  if (loading)
    return (
      <div className="p-8 text-rose-600 font-black animate-pulse">
        SYNCING_PROGRESS_ARCHIVE...
      </div>
    );

  const nutrition = dashboardData?.nutrition;
  const weight = dashboardData?.weight;

  const macroGoals = {
    protein: nutrition?.proteinGoal || 150,
    carbs: nutrition?.carbsGoal || 250,
    fat: nutrition?.fatGoal || 70,
  };

  return (
    <div className="bg-neutral-950 p-8 space-y-8 font-sans animate-in fade-in duration-500">

      {/* HEADER */}
      <div className="border-b border-white/5 pb-6">
        <h2 className="text-4xl font-black italic text-white uppercase tracking-tighter flex items-center gap-3">
          <LuTrendingUp className="text-rose-600" /> Neural_Progress
        </h2>
      </div>

      {/* SMART INSIGHTS */}
      <div className="bg-neutral-900 border border-white/5 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-white text-xs font-bold">
          <div>
            Weekly Change:{" "}
            <span className="text-rose-600">
              {weight?.weeklyChange || 0}%
            </span>
          </div>
          <div>
            Goal Completion:{" "}
            <span className="text-rose-600">
              {weight?.goalProgress || 0}%
            </span>
          </div>
          <div>
            Calorie Target Hit:{" "}
            <span className="text-rose-600">
              {nutrition?.caloriePercentage || 0}%
            </span>
          </div>
        </div>
      </div>

      {/* DAILY NUTRITION CIRCLES */}
      <div className="bg-neutral-900 border border-white/5 p-6">
        <h3 className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-6 flex items-center gap-2">
          <LuFlame size={14} /> Daily_Nutrition
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {/* Calories */}
          <div className="text-center">
            <ResponsiveContainer width="100%" height={140}>
              <PieChart>
                <Pie
                  data={[
                    { value: nutrition?.todayCalories || 0 },
                    {
                      value:
                        (nutrition?.calorieGoal || 0) -
                        (nutrition?.todayCalories || 0),
                    },
                  ]}
                  dataKey="value"
                  innerRadius={40}
                  outerRadius={55}
                >
                  <Cell fill="#e11d48" />
                  <Cell fill="#111111" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <p className="text-xs font-bold text-white mt-2">Calories</p>
          </div>

          {/* Protein */}
          <div className="text-center">
            <ResponsiveContainer width="100%" height={140}>
              <PieChart>
                <Pie
                  data={[
                    { value: nutrition?.todayProtein || 0 },
                    {
                      value:
                        macroGoals.protein -
                        (nutrition?.todayProtein || 0),
                    },
                  ]}
                  dataKey="value"
                  innerRadius={40}
                  outerRadius={55}
                >
                  <Cell fill="#22c55e" />
                  <Cell fill="#111111" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <p className="text-xs font-bold text-white mt-2">Protein</p>
          </div>

          {/* Carbs */}
          <div className="text-center">
            <ResponsiveContainer width="100%" height={140}>
              <PieChart>
                <Pie
                  data={[
                    { value: nutrition?.todayCarbs || 0 },
                    {
                      value:
                        macroGoals.carbs -
                        (nutrition?.todayCarbs || 0),
                    },
                  ]}
                  dataKey="value"
                  innerRadius={40}
                  outerRadius={55}
                >
                  <Cell fill="#3b82f6" />
                  <Cell fill="#111111" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <p className="text-xs font-bold text-white mt-2">Carbs</p>
          </div>

          {/* Fat */}
          <div className="text-center">
            <ResponsiveContainer width="100%" height={140}>
              <PieChart>
                <Pie
                  data={[
                    { value: nutrition?.todayFat || 0 },
                    {
                      value:
                        macroGoals.fat -
                        (nutrition?.todayFat || 0),
                    },
                  ]}
                  dataKey="value"
                  innerRadius={40}
                  outerRadius={55}
                >
                  <Cell fill="#facc15" />
                  <Cell fill="#111111" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <p className="text-xs font-bold text-white mt-2">Fat</p>
          </div>

        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* WEEKLY MACRO SELECTION CHART */}
        <div className="bg-neutral-900 border border-white/5 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[10px] font-black text-rose-600 uppercase tracking-widest flex items-center gap-2">
              <LuActivity size={14} /> Weekly_Macros_Overview
            </h3>
            <select
              title="Select Macro"
              name="macroSelect"
              value={selectedMacro}
              onChange={(e) => setSelectedMacro(e.target.value)}
              className="bg-neutral-950 border border-white/10 text-white text-xs p-1 outline-none"
            >
              <option value="calories">Calories</option>
              <option value="protein">Protein</option>
              <option value="carbs">Carbs</option>
              <option value="fats">Fats</option>
            </select>
          </div>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={nutrition?.weekly || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" />
              <XAxis dataKey="period" tick={<CustomXAxis />} />
              <YAxis stroke="#ffffff20" fontSize={10} />
              <Tooltip cursor={{ fill: '#ffffff05' }} />
              {selectedMacro === "calories" && <Bar dataKey="calories" fill="#e11d48" name="Calories" radius={[2, 2, 0, 0]} />}
              {selectedMacro === "protein" && <Bar dataKey="protein" fill="#22c55e" name="Protein" radius={[2, 2, 0, 0]} />}
              {selectedMacro === "carbs" && <Bar dataKey="carbs" fill="#3b82f6" name="Carbs" radius={[2, 2, 0, 0]} />}
              {selectedMacro === "fats" && <Bar dataKey="fats" fill="#facc15" name="Fats" radius={[2, 2, 0, 0]} />}
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* WEEKLY MACRO TRENDS */}
        <div className="bg-neutral-900 border border-white/5 p-6">
          <h3 className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-6">
            Weekly_Macro_Trends
          </h3>

          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={nutrition?.weekly || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" />
              <XAxis dataKey="period" tick={<CustomXAxis />} />
              <YAxis stroke="#ffffff20" fontSize={10} />
              <Tooltip />
              <Legend />

              <Line type="monotone" dataKey="calories" stroke="#e11d48" strokeWidth={3} />
              <Line type="monotone" dataKey="protein" stroke="#22c55e" strokeWidth={2} />
              <Line type="monotone" dataKey="carbs" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="fats" stroke="#facc15" strokeWidth={2} />

            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* WEIGHT TREND */}
        <div className="bg-neutral-900 border border-white/5 p-6 lg:col-span-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
            <h3 className="text-[10px] font-black text-rose-600 uppercase tracking-widest">
              Body_Weight_Trend
            </h3>

            {/* Weight Input Form */}
            <div className="flex items-center gap-2">
              <input
                type="number"
                step="0.1"
                min="0"
                placeholder="Log Today (kg)"
                value={weightInput}
                onChange={(e) => setWeightInput(e.target.value)}
                className="bg-neutral-950 border border-white/10 text-white text-xs px-3 py-2 outline-none w-32 focus:border-rose-500/50 transition-colors"
                disabled={isSavingWeight}
              />
              <button
                onClick={handleSaveWeight}
                disabled={isSavingWeight || !weightInput}
                className="bg-rose-600 hover:bg-rose-500 text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSavingWeight ? "Saving..." : "Log Weight"}
              </button>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weight?.trend || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" />
              <XAxis dataKey="date" stroke="#ffffff20" fontSize={10} />
              <YAxis stroke="#ffffff20" fontSize={10} />
              <Tooltip />
              <Legend />

              <Line
                type="monotone"
                dataKey="weight"
                stroke="#ffffff40"
                strokeWidth={2}
                dot={false}
                name="RAW_WEIGHT"
              />

              <Line
                type="monotone"
                dataKey="movingAvg"
                stroke="#e11d48"
                strokeWidth={4}
                dot={false}
                name="7D_AVG"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* ─── MONTHLY MACRO TRENDS ─────────────────────── */}
        <div className="bg-neutral-900 border border-white/5 p-6 lg:col-span-2">
          <h3 className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-1 flex items-center gap-2">
            <LuCalendar size={14} /> Monthly_Macro_Trends
          </h3>
          <p className="text-[9px] text-white/20 font-bold uppercase tracking-widest mb-6">
            Weekly aggregates — last 30 days
          </p>

          {(nutrition?.monthly || []).length === 0 ? (
            <div className="h-[250px] flex items-center justify-center opacity-20">
              <p className="text-[10px] font-black uppercase tracking-widest italic">No_Monthly_Data_Yet</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={nutrition?.monthly || []} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="calGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#e11d48" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#e11d48" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="proGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="carbGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="fatGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#facc15" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#facc15" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="period" stroke="#ffffff20" fontSize={10} tick={{ fill: "#ffffff50", fontSize: 10 }} />
                <YAxis stroke="#ffffff20" fontSize={10} tick={{ fill: "#ffffff50", fontSize: 10 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#0a0a0a", border: "1px solid #e11d4830", borderRadius: 0, fontSize: 11 }}
                  labelStyle={{ color: "#e11d48", fontWeight: 900, fontSize: 10, textTransform: "uppercase" }}
                />
                <Legend wrapperStyle={{ fontSize: "10px", paddingTop: "16px", textTransform: "uppercase" }} />
                <Area type="monotone" dataKey="calories" name="calories" stroke="#e11d48" strokeWidth={2} fill="url(#calGrad)" dot={{ r: 4, fill: "#e11d48" }} />
                <Area type="monotone" dataKey="protein" name="protein" stroke="#22c55e" strokeWidth={2} fill="url(#proGrad)" dot={{ r: 4, fill: "#22c55e" }} />
                <Area type="monotone" dataKey="carbs" name="carbs" stroke="#3b82f6" strokeWidth={2} fill="url(#carbGrad)" dot={{ r: 4, fill: "#3b82f6" }} />
                <Area type="monotone" dataKey="fats" name="fats" stroke="#facc15" strokeWidth={2} fill="url(#fatGrad)" dot={{ r: 4, fill: "#facc15" }} />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>

      </div>

      {/* ─── STRENGTH INTEL ─────────────────────────────── */}
      <div className="bg-neutral-900 border border-white/5 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-[10px] font-black text-rose-600 uppercase tracking-widest flex items-center gap-2">
              <LuDumbbell size={14} /> Strength_Intel
            </h3>
            <p className="text-[9px] text-white/20 font-bold uppercase tracking-widest mt-0.5">
              Volume &amp; top-set progression per exercise
            </p>
          </div>
          <select
            value={selectedStrengthExercise}
            onChange={(e) => setSelectedStrengthExercise(e.target.value)}
            className="bg-neutral-950 border border-white/10 text-white text-xs p-2 outline-none focus:border-rose-600 transition-colors"
          >
            <option value="">-- Select Exercise --</option>
            {allExercises.map((ex) => (
              <option key={ex.name} value={ex.name}>{ex.name}</option>
            ))}
          </select>
        </div>

        {!selectedStrengthExercise ? (
          <div className="h-[250px] flex items-center justify-center opacity-20">
            <p className="text-[10px] font-black uppercase tracking-widest italic">Select_Exercise_To_View_Progress</p>
          </div>
        ) : strengthLoading ? (
          <div className="h-[250px] flex items-center justify-center opacity-30">
            <p className="text-[10px] font-black uppercase tracking-widest italic animate-pulse">Loading_Strength_Archive...</p>
          </div>
        ) : strengthProgress.length === 0 ? (
          <div className="h-[250px] flex items-center justify-center opacity-20">
            <p className="text-[10px] font-black uppercase tracking-widest italic">No_Logs_Found — Log a workout first</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={strengthProgress} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
              <XAxis dataKey="date" stroke="#ffffff20" fontSize={10} tick={{ fill: "#ffffff50", fontSize: 10 }} />
              <YAxis stroke="#ffffff20" fontSize={10} tick={{ fill: "#ffffff50", fontSize: 10 }} />
              <Tooltip
                contentStyle={{ backgroundColor: "#0a0a0a", border: "1px solid #e11d4830", borderRadius: 0, fontSize: 11 }}
                labelStyle={{ color: "#e11d48", fontWeight: 900, fontSize: 10, textTransform: "uppercase" }}
                formatter={(val, name) => [val, name === "volume" ? "Total Volume (kg·reps)" : name === "topSet" ? "Top Set Weight (kg)" : name]}
              />
              <Legend wrapperStyle={{ fontSize: "10px", paddingTop: "16px", textTransform: "uppercase" }} />
              <Line type="monotone" dataKey="volume" name="volume" stroke="#e11d48" strokeWidth={3} dot={(props) => {
                if (props.payload?.isPR) {
                  return <circle key={props.key} cx={props.cx} cy={props.cy} r={6} fill="#facc15" stroke="#e11d48" strokeWidth={2} />;
                }
                return <circle key={props.key} cx={props.cx} cy={props.cy} r={3} fill="#e11d48" />;
              }} />
              <Line type="monotone" dataKey="topSet" name="top set" stroke="#22c55e" strokeWidth={2} dot={{ r: 3, fill: "#22c55e" }} />
            </LineChart>
          </ResponsiveContainer>
        )}

        {strengthProgress.some(p => p.isPR) && (
          <p className="text-[9px] font-black text-yellow-400 uppercase tracking-widest mt-3 flex items-center gap-1">
            🏆 Yellow dots indicate Personal Records
          </p>
        )}
      </div>

      <footer className="pt-8 opacity-10 text-[8px] font-black text-white uppercase tracking-[0.5em] text-center">
        AlphaFit_v1.0.5 // Backend_Authoritative_Analytics
      </footer>

    </div>
  );
}