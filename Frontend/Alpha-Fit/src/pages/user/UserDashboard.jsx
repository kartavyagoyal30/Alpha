// import React, { useEffect, useMemo, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import {
//   LuDroplet,
//   LuFlame,
//   LuDumbbell,
//   LuTrendingUp,
//   LuGamepad2,
//   LuCamera,
//   LuListTodo,
//   LuUser,
//   LuLogOut,
//   LuTrash2,
//   LuPencil,
// } from "react-icons/lu";

// /* Mock user and API fetchers — replace with real context/services */
// const useUser = () => ({
//   id: "u_1",
//   name: "Alex Morgan",
//   email: "alex@example.com",
//   avatarUrl: "",
// });
// const fetchTodayWorkout = async () => ({
//   title: "Upper Body Strength",
//   durationMin: 45,
//   focus: "Chest/Back",
//   scheduledAt: "6:30 PM",
// });
// const fetchTodayQuote = async () => {
//   const quotes = [
//     { q: "Small steps every day.", a: "Unknown" },
//     { q: "You don’t have to be extreme, just consistent.", a: "Unknown" },
//     { q: "Progress, not perfection.", a: "Unknown" },
//   ];
//   return quotes[Math.floor(Math.random() * quotes.length)];
// };

// /* Small circular progress component for the streak ring */
// function CircleProgress({
//   percent = 0,
//   size = 64,
//   stroke = 8,
//   trackColor = "#e5e7eb",
//   barColor = "#22c55e",
//   children,
// }) {
//   const r = (size - stroke) / 2;
//   const c = 2 * Math.PI * r;
//   const dash = c - (percent / 100) * c;
//   return (
//     <svg width={size} height={size} className="shrink-0">
//       <circle
//         cx={size / 2}
//         cy={size / 2}
//         r={r}
//         stroke={trackColor}
//         strokeWidth={stroke}
//         fill="none"
//       />
//       <circle
//         cx={size / 2}
//         cy={size / 2}
//         r={r}
//         stroke={barColor}
//         strokeWidth={stroke}
//         fill="none"
//         strokeDasharray={c}
//         strokeDashoffset={dash}
//         strokeLinecap="round"
//         transform={`rotate(-90 ${size / 2} ${size / 2})`}
//       />
//       <foreignObject x="0" y="0" width={size} height={size}>
//         <div className="w-full h-full flex items-center justify-center text-xs">
//           {children}
//         </div>
//       </foreignObject>
//     </svg>
//   );
// }

// export default function UserDashboard() {
//   const user = useUser();
//   const navigate = useNavigate();

//   const [active, setActive] = useState("dashboard");
//   const [showProfileMenu, setShowProfileMenu] = useState(false);

//   const menuItems = [
//     { id: "dashboard", label: "Dashboard", icon: LuTrendingUp },
//     { id: "pose", label: "Pose Detection", icon: LuCamera },
//     { id: "nutrition", label: "Nutrition Tracker", icon: LuFlame },
//     { id: "gamification", label: "Gamification", icon: LuGamepad2 },
//     { id: "workout", label: "Workout Plan", icon: LuDumbbell },
//     { id: "progress", label: "Progress Tracker", icon: LuListTodo },
//   ];

//   // Daily quote
//   const [quote, setQuote] = useState({ q: "", a: "" });
//   useEffect(() => {
//     (async () => setQuote(await fetchTodayQuote()))();
//   }, []);

//   // Streak
//   const [days, setDays] = useState([
//     { d: "Mon", done: true },
//     { d: "Tue", done: true },
//     { d: "Wed", done: false },
//     { d: "Thu", done: true },
//     { d: "Fri", done: true },
//     { d: "Sat", done: false },
//     { d: "Sun", done: false },
//   ]);
//   const streak = useMemo(() => {
//     let s = 0;
//     for (let i = days.length - 1; i >= 0; i--) {
//       if (days[i].done) s++;
//       else break;
//     }
//     return s;
//   }, [days]);

//   // Nutrition state
//   const [meal, setMeal] = useState({
//     calories: 0,
//     protein: 0,
//     fat: 0,
//     carbs: 0,
//   });

//   // Water intake
//   const [waterGoal, setWaterGoal] = useState(3500);
//   const [waterMl, setWaterMl] = useState(0);
//   const waterPct = useMemo(() => {
//     if (!waterGoal || waterGoal <= 0) return 0;
//     return Math.min(100, Math.round((waterMl / waterGoal) * 100));
//   }, [waterMl, waterGoal]);

//   // Workout
//   const [todayWorkout, setTodayWorkout] = useState(null);
//   useEffect(() => {
//     (async () => setTodayWorkout(await fetchTodayWorkout()))();
//   }, []);

//   // Handlers
//   const toggleDay = (idx) => {
//     setDays((arr) =>
//       arr.map((it, i) => (i === idx ? { ...it, done: !it.done } : it))
//     );
//   };
//   const handleWaterGoalChange = (e) => setWaterGoal(Number(e.target.value || 0));
//   const handleWaterTodayChange = (e) =>
//     setWaterMl(Number(e.target.value || 0));
//   const addWater = (amt) => setWaterMl((v) => Math.max(0, v + amt));
//   const resetWater = () => setWaterMl(0);
//   const quickAddMeal = () => {
//     setMeal((m) => ({
//       calories: m.calories + 450,
//       protein: m.protein + 30,
//       fat: m.fat + 12,
//       carbs: m.carbs + 45,
//     }));
//   };
//   const onLogout = () => {
//     navigate("/login");
//   };

//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Sidebar */}
//       <aside className="w-64 bg-white shadow-lg p-5 flex flex-col">
//         {/* User avatar with dropdown */}
//         <div className="relative mb-6">
//           <button
//             onClick={() => setShowProfileMenu((prev) => !prev)}
//             className="flex items-center gap-3 w-full"
//           >
//             <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center">
//               {user.avatarUrl ? (
//                 <img
//                   src={user.avatarUrl}
//                   alt="avatar"
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <LuUser className="text-gray-600" />
//               )}
//             </div>
//             <div className="text-left">
//               <p className="text-sm font-medium">{user.name}</p>
//               <p className="text-xs text-gray-500">{user.email}</p>
//             </div>
//           </button>

//           {showProfileMenu && (
//             <div className="absolute mt-2 w-48 bg-white border rounded-lg shadow-lg z-10">
//               <button className="w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-gray-50">
//                 <LuUser /> Profile
//               </button>
//               <button className="w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-gray-50">
//                 <LuPencil /> Update Profile
//               </button>
//               <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-gray-50">
//                 <LuTrash2 /> Delete Account
//               </button>
//             </div>
//           )}
//         </div>

//         {/* Navigation */}
//         <nav className="flex flex-col gap-2 flex-1">
//           {menuItems.map((item) => {
//             const Icon = item.icon;
//             return (
//               <button
//                 key={item.id}
//                 onClick={() => setActive(item.id)}
//                 aria-pressed={active === item.id}
//                 className={`flex items-center gap-3 px-4 py-2 rounded-lg transition text-sm font-medium
//                   ${
//                     active === item.id
//                       ? "bg-gradient-to-r from-pink-500 to-yellow-400 text-white"
//                       : "hover:bg-gray-50"
//                   }`}
//               >
//                 <Icon className="w-5 h-5" />
//                 <span>{item.label}</span>
//               </button>
//             );
//           })}
//         </nav>

//         {/* Logout at bottom */}
//         <div className="mt-auto">
//           <button
//             onClick={onLogout}
//             className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 text-sm"
//           >
//             <LuLogOut /> Logout
//           </button>
//         </div>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 p-6 overflow-y-auto">
//         <div className="flex justify-between items-center mb-6">
//           <h1 className="text-2xl font-bold capitalize">
//             {menuItems.find((m) => m.id === active)?.label}
//           </h1>
//         </div>

//         {/* Dashboard content */}
//         {active === "dashboard" && (
//           <div className="space-y-6">
//             {/* Daily Quote */}
//             <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border">
//               <p className="text-sm text-gray-600">Daily Motivation</p>
//               <p className="mt-1 text-lg font-semibold">“{quote.q}”</p>
//               <p className="text-sm text-gray-500">— {quote.a || "Motivation"}</p>
//             </div>

//             {/* Streak + Water + Nutrition */}
//             <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
//               {/* Streak */}
//               <div className="rounded-xl border bg-white p-4 shadow-sm">
//                 <div className="flex items-center justify-between">
//                   <p className="text-sm text-gray-500">Streak</p>
//                   <p className="text-xs text-gray-400">{streak} day(s)</p>
//                 </div>
//                 <div className="mt-3 flex items-center gap-3 overflow-x-auto pb-2">
//                   {days.map((day, idx) => {
//                     const percent = day.done ? 100 : 5;
//                     return (
//                       <div key={idx} className="flex flex-col items-center">
//                         <CircleProgress
//                           percent={percent}
//                           size={64}
//                           stroke={8}
//                           barColor={day.done ? "#22c55e" : "#e5e7eb"}
//                         >
//                           <span
//                             className={`text-[11px] ${
//                               day.done ? "text-green-600" : "text-gray-400"
//                             }`}
//                           >
//                             {day.d}
//                           </span>
//                         </CircleProgress>
//                         <button
//                           className="mt-1 text-[11px] text-blue-600 hover:underline"
//                           onClick={() => toggleDay(idx)}
//                         >
//                           {day.done ? "Mark off" : "Mark done"}
//                         </button>
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>

//               {/* Water */}
//               <div className="rounded-xl border bg-white p-4 shadow-sm">
//                 <div className="flex items-center justify-between">
//                   <p className="text-sm text-gray-500">Water</p>
//                   <LuDroplet className="text-blue-500" />
//                 </div>
//                 <div className="mt-3 grid grid-cols-2 gap-3">
//                   <div>
//                     <label className="text-xs text-gray-500">Goal (ml)</label>
//                     <input
//                       type="number"
//                       value={waterGoal}
//                       min={0}
//                       onChange={handleWaterGoalChange}
//                       className="mt-1 w-full rounded-md border px-2 py-1 text-sm"
//                     />
//                   </div>
//                   <div>
//                     <label className="text-xs text-gray-500">Today (ml)</label>
//                     <input
//                       type="number"
//                       value={waterMl}
//                       min={0}
//                       onChange={handleWaterTodayChange}
//                       className="mt-1 w-full rounded-md border px-2 py-1 text-sm"
//                     />
//                   </div>
//                 </div>
//                 <div className="mt-3 h-2 w-full bg-gray-100 rounded-full">
//                   <div
//                     className="h-2 bg-blue-500 rounded-full"
//                     style={{ width: `${waterPct}%` }}
//                   />
//                 </div>
//                 <div className="mt-3 flex gap-2">
//                   {[200, 300, 500].map((amt) => (
//                     <button
//                       key={amt}
//                       onClick={() => addWater(amt)}
//                       className="px-3 py-1 text-xs rounded-md border hover:bg-gray-50"
//                     >
//                       +{amt}ml
//                     </button>
//                   ))}
//                   <button
//                     onClick={resetWater}
//                     className="ml-auto px-3 py-1 text-xs rounded-md border hover:bg-gray-50"
//                   >
//                     Reset
//                   </button>
//                 </div>
//               </div>

//               {/* Nutrition */}
//               <div className="rounded-xl border bg-white p-4 shadow-sm">
//                 <div className="flex items-center justify-between">
//                   <p className="text-sm text-gray-500">Nutrition today</p>
//                   <LuFlame className="text-orange-500" />
//                 </div>
//                 <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3">
//                   <div className="rounded-lg border p-3 bg-orange-50 border-orange-200 text-center">
//                     <p className="text-xs text-gray-600">Calories</p>
//                     <p className="text-lg font-semibold mt-0.5">
//                       {meal.calories} kcal
//                     </p>
//                   </div>
//                   <div className="rounded-lg border p-3 bg-emerald-50 border-emerald-200 text-center">
//                     <p className="text-xs text-gray-600">Protein</p>
//                     <p className="text-lg font-semibold mt-0.5">
//                       {meal.protein} g
//                     </p>
//                   </div>
//                   <div className="rounded-lg border p-3 bg-yellow-50 border-yellow-200 text-center">
//                     <p className="text-xs text-gray-600">Fat</p>
//                     <p className="text-lg font-semibold mt-0.5">
//                       {meal.fat} g
//                     </p>
//                   </div>
//                   <div className="rounded-lg border p-3 bg-blue-50 border-blue-200 text-center">
//                     <p className="text-xs text-gray-600">Carbs</p>
//                     <p className="text-lg font-semibold mt-0.5">
//                       {meal.carbs} g
//                     </p>
//                   </div>
//                 </div>
//                 <div className="mt-3 flex gap-2">
//                   <button
//                     onClick={quickAddMeal}
//                     className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border hover:bg-gray-50"
//                   >
//                     <LuListTodo /> Quick add
//                   </button>
//                   <Link
//                     to="/food-log"
//                     className="px-3 py-1.5 rounded-md border hover:bg-gray-50"
//                   >
//                     Open food log
//                   </Link>
//                   <Link
//                     to="/food-checker"
//                     className="px-3 py-1.5 rounded-md border hover:bg-gray-50"
//                   >
//                     Food log checker
//                   </Link>
//                 </div>
//               </div>
//             </div>

//             {/* Workout */}
//             <div className="rounded-xl border bg-white p-4 shadow-sm">
//               <div className="flex items-center justify-between">
//                 <h3 className="font-semibold">Today’s workout</h3>
//                 <Link
//                   to="/schedule"
//                   className="text-sm text-blue-600 hover:underline"
//                 >
//                   View schedule
//                 </Link>
//               </div>
//               {todayWorkout ? (
//                 <div className="mt-2 grid grid-cols-1 sm:grid-cols-4 gap-3">
//                   <div className="rounded-lg border p-3">
//                     <p className="text-xs text-gray-500">Title</p>
//                     <p className="font-medium">{todayWorkout.title}</p>
//                   </div>
//                   <div className="rounded-lg border p-3">
//                     <p className="text-xs text-gray-500">Focus</p>
//                     <p className="font-medium">{todayWorkout.focus}</p>
//                   </div>
//                   <div className="rounded-lg border p-3">
//                     <p className="text-xs text-gray-500">Duration</p>
//                     <p className="font-medium">
//                       {todayWorkout.durationMin} min
//                     </p>
//                   </div>
//                   <div className="rounded-lg border p-3">
//                     <p className="text-xs text-gray-500">Scheduled</p>
//                     <p className="font-medium">{todayWorkout.scheduledAt}</p>
//                   </div>
//                 </div>
//               ) : (
//                 <p className="text-sm text-gray-500 mt-2">
//                   No workout scheduled for today.
//                 </p>
//               )}
//               <div className="mt-3">
//                 <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-blue-600 text-white">
//                   <LuDumbbell /> Start workout
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Other Sections */}
//         {active !== "dashboard" && (
//           <div className="bg-white shadow-md rounded-2xl p-6">
//             <h2 className="text-lg font-semibold mb-2">
//               {menuItems.find((m) => m.id === active)?.label}
//             </h2>
//             <p className="text-gray-600">
//               This is the <span className="font-semibold">{active}</span> section content.
//             </p>
//            </div>
//         )}
//       </main>
//     </div>
//   );
// }

// import React, { useEffect, useMemo, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import {
//   LuDroplet,
//   LuFlame,
//   LuDumbbell,
//   LuTrendingUp,
//   LuGamepad2,
//   LuCamera,
//   LuListTodo,
//   LuUser,
//   LuLogOut,
//   LuTrash2,
//   LuPencil,
//   LuPlus,
// } from "react-icons/lu";

// /* Mock user and API fetchers — replace with real context/services */
// const useUser = () => ({
//   id: "u_1",
//   name: "Alex Morgan",
//   email: "alex@example.com",
//   avatarUrl: "",
// });

// const fetchTodayWorkout = async () => ({
//   title: "Upper Body Strength",
//   durationMin: 45,
//   focus: "Chest/Back",
//   scheduledAt: "6:30 PM",
// });

// const fetchTodayQuote = async () => {
//   const quotes = [
//     { q: "The only bad workout is the one that didn't happen.", a: "Unknown" },
//     { q: "You don’t have to be extreme, just consistent.", a: "Unknown" },
//     { q: "Progress, not perfection.", a: "Unknown" },
//     { q: "Strive for progress, not perfection.", a: "Unknown" },
//   ];
//   return quotes[Math.floor(Math.random() * quotes.length)];
// };

// /* Small circular progress component for the streak ring */
// function CircleProgress({
//   percent = 0,
//   size = 64,
//   stroke = 8,
//   trackColor = "rgba(255, 255, 255, 0.1)",
//   barColor = "#8b5cf6",
//   children,
// }) {
//   const r = (size - stroke) / 2;
//   const c = 2 * Math.PI * r;
//   const dash = c - (percent / 100) * c;
//   return (
//     <svg width={size} height={size} className="shrink-0">
//       <circle
//         cx={size / 2}
//         cy={size / 2}
//         r={r}
//         stroke={trackColor}
//         strokeWidth={stroke}
//         fill="none"
//       />
//       <circle
//         cx={size / 2}
//         cy={size / 2}
//         r={r}
//         stroke={barColor}
//         strokeWidth={stroke}
//         fill="none"
//         strokeDasharray={c}
//         strokeDashoffset={dash}
//         strokeLinecap="round"
//         transform={`rotate(-90 ${size / 2} ${size / 2})`}
//         className="transition-all duration-500"
//       />
//       {children && (
//         <foreignObject x="0" y="0" width={size} height={size}>
//           <div className="w-full h-full flex items-center justify-center text-xs text-white">
//             {children}
//           </div>
//         </foreignObject>
//       )}
//     </svg>
//   );
// }

// const StatCard = ({
//   icon,
//   title,
//   value,
//   unit,
//   colorClass,
//   bgColorClass,
// }) => (
//   <div
//     className={`rounded-xl p-4 text-center transition-all duration-300 ${bgColorClass}`}
//   >
//     <div
//       className={`mx-auto h-10 w-10 mb-2 rounded-full flex items-center justify-center ${colorClass}`}
//     >
//       {icon}
//     </div>
//     <p className="text-lg font-bold text-white">
//       {value} <span className="text-sm font-normal text-gray-300">{unit}</span>
//     </p>
//     <p className="text-xs text-gray-400">{title}</p>
//   </div>
// );

// export default function UserDashboard() {
//   const user = useUser();
//   const navigate = useNavigate();

//   const [active, setActive] = useState("dashboard");
//   const [showProfileMenu, setShowProfileMenu] = useState(false);

//   const menuItems = [
//     { id: "dashboard", label: "Dashboard", icon: LuTrendingUp },
//     { id: "pose", label: "Pose Detection", icon: LuCamera },
//     { id: "nutrition", label: "Nutrition", icon: LuFlame },
//     { id: "gamification", label: "Challenges", icon: LuGamepad2 },
//     { id: "workout", label: "Workouts", icon: LuDumbbell },
//     { id: "progress", label: "Progress", icon: LuListTodo },
//   ];

//   // Daily quote
//   const [quote, setQuote] = useState({ q: "", a: "" });
//   useEffect(() => {
//     (async () => setQuote(await fetchTodayQuote()))();
//   }, []);

//   // Streak State
//   const [showStreak, setShowStreak] = useState(false);
//   const [days, setDays] = useState([
//     { d: "Mon", done: true },
//     { d: "Tue", done: true },
//     { d: "Wed", done: false },
//     { d: "Thu", done: true },
//     { d: "Fri", done: true },
//     { d: "Sat", done: false },
//     { d: "Sun", done: false },
//   ]);
//   const streak = useMemo(() => {
//     let s = 0;
//     for (let i = days.length - 1; i >= 0; i--) {
//       if (days[i].done) s++;
//       else break;
//     }
//     return s;
//   }, [days]);

//   // Nutrition state
//   const [meal, setMeal] = useState({ calories: 0, protein: 0, fat: 0, carbs: 0 });

//   // Water intake
//   const [waterGoal, setWaterGoal] = useState(3500);
//   const [waterMl, setWaterMl] = useState(0);
//   const waterPct = useMemo(() => {
//     if (!waterGoal || waterGoal <= 0) return 0;
//     return Math.min(100, Math.round((waterMl / waterGoal) * 100));
//   }, [waterMl, waterGoal]);

//   // Workout
//   const [todayWorkout, setTodayWorkout] = useState(null);
//   useEffect(() => {
//     (async () => setTodayWorkout(await fetchTodayWorkout()))();
//   }, []);

//   // Handlers
//   const toggleDay = (idx) => {
//     setDays((arr) => arr.map((it, i) => (i === idx ? { ...it, done: !it.done } : it)));
//   };
//   const addWater = (amt) => setWaterMl((v) => Math.max(0, v + amt));
//   const quickAddMeal = () => {
//     setMeal((m) => ({
//       calories: m.calories + 450,
//       protein: m.protein + 30,
//       fat: m.fat + 12,
//       carbs: m.carbs + 45,
//     }));
//   };
//   const onLogout = () => navigate("/login");

//   const GlowCard = ({ children, className = "" }) => (
//     <div
//       className={`relative bg-gray-800/50 border border-gray-700 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-purple-500/20 hover:scale-[1.02] ${className}`}
//     >
//       <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-blue-500 rounded-2xl opacity-0 hover:opacity-75 transition-opacity duration-300 blur"></div>
//       <div className="relative p-5 h-full">{children}</div>
//     </div>
//   );

//   return (
//     <div className="flex h-screen bg-gray-900 text-white font-sans">
//       {/* Sidebar */}
//       <aside className="w-64 bg-gray-800/80 backdrop-blur-sm p-5 flex flex-col border-r border-gray-700">
//         <div className="relative mb-8">
//           <button
//             onClick={() => setShowProfileMenu((p) => !p)}
//             className="flex items-center gap-3 w-full text-left p-2 rounded-lg hover:bg-gray-700/50 transition-colors"
//           >
//             <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center overflow-hidden">
//               {user.avatarUrl ? (
//                 <img src={user.avatarUrl} alt="avatar" className="w-full h-full object-cover" />
//               ) : (
//                 <LuUser size={20} />
//               )}
//             </div>
//             <div>
//               <p className="text-sm font-semibold">{user.name}</p>
//               <p className="text-xs text-gray-400">{user.email}</p>
//             </div>
//           </button>
//           {showProfileMenu && (
//             <div className="absolute mt-2 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-2xl z-20 animate-fade-in-down">
//               <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-purple-600/50 hover:text-white transition-colors">
//                 <LuUser /> Profile
//               </button>
//               <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-purple-600/50 hover:text-white transition-colors">
//                 <LuPencil /> Update
//               </button>
//               <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-500 hover:bg-red-500/20 transition-colors">
//                 <LuTrash2 /> Delete
//               </button>
//             </div>
//           )}
//         </div>
//         <nav className="flex flex-col gap-2 flex-1">
//           {menuItems.map((item) => {
//             const Icon = item.icon;
//             const isActive = active === item.id;
//             return (
//               <button
//                 key={item.id}
//                 onClick={() => setActive(item.id)}
//                 aria-pressed={isActive}
//                 className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-300 text-sm font-medium ${
//                   isActive
//                     ? "bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-lg shadow-purple-500/30"
//                     : "text-gray-400 hover:bg-gray-700/50 hover:text-white"
//                 }`}
//               >
//                 <Icon className="w-5 h-5" />
//                 <span>{item.label}</span>
//               </button>
//             );
//           })}
//         </nav>
//         <div className="mt-auto">
//           <button
//             onClick={onLogout}
//             className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-gray-700/50 hover:text-white transition-colors text-sm"
//           >
//             <LuLogOut /> Logout
//           </button>
//         </div>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 p-8 overflow-y-auto">
//         <h1 className="text-3xl font-bold capitalize mb-8">
//           {menuItems.find((m) => m.id === active)?.label}
//         </h1>

//         {active === "dashboard" && (
//           <div className="space-y-8 animate-fade-in">
//             <div className="bg-gradient-to-r from-purple-800/50 to-indigo-800/50 rounded-2xl p-6 border border-purple-700/50 shadow-lg">
//               <p className="text-sm text-gray-300">Daily Motivation</p>
//               <p className="mt-2 text-xl font-semibold text-white">“{quote.q}”</p>
//               <p className="text-right text-sm text-gray-400">— {quote.a}</p>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
//               {/* Streak Card */}
//               <div className="relative col-span-1 md:col-span-2 xl:col-span-2 bg-gray-800/50 border border-gray-700 rounded-2xl shadow-lg p-5 flex flex-col justify-center items-center h-64 overflow-hidden">
//                 <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-2xl opacity-0 hover:opacity-75 transition-opacity duration-300 blur"></div>
//                 <div className="relative w-full h-full flex flex-col items-center justify-center">
//                   {showStreak ? (
//                     <div className="w-full text-center">
//                       <h3 className="font-semibold mb-4">Weekly Progress</h3>
//                       <div className="flex justify-center items-center gap-2 overflow-x-auto pb-2">
//                         {days.map((day, idx) => (
//                           <div key={idx} className="flex flex-col items-center gap-1 shrink-0">
//                             <CircleProgress
//                               percent={day.done ? 100 : 5}
//                               size={50}
//                               stroke={5}
//                               barColor={day.done ? "#10b981" : "#4b5563"}
//                             >
//                               <span className={`text-xs font-bold ${day.done ? "text-emerald-400" : "text-gray-400"}`}>
//                                 {day.d}
//                               </span>
//                             </CircleProgress>
//                             <button onClick={() => toggleDay(idx)} className="text-xs text-blue-400 hover:underline">
//                               {day.done ? "Undo" : "Mark"}
//                             </button>
//                           </div>
//                         ))}
//                       </div>
//                       <button onClick={() => setShowStreak(false)} className="mt-4 text-sm text-gray-400 hover:text-white">
//                         Back to Streak
//                       </button>
//                     </div>
//                   ) : (
//                     <div className="text-center cursor-pointer" onClick={() => setShowStreak(true)}>
//                       <p className="text-gray-400 text-sm">Current Streak</p>
//                       <p className="text-6xl font-bold text-teal-400 my-2">{streak}</p>
//                       <p className="text-lg text-white">Day{streak !== 1 && "s"}</p>
//                       <span className="mt-4 inline-block text-xs text-blue-400 hover:underline">
//                         View Weekly Progress
//                       </span>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* Water Card */}
//               <GlowCard className="flex flex-col">
//                 <div className="flex items-center justify-between mb-4">
//                   <h3 className="font-semibold">Water Intake</h3>
//                   <LuDroplet className="text-blue-400" />
//                 </div>
//                 <div className="flex items-center gap-4 my-auto">
//                   <div className="relative">
//                     <CircleProgress percent={100} size={80} stroke={8} trackColor="rgba(59, 130, 246, 0.2)" />
//                     <div className="absolute inset-0">
//                       <CircleProgress percent={waterPct} size={80} stroke={8} barColor="#3b82f6" />
//                     </div>
//                     <div className="absolute inset-0 flex items-center justify-center text-lg font-bold">
//                       {waterPct}%
//                     </div>
//                   </div>
//                   <div className="flex-1">
//                     <p className="text-2xl font-bold">
//                       {waterMl}
//                       <span className="text-sm text-gray-400"> / {waterGoal}ml</span>
//                     </p>
//                     <div className="mt-2 flex gap-2">
//                       {[150, 250, 500].map((amt) => (
//                         <button key={amt} onClick={() => addWater(amt)} className="p-2 rounded-full bg-blue-500/20 hover:bg-blue-500/40 transition-colors">
//                           <LuPlus size={12} />
//                         </button>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//               </GlowCard>

//               {/* Nutrition Card */}
//               <GlowCard className="flex flex-col">
//                 <div className="flex items-center justify-between mb-4">
//                   <h3 className="font-semibold">Nutrition</h3>
//                   <LuFlame className="text-orange-400" />
//                 </div>
//                 <div className="grid grid-cols-2 gap-3 my-auto">
//                   <StatCard icon={<LuFlame size={16} />} title="Calories" value={meal.calories} unit="kcal" colorClass="text-orange-400" bgColorClass="bg-orange-500/10" />
//                   <StatCard icon={<LuDumbbell size={16} />} title="Protein" value={meal.protein} unit="g" colorClass="text-emerald-400" bgColorClass="bg-emerald-500/10" />
//                   <StatCard icon={<div className="font-bold text-xs">F</div>} title="Fat" value={meal.fat} unit="g" colorClass="text-yellow-400" bgColorClass="bg-yellow-500/10" />
//                   <StatCard icon={<div className="font-bold text-xs">C</div>} title="Carbs" value={meal.carbs} unit="g" colorClass="text-sky-400" bgColorClass="bg-sky-500/10" />
//                 </div>
//                 <button onClick={quickAddMeal} className="mt-4 w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-gray-700/50 hover:bg-gray-700 transition-colors text-sm">
//                   <LuPlus /> Quick Add
//                 </button>
//               </GlowCard>
//             </div>

//             {/* Workout Section */}
//             <GlowCard>
//               <div className="flex items-center justify-between">
//                 <h3 className="font-semibold text-lg">Today’s Workout</h3>
//                 <Link to="/schedule" className="text-sm text-blue-400 hover:underline">
//                   View Schedule
//                 </Link>
//               </div>
//               {todayWorkout ? (
//                 <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-center">
//                   <div className="rounded-lg bg-gray-800 p-4">
//                     <p className="text-xs text-gray-400">Title</p>
//                     <p className="font-medium mt-1">{todayWorkout.title}</p>
//                   </div>
//                   <div className="rounded-lg bg-gray-800 p-4">
//                     <p className="text-xs text-gray-400">Focus</p>
//                     <p className="font-medium mt-1">{todayWorkout.focus}</p>
//                   </div>
//                   <div className="rounded-lg bg-gray-800 p-4">
//                     <p className="text-xs text-gray-400">Duration</p>
//                     <p className="font-medium mt-1">{todayWorkout.durationMin} min</p>
//                   </div>
//                   <div className="rounded-lg bg-gray-800 p-4">
//                     <p className="text-xs text-gray-400">Scheduled</p>
//                     <p className="font-medium mt-1">{todayWorkout.scheduledAt}</p>
//                   </div>
//                 </div>
//               ) : (
//                 <p className="text-sm text-gray-400 mt-4">No workout scheduled for today.</p>
//               )}
//               <div className="mt-5">
//                 <button className="inline-flex items-center gap-2 px-6 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 text-white font-semibold shadow-lg hover:scale-105 transition-transform">
//                   <LuDumbbell /> Start Workout
//                 </button>
//               </div>
//             </GlowCard>
//           </div>
//         )}

//         {/* Other Sections */}
//         {active !== "dashboard" && (
//           <div className="bg-gray-800/50 border border-gray-700 shadow-lg rounded-2xl p-8 animate-fade-in">
//             <h2 className="text-xl font-semibold mb-4 text-white">
//               {menuItems.find((m) => m.id === active)?.label}
//             </h2>
//             <p className="text-gray-300">
//               This is the <span className="font-semibold text-purple-400">{active}</span> section content.
//             </p>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }

// import React, { useEffect, useMemo, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import {
//   LuDroplet,
//   LuFlame,
//   LuDumbbell,
//   LuTrendingUp,
//   LuGamepad2,
//   LuCamera,
//   LuListTodo,
//   LuUser,
//   LuLogOut,
//   LuTrash2,
//   LuPencil,
//   LuPlus,
//   LuX,
// } from "react-icons/lu";

// /* Mock user and API fetchers — replace with real context/services */
// const useUser = () => ({
//   id: "u_1",
//   name: "Alex Morgan",
//   email: "alex@example.com",
//   avatarUrl: "",
// });
// const fetchTodayWorkout = async () => ({
//   title: "Upper Body Strength",
//   durationMin: 45,
//   focus: "Chest/Back",
//   scheduledAt: "6:30 PM",
// });
// const fetchTodayQuote = async () => {
//   const quotes = [
//     { q: "The only bad workout is the one that didn't happen.", a: "Unknown" },
//     { q: "You don’t have to be extreme, just consistent.", a: "Unknown" },
//     { q: "Progress, not perfection.", a: "Unknown" },
//   ];
//   return quotes[Math.floor(Math.random() * quotes.length)];
// };

// /* Small circular progress component for the streak ring */
// function CircleProgress({
//   percent = 0,
//   size = 64,
//   stroke = 8,
//   trackColor = "rgba(255, 255, 255, 0.1)",
//   barColor = "#8b5cf6",
//   children,
// }) {
//   const r = (size - stroke) / 2;
//   const c = 2 * Math.PI * r;
//   const dash = c - (percent / 100) * c;
//   return (
//     <svg width={size} height={size} className="shrink-0">
//       <circle cx={size / 2} cy={size / 2} r={r} stroke={trackColor} strokeWidth={stroke} fill="none" />
//       <circle
//         cx={size / 2}
//         cy={size / 2}
//         r={r}
//         stroke={barColor}
//         strokeWidth={stroke}
//         fill="none"
//         strokeDasharray={c}
//         strokeDashoffset={dash}
//         strokeLinecap="round"
//         transform={`rotate(-90 ${size / 2} ${size / 2})`}
//         className="transition-all duration-500"
//       />
//       {children && (
//         <foreignObject x="0" y="0" width={size} height={size}>
//           <div className="w-full h-full flex items-center justify-center text-xs text-white">{children}</div>
//         </foreignObject>
//       )}
//     </svg>
//   );
// }

// const StatCard = ({ icon, title, value, unit, colorClass, bgColorClass }) => (
//   <div className={`rounded-xl p-4 text-center transition-all duration-300 ${bgColorClass}`}>
//     <div className={`mx-auto h-10 w-10 mb-2 rounded-full flex items-center justify-center ${colorClass}`}>{icon}</div>
//     <p className="text-lg font-bold text-white">
//       {value} <span className="text-sm font-normal text-gray-300">{unit}</span>
//     </p>
//     <p className="text-xs text-gray-400">{title}</p>
//   </div>
// );

// export default function UserDashboard() {
//   const user = useUser();
//   const navigate = useNavigate();
//   const [active, setActive] = useState("dashboard");
//   const [showProfileMenu, setShowProfileMenu] = useState(false);
//   const menuItems = [
//     { id: "dashboard", label: "Dashboard", icon: LuTrendingUp },
//     { id: "pose", label: "Pose Detection", icon: LuCamera },
//     { id: "nutrition", label: "Nutrition", icon: LuFlame },
//     { id: "gamification", label: "Challenges", icon: LuGamepad2 },
//     { id: "workout", label: "Workouts", icon: LuDumbbell },
//     { id: "progress", label: "Progress", icon: LuListTodo },
//   ];

//   const [quote, setQuote] = useState({ q: "", a: "" });
//   useEffect(() => { (async () => setQuote(await fetchTodayQuote()))(); }, []);

//   const [showStreak, setShowStreak] = useState(false);
//   const [days, setDays] = useState([
//     { d: "Mon", done: true }, { d: "Tue", done: true }, { d: "Wed", done: false },
//     { d: "Thu", done: true }, { d: "Fri", done: true }, { d: "Sat", done: false },
//     { d: "Sun", done: false },
//   ]);
//   const streak = useMemo(() => {
//     let s = 0;
//     for (let i = days.length - 1; i >= 0; i--) { if (days[i].done) s++; else break; }
//     return s;
//   }, [days]);

//   const [meal, setMeal] = useState({ calories: 0, protein: 0, fat: 0, carbs: 0 });
//   const [waterGoal, setWaterGoal] = useState(3500);
//   const [waterMl, setWaterMl] = useState(0);
//   const waterPct = useMemo(() => {
//     if (!waterGoal || waterGoal <= 0) return 0;
//     return Math.min(100, Math.round((waterMl / waterGoal) * 100));
//   }, [waterMl, waterGoal]);

//   const [todayWorkout, setTodayWorkout] = useState(null);
//   useEffect(() => { (async () => setTodayWorkout(await fetchTodayWorkout()))(); }, []);

//   const toggleDay = (idx) => setDays((arr) => arr.map((it, i) => (i === idx ? { ...it, done: !it.done } : it)));
//   const addWater = (amt) => setWaterMl((v) => Math.max(0, v + amt));
//   const quickAddMeal = () => setMeal((m) => ({ calories: m.calories + 450, protein: m.protein + 30, fat: m.fat + 12, carbs: m.carbs + 45 }));
//   const onLogout = () => navigate("/login");

//   const GlowCard = ({ children, className = "" }) => (
//     <div className={`relative bg-gray-800/50 border border-gray-700 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-purple-500/20 hover:scale-[1.02] ${className}`}>
//       <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-blue-500 rounded-2xl opacity-0 hover:opacity-75 transition-opacity duration-300 blur"></div>
//       <div className="relative p-5 h-full">{children}</div>
//     </div>
//   );

//   return (
//     <div className="flex h-screen bg-gray-900 text-white font-sans">
//       <aside className="w-64 bg-gray-800/80 backdrop-blur-sm p-5 flex flex-col border-r border-gray-700">
//         <div className="relative mb-8">
//           <button onClick={() => setShowProfileMenu((p) => !p)} className="flex items-center gap-3 w-full text-left p-2 rounded-lg hover:bg-gray-700/50 transition-colors">
//             <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center overflow-hidden">
//               {user.avatarUrl ? <img src={user.avatarUrl} alt="avatar" className="w-full h-full object-cover" /> : <LuUser size={20} />}
//             </div>
//             <div>
//               <p className="text-sm font-semibold">{user.name}</p>
//               <p className="text-xs text-gray-400">{user.email}</p>
//             </div>
//           </button>
//           {showProfileMenu && (
//             <div className="absolute mt-2 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-2xl z-20 animate-fade-in-down">
//               <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-purple-600/50 hover:text-white transition-colors"><LuUser /> Profile</button>
//               <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-purple-600/50 hover:text-white transition-colors"><LuPencil /> Update</button>
//               <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-500 hover:bg-red-500/20 transition-colors"><LuTrash2 /> Delete</button>
//             </div>
//           )}
//         </div>
//         <nav className="flex flex-col gap-2 flex-1">
//           {menuItems.map((item) => (
//             <button key={item.id} onClick={() => setActive(item.id)} aria-pressed={active === item.id}
//               className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-300 text-sm font-medium ${active === item.id ? "bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-lg shadow-purple-500/30" : "text-gray-400 hover:bg-gray-700/50 hover:text-white"}`}>
//               <item.icon className="w-5 h-5" /><span>{item.label}</span>
//             </button>
//           ))}
//         </nav>
//         <div className="mt-auto">
//           <button onClick={onLogout} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-gray-700/50 hover:text-white transition-colors text-sm"><LuLogOut /> Logout</button>
//         </div>
//       </aside>

//       <main className="flex-1 p-8 overflow-y-auto">
//         <h1 className="text-3xl font-bold capitalize mb-8">{menuItems.find((m) => m.id === active)?.label}</h1>
//         {active === "dashboard" && (
//           <div className="space-y-8 animate-fade-in">
//             <div className="bg-gradient-to-r from-purple-800/50 to-indigo-800/50 rounded-2xl p-6 border border-purple-700/50 shadow-lg">
//               <p className="text-sm text-gray-300">Daily Motivation</p>
//               <p className="mt-2 text-xl font-semibold text-white">“{quote.q}”</p>
//               <p className="text-right text-sm text-gray-400">— {quote.a}</p>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//               {/* === COMPACT STREAK CARD START === */}
//               <div className="relative w-80 h-80 bg-gray-800/50 border border-gray-700 rounded-2xl shadow-lg p-5 flex justify-center items-center mx-auto">
//                 <div className="relative w-full h-full flex flex-col items-center justify-center">
//                   <div className={`text-center cursor-pointer transition-all duration-500 ${showStreak ? 'opacity-0 scale-75 pointer-events-none' : 'opacity-100 scale-100'}`} onClick={() => setShowStreak(true)}>
//                     <p className="text-gray-400 text-sm">Current Streak</p>
//                     <p className="text-7xl font-bold text-teal-400 my-2">{streak}</p>
//                     <p className="text-xl text-white">Day{streak !== 1 && "s"}</p>
//                     <span className="mt-4 inline-block text-sm text-blue-400 hover:underline">View Streak</span>
//                   </div>

//                   <div className={`absolute top-1/2 left-1/2 w-64 h-64 -mt-32 -ml-32 transition-all duration-500 ${showStreak ? 'opacity-100 scale-100' : 'opacity-0 scale-50 pointer-events-none'}`}>
//                     {days.map((day, idx) => {
//                       const angle = (idx / days.length) * 360 - 90;
//                       return (
//                         <div key={idx} className="absolute w-16 h-16 top-1/2 left-1/2 -m-8"
//                           style={{ transform: `rotate(${angle}deg) translate(100px) rotate(${-angle}deg)`, transition: `transform 0.5s ${idx * 0.05}s` }}>
//                           <div className="flex flex-col items-center cursor-pointer transition-transform duration-300 hover:scale-110" onClick={() => toggleDay(idx)}>
//                             <CircleProgress percent={day.done ? 100 : 5} size={60} stroke={6} barColor={day.done ? "#10b981" : "#4b5563"}>
//                               <span className={`text-sm font-bold ${day.done ? "text-emerald-400" : "text-gray-400"}`}>{day.d}</span>
//                             </CircleProgress>
//                           </div>
//                         </div>
//                       );
//                     })}
//                     <button onClick={() => setShowStreak(false)} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-gray-900 rounded-full p-2 hover:bg-gray-700 transition"><LuX className="text-white" /></button>
//                   </div>
//                 </div>
//               </div>
//               {/* === COMPACT STREAK CARD END === */}

//               <GlowCard>
//                 <div className="flex flex-col h-full">
//                   <div className="flex items-center justify-between mb-4"><h3 className="font-semibold">Water Intake</h3><LuDroplet className="text-blue-400" /></div>
//                   <div className="flex items-center gap-4 my-auto">
//                     <div className="relative"><CircleProgress percent={100} size={80} stroke={8} trackColor="rgba(59, 130, 246, 0.2)" /><div className="absolute inset-0"><CircleProgress percent={waterPct} size={80} stroke={8} barColor="#3b82f6" /></div><div className="absolute inset-0 flex items-center justify-center text-lg font-bold">{waterPct}%</div></div>
//                     <div className="flex-1">
//                       <p className="text-2xl font-bold">{waterMl}<span className="text-sm text-gray-400"> / {waterGoal}ml</span></p>
//                       <div className="mt-2 flex gap-2">{[150, 250, 500].map((amt) => (<button key={amt} onClick={() => addWater(amt)} className="p-2 rounded-full bg-blue-500/20 hover:bg-blue-500/40 transition-colors"><LuPlus size={12} /></button>))}</div>
//                     </div>
//                   </div>
//                 </div>
//               </GlowCard>

//               <GlowCard>
//                 <div className="flex flex-col h-full">
//                   <div className="flex items-center justify-between mb-4"><h3 className="font-semibold">Nutrition</h3><LuFlame className="text-orange-400" /></div>
//                   <div className="grid grid-cols-2 gap-3 my-auto">
//                     <StatCard icon={<LuFlame size={16} />} title="Calories" value={meal.calories} unit="kcal" colorClass="text-orange-400" bgColorClass="bg-orange-500/10" />
//                     <StatCard icon={<LuDumbbell size={16} />} title="Protein" value={meal.protein} unit="g" colorClass="text-emerald-400" bgColorClass="bg-emerald-500/10" />
//                     <StatCard icon={<div className="font-bold text-xs">F</div>} title="Fat" value={meal.fat} unit="g" colorClass="text-yellow-400" bgColorClass="bg-yellow-500/10" />
//                     <StatCard icon={<div className="font-bold text-xs">C</div>} title="Carbs" value={meal.carbs} unit="g" colorClass="text-sky-400" bgColorClass="bg-sky-500/10" />
//                   </div>
//                   <button onClick={quickAddMeal} className="mt-4 w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-gray-700/50 hover:bg-gray-700 transition-colors text-sm"><LuPlus /> Quick Add</button>
//                 </div>
//               </GlowCard>
//             </div>

//             <GlowCard>
//               <div className="flex items-center justify-between"><h3 className="font-semibold text-lg">Today’s Workout</h3><Link to="/schedule" className="text-sm text-blue-400 hover:underline">View Schedule</Link></div>
//               {todayWorkout ? (
//                 <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-center">
//                   <div className="rounded-lg bg-gray-800 p-4"><p className="text-xs text-gray-400">Title</p><p className="font-medium mt-1">{todayWorkout.title}</p></div>
//                   <div className="rounded-lg bg-gray-800 p-4"><p className="text-xs text-gray-400">Focus</p><p className="font-medium mt-1">{todayWorkout.focus}</p></div>
//                   <div className="rounded-lg bg-gray-800 p-4"><p className="text-xs text-gray-400">Duration</p><p className="font-medium mt-1">{todayWorkout.durationMin} min</p></div>
//                   <div className="rounded-lg bg-gray-800 p-4"><p className="text-xs text-gray-400">Scheduled</p><p className="font-medium mt-1">{todayWorkout.scheduledAt}</p></div>
//                 </div>
//               ) : <p className="text-sm text-gray-400 mt-4">No workout scheduled for today.</p>}
//               <div className="mt-5"><button className="inline-flex items-center gap-2 px-6 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 text-white font-semibold shadow-lg hover:scale-105 transition-transform"><LuDumbbell /> Start Workout</button></div>
//             </GlowCard>
//           </div>
//         )}
//         {active !== "dashboard" && (
//           <div className="bg-gray-800/50 border border-gray-700 shadow-lg rounded-2xl p-8 animate-fade-in">
//             <h2 className="text-xl font-semibold mb-4 text-white">{menuItems.find((m) => m.id === active)?.label}</h2>
//             <p className="text-gray-300">This is the <span className="font-semibold text-purple-400">{active}</span> section content.</p>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }

// import React, { useEffect, useMemo, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import {
//   LuDroplet,
//   LuFlame,
//   LuDumbbell,
//   LuTrendingUp,
//   LuGamepad2,
//   LuCamera,
//   LuListTodo,
//   LuUser,
//   LuLogOut,
//   LuTrash2,
//   LuPencil,
//   LuPlus,
//   LuX,
//   LuSettings,
//   LuRotateCcw,
// } from "react-icons/lu";

// /* Mock user and API fetchers — replace with real context/services */
// const useUser = () => ({
//   id: "u_1",
//   name: "Alex Morgan",
//   email: "alex@example.com",
//   avatarUrl: "",
// });

// const fetchTodayWorkout = async () => ({
//   title: "Upper Body Strength",
//   durationMin: 45,
//   focus: "Chest/Back",
//   scheduledAt: "6:30 PM",
// });

// const fetchTodayQuote = async () => {
//   const quotes = [
//     { q: "The only bad workout is the one that didn't happen.", a: "Unknown" },
//     { q: "You don't have to be extreme, just consistent.", a: "Unknown" },
//     { q: "Progress, not perfection.", a: "Unknown" },
//   ];
//   return quotes[Math.floor(Math.random() * quotes.length)];
// };

// /* Small circular progress component for the streak ring */
// function CircleProgress({
//   percent = 0,
//   size = 64,
//   stroke = 8,
//   trackColor = "rgba(255, 255, 255, 0.1)",
//   barColor = "#8b5cf6",
//   children,
// }) {
//   const r = (size - stroke) / 2;
//   const c = 2 * Math.PI * r;
//   const dash = c - (percent / 100) * c;
//   return (
//     <svg width={size} height={size} className="shrink-0">
//       <circle cx={size / 2} cy={size / 2} r={r} stroke={trackColor} strokeWidth={stroke} fill="none" />
//       <circle
//         cx={size / 2}
//         cy={size / 2}
//         r={r}
//         stroke={barColor}
//         strokeWidth={stroke}
//         fill="none"
//         strokeDasharray={c}
//         strokeDashoffset={dash}
//         strokeLinecap="round"
//         transform={`rotate(-90 ${size / 2} ${size / 2})`}
//         className="transition-all duration-500"
//       />
//       {children && (
//         <foreignObject x="0" y="0" width={size} height={size}>
//           <div className="w-full h-full flex items-center justify-center text-xs text-white">{children}</div>
//         </foreignObject>
//       )}
//     </svg>
//   );
// }

// const StatCard = ({ icon, title, value, unit, colorClass, bgColorClass }) => (
//   <div className={`rounded-xl p-4 text-center transition-all duration-300 ${bgColorClass}`}>
//     <div className={`mx-auto h-10 w-10 mb-2 rounded-full flex items-center justify-center ${colorClass}`}>{icon}</div>
//     <p className="text-lg font-bold text-white">
//       {value} <span className="text-sm font-normal text-gray-300">{unit}</span>
//     </p>
//     <p className="text-xs text-gray-400">{title}</p>
//   </div>
// );

// export default function UserDashboard() {
//   const user = useUser();
//   const navigate = useNavigate();
//   const [active, setActive] = useState("dashboard");
//   const [showProfileMenu, setShowProfileMenu] = useState(false);

//   const menuItems = [
//     { id: "dashboard", label: "Dashboard", icon: LuTrendingUp },
//     { id: "pose", label: "Pose Detection", icon: LuCamera },
//     { id: "nutrition", label: "Nutrition", icon: LuFlame },
//     { id: "gamification", label: "Challenges", icon: LuGamepad2 },
//     { id: "workout", label: "Workouts", icon: LuDumbbell },
//     { id: "progress", label: "Progress", icon: LuListTodo },
//   ];

//   const [quote, setQuote] = useState({ q: "", a: "" });
//   useEffect(() => {
//     (async () => {
//       try {
//         setQuote(await fetchTodayQuote());
//       } catch (error) {
//         console.error('Failed to fetch quote:', error);
//         setQuote({
//           q: "Stay consistent with your fitness journey.",
//           a: "Alpha-Fit"
//         });
//       }
//     })();  }, []);
//   const [showStreak, setShowStreak] = useState(false);
//   const [days, setDays] = useState([
//     { d: "Mon", done: true },
//     { d: "Tue", done: true },
//     { d: "Wed", done: true },
//     { d: "Thu", done: false },
//     { d: "Fri", done: false },
//     { d: "Sat", done: false },
//     { d: "Sun", done: false },
//   ]);

//   // Enhanced streak calculation - finds the current active streak
//   const streak = useMemo(() => {
//     const today = new Date().getDay(); // 0 = Sunday, 1 = Monday, etc.
//     const dayOrder = [1, 2, 3, 4, 5, 6, 0]; // Mon, Tue, Wed, Thu, Fri, Sat, Sun
//     const todayIndex = dayOrder.indexOf(today);

//     let currentStreak = 0;

//     // Count backwards from today to find current streak
//     for (let i = 0; i <= todayIndex; i++) {
//       const dayIndex = (todayIndex - i + days.length) % days.length;
//       if (days[dayIndex].done) {
//         currentStreak++;
//       } else {
//         break;
//       }
//     }

//     return currentStreak;
//   }, [days]);

//   const [meal, setMeal] = useState({ calories: 0, protein: 0, fat: 0, carbs: 0 });

//   // Water tracking with goal management
//   const [waterGoal, setWaterGoal] = useState(3500);
//   const [waterMl, setWaterMl] = useState(0);
//   const [showWaterSettings, setShowWaterSettings] = useState(false);
//   const [tempGoal, setTempGoal] = useState(waterGoal);

//   const waterPct = useMemo(() => {
//     if (!waterGoal || waterGoal <= 0) return 0;
//     return Math.min(100, Math.round((waterMl / waterGoal) * 100));
//   }, [waterMl, waterGoal]);

//   const [todayWorkout, setTodayWorkout] = useState(null);

//   // useEffect(() => {
//   //   (async () => setTodayWorkout(await fetchTodayWorkout()))();
//   // }, []);

//     useEffect(() => {
//     (async () => {
//       try {
//         setTodayWorkout(await fetchTodayWorkout());
//       } catch (error) {
//         console.error('Failed to fetch workout:', error);
//         setTodayWorkout(null);
//       }
//     })();
//   }, []);

//   // Enhanced functions
//   const toggleDay = (idx) => {
//     setDays((arr) => arr.map((it, i) => (i === idx ? { ...it, done: !it.done } : it)));
//   };

//   const addWater = (amt) => setWaterMl((v) => Math.max(0, v + amt));

//   const resetWater = () => setWaterMl(0);

//   const saveWaterGoal = () => {
//     setWaterGoal(tempGoal);
//     setShowWaterSettings(false);
//   };

//   const resetWaterGoal = () => {
//     setWaterGoal(3500);
//     setTempGoal(3500);
//     setShowWaterSettings(false);
//   };

//   const quickAddMeal = () => setMeal((m) => ({
//     calories: m.calories + 450,
//     protein: m.protein + 30,
//     fat: m.fat + 12,
//     carbs: m.carbs + 45
//   }));

//   const onLogout = () => navigate("/login");

//   const GlowCard = ({ children, className = "" }) => (
//     <div className={`relative bg-gray-800/50 border border-gray-700 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-purple-500/20 hover:scale-[1.02] ${className}`}>
//       <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-blue-500 rounded-2xl opacity-0 hover:opacity-75 transition-opacity duration-300 blur"></div>
//       <div className="relative p-5 h-full">{children}</div>
//     </div>
//   );

//   return (
//     <div className="flex h-screen bg-gray-900 text-white font-sans">
//       <aside className="w-64 bg-gray-800/80 backdrop-blur-sm p-5 flex flex-col border-r border-gray-700">
//         <div className="relative mb-8">
//           <button onClick={() => setShowProfileMenu((p) => !p)} className="flex items-center gap-3 w-full text-left p-2 rounded-lg hover:bg-gray-700/50 transition-colors">
//             <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center overflow-hidden">
//               {user.avatarUrl ? <img src={user.avatarUrl} alt="avatar" className="w-full h-full object-cover" /> : <LuUser size={20} />}
//             </div>
//             <div>
//               <p className="text-sm font-semibold">{user.name}</p>
//               <p className="text-xs text-gray-400">{user.email}</p>
//             </div>
//           </button>
//           {showProfileMenu && (
//             <div className="absolute mt-2 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-2xl z-20 animate-fade-in-down">
//               <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-purple-600/50 hover:text-white transition-colors"><LuUser /> Profile</button>
//               <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-purple-600/50 hover:text-white transition-colors"><LuPencil /> Update</button>
//               <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-500 hover:bg-red-500/20 transition-colors"><LuTrash2 /> Delete</button>
//             </div>
//           )}
//         </div>

//         <nav className="flex flex-col gap-2 flex-1">
//           {menuItems.map((item) => (
//             <button key={item.id} onClick={() => setActive(item.id)} aria-pressed={active === item.id}
//               className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-300 text-sm font-medium ${active === item.id ? "bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-lg shadow-purple-500/30" : "text-gray-400 hover:bg-gray-700/50 hover:text-white"}`}>
//               <item.icon className="w-5 h-5" /><span>{item.label}</span>
//             </button>
//           ))}
//         </nav>

//         <div className="mt-auto">
//           <button onClick={onLogout} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-gray-700/50 hover:text-white transition-colors text-sm"><LuLogOut /> Logout</button>
//         </div>
//       </aside>

//       <main className="flex-1 p-8 overflow-y-auto">
//         <h1 className="text-3xl font-bold capitalize mb-8">{menuItems.find((m) => m.id === active)?.label}</h1>
//         {active === "dashboard" && (
//           <div className="space-y-8 animate-fade-in">
//             <div className="bg-gradient-to-r from-purple-800/50 to-indigo-800/50 rounded-2xl p-6 border border-purple-700/50 shadow-lg">
//               <p className="text-sm text-gray-300">Daily Motivation</p>
//               <p className="mt-2 text-xl font-semibold text-white">"{quote.q}"</p>
//               <p className="text-right text-sm text-gray-400">— {quote.a}</p>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//               {/* Enhanced Streak Card */}
//               <div className="relative w-80 h-80 bg-gray-800/50 border border-gray-700 rounded-2xl shadow-lg p-5 flex justify-center items-center mx-auto">
//                 <div className="relative w-full h-full flex flex-col items-center justify-center">
//                   <div className={`text-center cursor-pointer transition-all duration-500 ${showStreak ? 'opacity-0 scale-75 pointer-events-none' : 'opacity-100 scale-100'}`} onClick={() => setShowStreak(true)}>
//                     <p className="text-gray-400 text-sm">Current Streak</p>
//                     <p className="text-7xl font-bold text-teal-400 my-2">{streak}</p>
//                     <p className="text-xl text-white">Day{streak !== 1 && "s"}</p>
//                     <span className="mt-4 inline-block text-sm text-blue-400 hover:underline">View Streak</span>
//                   </div>

//                   <div className={`absolute top-1/2 left-1/2 w-64 h-64 -mt-32 -ml-32 transition-all duration-500 ${showStreak ? 'opacity-100 scale-100' : 'opacity-0 scale-50 pointer-events-none'}`}>
//                     {days.map((day, idx) => {
//                       const angle = (idx / days.length) * 360 - 90;
//                       return (
//                         <div key={idx} className="absolute w-16 h-16 top-1/2 left-1/2 -m-8"
//                           style={{ transform: `rotate(${angle}deg) translate(100px) rotate(${-angle}deg)`, transition: `transform 0.5s ${idx * 0.05}s` }}>
//                           <div className="flex flex-col items-center cursor-pointer transition-transform duration-300 hover:scale-110" onClick={() => toggleDay(idx)}>
//                             <CircleProgress percent={day.done ? 100 : 5} size={60} stroke={6} barColor={day.done ? "#10b981" : "#4b5563"}>
//                               <span className={`text-sm font-bold ${day.done ? "text-emerald-400" : "text-gray-400"}`}>{day.d}</span>
//                             </CircleProgress>
//                           </div>
//                         </div>
//                       );
//                     })}
//                     <button onClick={() => setShowStreak(false)} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-gray-900 rounded-full p-2 hover:bg-gray-700 transition"><LuX className="text-white" /></button>
//                   </div>
//                 </div>
//               </div>

//               {/* Enhanced Water Card with Goal Management */}
//               <GlowCard>
//                 <div className="flex flex-col h-full">
//                   <div className="flex items-center justify-between mb-4">
//                     <h3 className="font-semibold">Water Intake</h3>
//                     <div className="flex gap-2">
//                       <button
//                         onClick={() => setShowWaterSettings(!showWaterSettings)}
//                         className="text-blue-400 hover:text-blue-300 transition-colors"
//                       >
//                         <LuSettings size={16} />
//                       </button>
//                       <LuDroplet className="text-blue-400" />
//                     </div>
//                   </div>

//                   {showWaterSettings && (
//                     <div className="mb-4 p-3 bg-gray-700/50 rounded-lg">
//                       <p className="text-xs text-gray-400 mb-2">Daily Goal (ml)</p>
//                       <input
//                         type="number"
//                         value={tempGoal}
//                         onChange={(e) => setTempGoal(Number(e.target.value))}
//                         className="w-full p-2 bg-gray-800 rounded text-sm"
//                         min="500"
//                         max="10000"
//                         step="250"
//                       />
//                       <div className="flex gap-2 mt-2">
//                         <button
//                           onClick={saveWaterGoal}
//                           className="flex-1 px-3 py-1 bg-blue-600 hover:bg-blue-500 rounded text-xs transition-colors"
//                         >
//                           Save
//                         </button>
//                         <button
//                           onClick={resetWaterGoal}
//                           className="px-3 py-1 bg-gray-600 hover:bg-gray-500 rounded text-xs transition-colors"
//                         >
//                           <LuRotateCcw size={12} />
//                         </button>
//                       </div>
//                     </div>
//                   )}

//                   <div className="flex items-center gap-4 my-auto">
//                     <div className="relative">
//                       <CircleProgress percent={100} size={80} stroke={8} trackColor="rgba(59, 130, 246, 0.2)" />
//                       <div className="absolute inset-0">
//                         <CircleProgress percent={waterPct} size={80} stroke={8} barColor="#3b82f6" />
//                       </div>
//                       <div className="absolute inset-0 flex items-center justify-center text-lg font-bold">{waterPct}%</div>
//                     </div>
//                     <div className="flex-1">
//                       <p className="text-2xl font-bold">{waterMl}<span className="text-sm text-gray-400"> / {waterGoal}ml</span></p>
//                       <div className="mt-2 flex gap-2">
//                         {[150, 250, 500].map((amt) => (
//                           <button
//                             key={amt}
//                             onClick={() => addWater(amt)}
//                             className="p-2 rounded-full bg-blue-500/20 hover:bg-blue-500/40 transition-colors text-xs"
//                           >
//                             +{amt}
//                           </button>
//                         ))}
//                         <button
//                           onClick={resetWater}
//                           className="p-2 rounded-full bg-red-500/20 hover:bg-red-500/40 transition-colors"
//                         >
//                           <LuRotateCcw size={12} />
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </GlowCard>

//               <GlowCard>
//                 <div className="flex flex-col h-full">
//                   <div className="flex items-center justify-between mb-4"><h3 className="font-semibold">Nutrition</h3><LuFlame className="text-orange-400" /></div>
//                   <div className="grid grid-cols-2 gap-3 my-auto">
//                     <StatCard icon={<LuFlame size={16} />} title="Calories" value={meal.calories} unit="kcal" colorClass="text-orange-400" bgColorClass="bg-orange-500/10" />
//                     <StatCard icon={<LuDumbbell size={16} />} title="Protein" value={meal.protein} unit="g" colorClass="text-emerald-400" bgColorClass="bg-emerald-500/10" />
//                     <StatCard icon={<div className="font-bold text-xs">F</div>} title="Fat" value={meal.fat} unit="g" colorClass="text-yellow-400" bgColorClass="bg-yellow-500/10" />
//                     <StatCard icon={<div className="font-bold text-xs">C</div>} title="Carbs" value={meal.carbs} unit="g" colorClass="text-sky-400" bgColorClass="bg-sky-500/10" />
//                   </div>
//                   <button onClick={quickAddMeal} className="mt-4 w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-gray-700/50 hover:bg-gray-700 transition-colors text-sm"><LuPlus /> Quick Add</button>
//                 </div>
//               </GlowCard>
//             </div>

//             {/* Today's Workout - No Glow Effect */}
//             <div className="bg-gray-800/50 border border-gray-700 rounded-2xl shadow-lg p-6">
//               <div className="flex items-center justify-between">
//                 <h3 className="font-semibold text-lg">Today's Workout</h3>
//                 <Link to="/schedule" className="text-sm text-blue-400 hover:underline">View Schedule</Link>
//               </div>
//               {todayWorkout ? (
//                 <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-center">
//                   <div className="rounded-lg bg-gray-800 p-4"><p className="text-xs text-gray-400">Title</p><p className="font-medium mt-1">{todayWorkout.title}</p></div>
//                   <div className="rounded-lg bg-gray-800 p-4"><p className="text-xs text-gray-400">Focus</p><p className="font-medium mt-1">{todayWorkout.focus}</p></div>
//                   <div className="rounded-lg bg-gray-800 p-4"><p className="text-xs text-gray-400">Duration</p><p className="font-medium mt-1">{todayWorkout.durationMin} min</p></div>
//                   <div className="rounded-lg bg-gray-800 p-4"><p className="text-xs text-gray-400">Scheduled</p><p className="font-medium mt-1">{todayWorkout.scheduledAt}</p></div>
//                 </div>
//               ) : <p className="text-sm text-gray-400 mt-4">No workout scheduled for today.</p>}
//               <div className="mt-5">
//                 <button className="inline-flex items-center gap-2 px-6 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 text-white font-semibold shadow-lg hover:scale-105 transition-transform">
//                   <LuDumbbell /> Start Workout
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//         {active !== "dashboard" && (
//           <div className="bg-gray-800/50 border border-gray-700 shadow-lg rounded-2xl p-8 animate-fade-in">
//             <h2 className="text-xl font-semibold mb-4 text-white">{menuItems.find((m) => m.id === active)?.label}</h2>
//             <p className="text-gray-300">This is the <span className="font-semibold text-purple-400">{active}</span> section content.</p>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }

// import React from "react";
// import { Routes, Route, Navigate } from "react-router-dom";
// import Sidebar from "../../components/sidebar/Sidebar";
// import MotivationBanner from "../../components/dashboard/MotivationBanner";
// import StreakCard from "../../components/dashboard/StreakCard";
// import WaterCard from "../../components/dashboard/WaterCard";
// import NutritionCard from "../../components/dashboard/NutritionCard";
// import WorkoutCard from "../../components/dashboard/WorkoutCard";

// export default function UserDashboard() {
//   return (
//     <div className="flex h-screen bg-gray-900 text-white">
//       {/* Sidebar */}
//       <Sidebar />

//       {/* Main Content */}
//       <main className="flex-1 p-8 overflow-y-auto">
//         <Routes>
//           <Route
//             path="/"
//             element={
//               <div className="space-y-8">
//                 <MotivationBanner />
//                 <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//                   <StreakCard />
//                   <WaterCard />
//                   <NutritionCard />
//                 </div>
//                 <WorkoutCard />
//               </div>
//             }
//           />

//           <Route path="/pose-detection" element={<div>Pose Detection Page</div>} />
//           <Route path="/nutrition" element={<div>Nutrition Page</div>} />
//           <Route path="/challenges" element={<div>Challenges Page</div>} />
//           <Route path="/workouts" element={<div>Workouts Page</div>} />
//           <Route path="/progress" element={<div>Progress Page</div>} />
//           <Route path="*" element={<Navigate to="/user/dashboard" />} />
//         </Routes>
//       </main>
//     </div>
//   );
// }

// import React, { useState, useEffect } from "react";
// import { Routes, Route, Navigate } from "react-router-dom";
// import Sidebar from "../../components/sidebar/sidebar";
// import MotivationBanner from "../../components/dashboard/MotivationBanner";
// import StreakCard from "../../components/dashboard/StreakCard";
// import WaterCard from "../../components/dashboard/WaterCard";
// import NutritionCard from "../../components/dashboard/NutritionCard";
// import WorkoutCard from "../../components/dashboard/WorkoutCard";

// // Import Modals
// import ProfileModal from "../../components/modals/ProfileModal";
// import UpdateModal from "../../components/modals/UpdateModal";
// import DeleteModal from "../../components/modals/DeleteModal";

// export default function UserDashboard() {
//   const [user, setUser] = useState(null);

//   // Modal States - Controlled at Dashboard level
//   const [showProfileModal, setShowProfileModal] = useState(false);
//   const [showUpdateModal, setShowUpdateModal] = useState(false);
//   const [showDeleteModal, setShowDeleteModal] = useState(false);

//   // Load user data on mount
//   useEffect(() => {
//     const userData = JSON.parse(localStorage.getItem("user"));
//     setUser(userData);
//   }, []);

//   // Modal Handlers - Pass these to Sidebar
//   const handleOpenProfile = () => {
//     setShowProfileModal(true);
//   };

//   const handleOpenUpdate = () => {
//     setShowUpdateModal(true);
//   };

//   const handleOpenDelete = () => {
//     setShowDeleteModal(true);
//   };

//   return (
//     <div className="flex h-screen bg-gray-900 text-white">
//       {/* Sidebar - Pass modal handlers */}
//       <Sidebar
//         user={user}
//         onOpenProfile={handleOpenProfile}
//         onOpenUpdate={handleOpenUpdate}
//         onOpenDelete={handleOpenDelete}
//       />

//       {/* Main Content */}
//       <main className="flex-1 p-8 overflow-y-auto">
//         <Routes>
//           <Route
//             path="/"
//             element={
//               <div className="space-y-8">
//                 <MotivationBanner />
//                 <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//                   <StreakCard />
//                   <WaterCard />
//                   <NutritionCard />
//                 </div>
//                 <WorkoutCard />
//               </div>
//             }
//           />

//           <Route path="/pose-detection" element={<div>Pose Detection Page</div>} />
//           <Route path="/nutrition" element={<div>Nutrition Page</div>} />
//           <Route path="/challenges" element={<div>Challenges Page</div>} />
//           <Route path="/workouts" element={<div>Workouts Page</div>} />
//           <Route path="/progress" element={<div>Progress Page</div>} />
//           <Route path="*" element={<Navigate to="/user/dashboard" />} />
//         </Routes>
//       </main>

//       {/* Modals - Rendered at Dashboard level (above everything) */}
//       {showProfileModal && (
//         <ProfileModal
//           user={user}
//           onClose={() => setShowProfileModal(false)}
//         />
//       )}

//       {showUpdateModal && (
//         <UpdateModal
//           user={user}
//           onClose={() => setShowUpdateModal(false)}
//         />
//       )}

//       {showDeleteModal && (
//         <DeleteModal
//           user={user}
//           onClose={() => setShowDeleteModal(false)}
//         />
//       )}
//     </div>
//   );
// }

// import React, { useState, useEffect } from "react";
// import { Routes, Route, Navigate } from "react-router-dom";
// import Sidebar from "../../components/sidebar/sidebar";
// import MotivationBanner from "../../components/dashboard/MotivationBanner";
// import StreakCard from "../../components/dashboard/StreakCard";
// import WaterCard from "../../components/dashboard/WaterIntakeCard";
// import NutritionCard from "../../components/dashboard/CaloriesCard";
// import WorkoutCard from "../../components/dashboard/TodayWorkoutCard";

// // Import Page Components
// import ProfileModal from "../../components/modals/ProfileModal";

// // Import Modals (only Update and Delete now)
// import UpdateModal from "../../components/modals/UpdateModal";
// import DeleteModal from "../../components/modals/DeleteModal";

// export default function UserDashboard() {
//   const [user, setUser] = useState(null);
//   const [currentView, setCurrentView] = useState('dashboard'); // 'dashboard' or 'profile'

//   // Modal States
//   const [showUpdateModal, setShowUpdateModal] = useState(false);
//   const [showDeleteModal, setShowDeleteModal] = useState(false);

//   // Load user data on mount
//   useEffect(() => {
//     const userData = JSON.parse(localStorage.getItem("user"));
//     setUser(userData);
//   }, []);

//   // View Handlers
//   const handleShowProfile = () => {
//     setCurrentView('profile');
//   };

//   const handleBackToDashboard = () => {
//     setCurrentView('dashboard');
//   };

//   // Modal Handlers
//   const handleOpenUpdate = () => {
//     setShowUpdateModal(true);
//   };

//   const handleOpenDelete = () => {
//     setShowDeleteModal(true);
//   };

//   return (
//     <div className="flex h-screen bg-gray-900 text-white">
//       {/* Sidebar - Pass handlers */}
//       <Sidebar
//         user={user}
//         onOpenProfile={handleShowProfile}
//         onOpenUpdate={handleOpenUpdate}
//         onOpenDelete={handleOpenDelete}
//       />

//       {/* Main Content */}
//       <main className="flex-1 overflow-y-auto">
//         {currentView === 'profile' ? (
//           <ProfileModal user={user} onBack={handleBackToDashboard} />
//         ) : (
//           <div className="p-8 space-y-8">
//             <MotivationBanner />
//             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//               <StreakCard />
//               <WaterCard />
//               <NutritionCard />
//             </div>
//             <WorkoutCard />
//           </div>
//         )}
//       </main>

//       {/* Modals - Only Update and Delete */}
//       {showUpdateModal && (
//         <UpdateModal
//           user={user}
//           onClose={() => setShowUpdateModal(false)}
//         />
//       )}

//       {showDeleteModal && (
//         <DeleteModal
//           user={user}
//           onClose={() => setShowDeleteModal(false)}
//         />
//       )}
//     </div>
//   );
// }

// import React, { useEffect, useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Sidebar from "../../components/sidebar/sidebar";

// // Import Dashboard Components
// import MotivationBanner from "../../components/dashboard/MotivationBanner";
// import StreakCard from "../../components/dashboard/StreakCard";
// import WaterCard from "../../components/dashboard/WaterCard";
// import NutritionCard from "../../components/dashboard/NutritionCard";
// import WorkoutCard from "../../components/dashboard/WorkoutCard";

// // Import Page Component
// import NutritionPage from "../user/NutritionPage";
// import ProfilePage from "../../components/modals/ProfileModal";
// import PoseDetectionPage from "../user/PoseDetectionPage";
// import WorkoutPage from "../user/WorkoutPage";

// // Import Modals
// import UpdateModal from "../../components/modals/UpdateModal";
// import DeleteModal from "../../components/modals/DeleteModal";

// export default function UserDashboard() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [activePage, setActivePage] = useState("dashboard"); // State for active page

//   // Modal States
//   const [showUpdateModal, setShowUpdateModal] = useState(false);
//   const [showDeleteModal, setShowDeleteModal] = useState(false);

//   // Load user data on mount
//   useEffect(() => {
//     const userData = JSON.parse(localStorage.getItem("user"));
//     setUser(userData);
//   }, []);

//   // Page Navigation Handler
//   const handlePageChange = (pageId) => {
//     setActivePage(pageId);
//   };

//   // Profile Handler
//   const handleShowProfile = () => {
//     setActivePage("profile");
//   };

//   // Back to Dashboard Handler
//   const handleBackToDashboard = () => {
//     setActivePage("dashboard");
//   };

//   // Modal Handlers
//   const handleOpenUpdate = () => {
//     setShowUpdateModal(true);
//   };

//   const handleOpenDelete = () => {
//     setShowDeleteModal(true);
//   };

//   // Render Active Page Content
//   const renderPageContent = () => {
//     switch (activePage) {
//       case "dashboard":
//         return (
//           <div className="space-y-8 animate-fadeIn">
//             <MotivationBanner />
//             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//               <StreakCard />
//               <WaterCard />
//               <NutritionCard />
//             </div>
//             <WorkoutCard />
//           </div>
//         );

//       case "profile":
//         return <ProfilePage user={user} onBack={handleBackToDashboard} />;

//       case "pose-detection":
//         return <PoseDetectionPage />;
//       case "pose-detection":
//         return (
//           <div className="bg-gray-800/50 border border-gray-700 shadow-lg rounded-2xl p-8 animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">
//               Pose Detection
//             </h2>
//             <p className="text-gray-300">
//               Real-time pose detection and form analysis using AI. Track your
//               exercise form and get instant feedback.
//             </p>
//             <div className="mt-6 p-6 bg-gray-900/50 rounded-xl">
//               <p className="text-sm text-gray-400">Feature coming soon...</p>
//             </div>
//           </div>
//         );

//       case "nutrition":
//         // Render the full Nutrition page component here
//         return <NutritionPage />;

//       case "nutrition":
//         return (
//           <div className="bg-gray-800/50 border border-gray-700 shadow-lg rounded-2xl p-8 animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">
//               Nutrition
//             </h2>
//             <p className="text-gray-300">
//               Track your daily meals, calories, and macronutrients. Plan your
//               diet according to your fitness goals.
//             </p>
//             <div className="mt-6 p-6 bg-gray-900/50 rounded-xl">
//               <p className="text-sm text-gray-400">
//                 Nutrition tracking features...
//               </p>
//             </div>
//           </div>
//         );

//       case "challenges":
//         return (
//           <div className="bg-gray-800/50 border border-gray-700 shadow-lg rounded-2xl p-8 animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">
//               Challenges
//             </h2>
//             <p className="text-gray-300">
//               Join fitness challenges, compete with friends, and earn
//               achievements. Stay motivated with gamification.
//             </p>
//             <div className="mt-6 p-6 bg-gray-900/50 rounded-xl">
//               <p className="text-sm text-gray-400">
//                 Challenge system coming soon...
//               </p>
//             </div>
//           </div>
//         );

//       case "workout":
//         return <WorkoutPage />;
//       case "workouts":
//         return (
//           <div className="bg-gray-800/50 border border-gray-700 shadow-lg rounded-2xl p-8 animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">Workouts</h2>
//             <p className="text-gray-300">
//               Browse workout plans, create custom routines, and track your
//               training sessions.
//             </p>
//             <div className="mt-6 p-6 bg-gray-900/50 rounded-xl">
//               <p className="text-sm text-gray-400">
//                 Workout library and tracking...
//               </p>
//             </div>
//           </div>
//         );

//       case "progress":
//         return (
//           <div className="bg-gray-800/50 border border-gray-700 shadow-lg rounded-2xl p-8 animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">Progress</h2>
//             <p className="text-gray-300">
//               View your fitness journey with detailed analytics, charts, and
//               progress photos.
//             </p>
//             <div className="mt-6 p-6 bg-gray-900/50 rounded-xl">
//               <p className="text-sm text-gray-400">
//                 Progress tracking and analytics...
//               </p>
//             </div>
//           </div>
//         );

//       default:
//         return (
//           <div className="bg-gray-800/50 border border-gray-700 shadow-lg rounded-2xl p-8 animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">
//               Page Not Found
//             </h2>
//             <p className="text-gray-300">
//               The requested page could not be found.
//             </p>
//           </div>
//         );
//     }
//   };

//   return (
//     <div className="flex h-screen bg-gray-900 text-white overflow-hidden">
//       {/* Sidebar */}
//       <Sidebar
//         user={user}
//         activePage={activePage}
//         onPageChange={handlePageChange}
//         onOpenProfile={handleShowProfile}
//         onOpenUpdate={handleOpenUpdate}
//         onOpenDelete={handleOpenDelete}
//       />

//       {/* Main Content Area */}
//       <main className="flex-1 p-8 overflow-y-auto">{renderPageContent()}</main>

//       {/* Modals */}
//       {showUpdateModal && (
//         <UpdateModal user={user} onClose={() => setShowUpdateModal(false)} />
//       )}

//       {showDeleteModal && (
//         <DeleteModal user={user} onClose={() => setShowDeleteModal(false)} />
//       )}
//     </div>
//   );
// }

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// // Layout
// import Sidebar from "../../components/sidebar/sidebar";

// // Dashboard Widgets
// import MotivationBanner from "../../components/dashboard/MotivationBanner";
// import StreakCard from "../../components/dashboard/StreakCard";
// import WaterCard from "../../components/dashboard/WaterCard";
// import NutritionCard from "../../components/dashboard/NutritionCard";
// import WorkoutCard from "../../components/dashboard/WorkoutCard";

// // Full Pages
// import NutritionPage from "../user/NutritionPage";
// import ProfilePage from "../../components/modals/ProfileModal";
// import PoseDetectionPage from "../user/PoseDetectionPage";
// import WorkoutPage from "../user/WorkoutPage";

// // Modals
// import UpdateModal from "../../components/modals/UpdateModal";
// import DeleteModal from "../../components/modals/DeleteModal";

// export default function UserDashboard() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [activePage, setActivePage] = useState("dashboard");

//   // Modals
//   const [showUpdateModal, setShowUpdateModal] = useState(false);
//   const [showDeleteModal, setShowDeleteModal] = useState(false);

//   // Load user on mount
//   useEffect(() => {
//     const userData = JSON.parse(localStorage.getItem("user"));
//     setUser(userData);
//   }, []);

//   // Handlers
//   const handlePageChange = (pageId) => setActivePage(pageId);
//   const handleShowProfile = () => setActivePage("profile");
//   const handleBackToDashboard = () => setActivePage("dashboard");

//   const handleOpenUpdate = () => setShowUpdateModal(true);
//   const handleOpenDelete = () => setShowDeleteModal(true);

//   // ✅ Render Page Content
//   const renderPageContent = () => {
//     switch (activePage) {
//       case "dashboard":
//         return (
//           <div className="space-y-8 animate-fadeIn">
//             <MotivationBanner />
//             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//               <StreakCard />
//               <WaterCard />
//               <NutritionCard />
//             </div>
//             <WorkoutCard />
//           </div>
//         );

//       case "profile":
//         return <ProfilePage user={user} onBack={handleBackToDashboard} />;

//       case "pose-detection":
//         return (
//           <div className="animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">🎥 Pose Detection</h2>
//             <PoseDetectionPage />
//           </div>
//         );

//       case "nutrition":
//         return (
//           <div className="animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">🍎 Nutrition</h2>
//             <NutritionPage />
//           </div>
//         );

//       case "challenges":
//         return (
//           <div className="bg-gray-800/50 border border-gray-700 shadow-lg rounded-2xl p-8 animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">🔥 Challenges</h2>
//             <p className="text-gray-300">
//               Join fitness challenges, compete with friends, and earn achievements.
//               Stay motivated with gamification.
//             </p>
//             <div className="mt-6 p-6 bg-gray-900/50 rounded-xl">
//               <p className="text-sm text-gray-400">Challenge system coming soon...</p>
//             </div>
//           </div>
//         );

//       case "workouts":
//         return (
//           <div className="animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">🏋️ Workouts</h2>
//             <WorkoutPage />
//           </div>
//         );

//       case "progress":
//         return (
//           <div className="bg-gray-800/50 border border-gray-700 shadow-lg rounded-2xl p-8 animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">📈 Progress</h2>
//             <p className="text-gray-300">
//               View your fitness journey with detailed analytics, charts, and progress
//               photos.
//             </p>
//             <div className="mt-6 p-6 bg-gray-900/50 rounded-xl">
//               <p className="text-sm text-gray-400">
//                 Progress tracking and analytics coming soon...
//               </p>
//             </div>
//           </div>
//         );

//       default:
//         return (
//           <div className="bg-gray-800/50 border border-gray-700 shadow-lg rounded-2xl p-8 animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">Page Not Found</h2>
//             <p className="text-gray-300">
//               The requested page could not be found. Please select from the sidebar.
//             </p>
//           </div>
//         );
//     }
//   };

//   // ✅ Render Layout
//   return (
//     <div className="flex h-screen bg-gray-900 text-white overflow-hidden">
//       {/* Sidebar */}
//       <Sidebar
//         user={user}
//         activePage={activePage}
//         onPageChange={handlePageChange}
//         onOpenProfile={handleShowProfile}
//         onOpenUpdate={handleOpenUpdate}
//         onOpenDelete={handleOpenDelete}
//       />

//       {/* Main Content */}
//       <main className="flex-1 p-8 overflow-y-auto">{renderPageContent()}</main>

//       {/* Modals */}
//       {showUpdateModal && (
//         <UpdateModal user={user} onClose={() => setShowUpdateModal(false)} />
//       )}
//       {showDeleteModal && (
//         <DeleteModal user={user} onClose={() => setShowDeleteModal(false)} />
//       )}
//     </div>
//   );
// }

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// // Layout
// import Sidebar from "../../components/sidebar/sidebar";

// // Dashboard Widgets
// import MotivationBanner from "../../components/dashboard/MotivationBanner";
// import StreakCard from "../../components/dashboard/StreakCard";
// import WaterCard from "../../components/dashboard/WaterCard";
// import NutritionCard from "../../components/dashboard/NutritionCard";
// import WorkoutCard from "../../components/dashboard/WorkoutCard";

// // Full Pages
// import NutritionPage from "../user/NutritionPage";
// import ProfilePage from "../../components/modals/ProfileModal";
// import PoseDetectionPage from "../user/PoseDetectionPage";
// import WorkoutPage from "../user/WorkoutPage";
// import ProgressPage from "../user/ProgressPage"; // ✅ NEW Progress Page

// // Modals
// import UpdateModal from "../../components/modals/UpdateModal";
// import DeleteModal from "../../components/modals/DeleteModal";

// export default function UserDashboard() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [activePage, setActivePage] = useState("dashboard");

//   // Modals
//   const [showUpdateModal, setShowUpdateModal] = useState(false);
//   const [showDeleteModal, setShowDeleteModal] = useState(false);

//   // Load user on mount
//   useEffect(() => {
//     const userData = JSON.parse(localStorage.getItem("user"));
//     setUser(userData);
//   }, []);

//   // Handlers
//   const handlePageChange = (pageId) => setActivePage(pageId);
//   const handleShowProfile = () => setActivePage("profile");
//   const handleBackToDashboard = () => setActivePage("dashboard");

//   const handleOpenUpdate = () => setShowUpdateModal(true);
//   const handleOpenDelete = () => setShowDeleteModal(true);

//   // ✅ Render Page Content
//   const renderPageContent = () => {
//     switch (activePage) {
//       case "dashboard":
//         return (
//           <div className="space-y-8 animate-fadeIn">
//             <MotivationBanner />
//             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//               <StreakCard />
//               <WaterCard />
//               <NutritionCard />
//             </div>
//             <WorkoutCard />
//           </div>
//         );

//       case "profile":
//         return <ProfilePage user={user} onBack={handleBackToDashboard} />;

//       case "pose-detection":
//         return (
//           <div className="animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">🎥 Pose Detection</h2>
//             <PoseDetectionPage />
//           </div>
//         );

//       case "nutrition":
//         return (
//           <div className="animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">🍎 Nutrition</h2>
//             <NutritionPage />
//           </div>
//         );

//       case "challenges":
//         return (
//           <div className="bg-gray-800/50 border border-gray-700 shadow-lg rounded-2xl p-8 animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">🔥 Challenges</h2>
//             <p className="text-gray-300">
//               Join fitness challenges, compete with friends, and earn achievements.
//               Stay motivated with gamification.
//             </p>
//             <div className="mt-6 p-6 bg-gray-900/50 rounded-xl">
//               <p className="text-sm text-gray-400">Challenge system coming soon...</p>
//             </div>
//           </div>
//         );

//       case "workouts":
//         return (
//           <div className="animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">🏋️ Workouts</h2>
//             <WorkoutPage />
//           </div>
//         );

//       case "progress":
//         return (
//           <div className="animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">📈 Progress Tracker</h2>
//             <ProgressPage /> {/* ✅ Replaces placeholder with real progress graphs */}
//           </div>
//         );

//       default:
//         return (
//           <div className="bg-gray-800/50 border border-gray-700 shadow-lg rounded-2xl p-8 animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">Page Not Found</h2>
//             <p className="text-gray-300">
//               The requested page could not be found. Please select from the sidebar.
//             </p>
//           </div>
//         );
//     }
//   };

//   // ✅ Render Layout
//   return (
//     <div className="flex h-screen bg-gray-900 text-white overflow-hidden">
//       {/* Sidebar */}
//       <Sidebar
//         user={user}
//         activePage={activePage}
//         onPageChange={handlePageChange}
//         onOpenProfile={handleShowProfile}
//         onOpenUpdate={handleOpenUpdate}
//         onOpenDelete={handleOpenDelete}
//       />

//       {/* Main Content */}
//       <main className="flex-1 p-8 overflow-y-auto">{renderPageContent()}</main>

//       {/* Modals */}
//       {showUpdateModal && (
//         <UpdateModal user={user} onClose={() => setShowUpdateModal(false)} />
//       )}
//       {showDeleteModal && (
//         <DeleteModal user={user} onClose={() => setShowDeleteModal(false)} />
//       )}
//     </div>
//   );
// }

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// // Layout
// import Sidebar from "../../components/sidebar/sidebar";

// // Dashboard Widgets
// import MotivationBanner from "../../components/dashboard/MotivationBanner";
// import StreakCard from "../../components/dashboard/StreakCard";
// import WaterCard from "../../components/dashboard/WaterCard";
// import NutritionCard from "../../components/dashboard/NutritionCard";
// import WorkoutCard from "../../components/dashboard/WorkoutCard";

// // Full Pages
// import NutritionPage from "../user/NutritionPage";
// import ProfilePage from "../../components/modals/ProfileModal";
// import PoseDetectionPage from "../user/PoseDetectionPage";
// import WorkoutPage from "../user/WorkoutPage";
// import ProgressPage from "../user/ProgressPage";
// import GamifiedPage from "../user/GamifiedPage"; // ✅ New Gamification Page

// // Modals
// import UpdateModal from "../../components/modals/UpdateModal";
// import DeleteModal from "../../components/modals/DeleteModal";

// export default function UserDashboard() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [activePage, setActivePage] = useState("dashboard");

//   // Modals
//   const [showUpdateModal, setShowUpdateModal] = useState(false);
//   const [showDeleteModal, setShowDeleteModal] = useState(false);

//   // Load user on mount
//   useEffect(() => {
//     const userData = JSON.parse(localStorage.getItem("user"));
//     setUser(userData);
//   }, []);

//   // Handlers
//   const handlePageChange = (pageId) => setActivePage(pageId);
//   const handleShowProfile = () => setActivePage("profile");
//   const handleBackToDashboard = () => setActivePage("dashboard");
//   const handleOpenUpdate = () => setShowUpdateModal(true);
//   const handleOpenDelete = () => setShowDeleteModal(true);

//   // ✅ Render Page Content
//   const renderPageContent = () => {
//     switch (activePage) {
//       case "dashboard":
//         return (
//           <div className="space-y-8 animate-fadeIn">
//             <MotivationBanner />
//             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//               <StreakCard />
//               <WaterCard />
//               <NutritionCard />
//             </div>
//             <WorkoutCard />
//           </div>
//         );

//       case "profile":
//         return <ProfilePage user={user} onBack={handleBackToDashboard} />;

//       case "pose-detection":
//         return (
//           <div className="animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">
//               🎥 Pose Detection
//             </h2>
//             <PoseDetectionPage />
//           </div>
//         );

//       case "nutrition":
//         return (
//           <div className="animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">
//               🍎 Nutrition
//             </h2>
//             <NutritionPage />
//           </div>
//         );

//       case "challenges":
//         return (
//           <div className="animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">
//               🏆 Fitness Challenges
//             </h2>
//             <GamifiedPage /> {/* ✅ Gamified Page integrated here */}
//           </div>
//         );

//       case "workouts":
//         return (
//           <div className="animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">🏋️ Workouts</h2>
//             <WorkoutPage />
//           </div>
//         );

//       case "progress":
//         return (
//           <div className="animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">📈 Progress Tracker</h2>
//             <ProgressPage />
//           </div>
//         );

//       default:
//         return (
//           <div className="bg-gray-800/50 border border-gray-700 shadow-lg rounded-2xl p-8 animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">Page Not Found</h2>
//             <p className="text-gray-300">
//               The requested page could not be found. Please select from the sidebar.
//             </p>
//           </div>
//         );
//     }
//   };

//   // ✅ Render Layout
//   return (
//     <div className="flex h-screen bg-gray-900 text-white overflow-hidden">
//       {/* Sidebar */}
//       <Sidebar
//         user={user}
//         activePage={activePage}
//         onPageChange={handlePageChange}
//         onOpenProfile={handleShowProfile}
//         onOpenUpdate={handleOpenUpdate}
//         onOpenDelete={handleOpenDelete}
//       />

//       {/* Main Content */}
//       <main className="flex-1 p-8 overflow-y-auto">{renderPageContent()}</main>

//       {/* Modals */}
//       {showUpdateModal && (
//         <UpdateModal user={user} onClose={() => setShowUpdateModal(false)} />
//       )}
//       {showDeleteModal && (
//         <DeleteModal user={user} onClose={() => setShowDeleteModal(false)} />
//       )}
//     </div>
//   );
// }

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// // Layout
// import Sidebar from "../../components/sidebar/sidebar";

// // Dashboard Widgets
// import MotivationBanner from "../../components/dashboard/MotivationBanner";
// import StreakCard from "../../components/dashboard/StreakCard";
// import WaterCard from "../../components/dashboard/WaterCard";
// import NutritionCard from "../../components/dashboard/NutritionCard";
// import WorkoutCard from "../../components/dashboard/WorkoutCard";

// // Full Pages
// import NutritionPage from "../user/NutritionPage";
// import ProfilePage from "../../components/modals/ProfileModal";
// import PoseDetectionPage from "../user/PoseDetectionPage";
// import WorkoutPage from "../user/WorkoutPage";
// import ProgressPage from "../user/ProgressPage";
// import GamifiedPage from "../user/GamifiedPage"; // ✅ New Gamification Page

// // Modals
// import UpdateModal from "../../components/modals/UpdateModal";
// import DeleteModal from "../../components/modals/DeleteModal";

// export default function UserDashboard() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [activePage, setActivePage] = useState("dashboard");

//   // Modals
//   const [showUpdateModal, setShowUpdateModal] = useState(false);
//   const [showDeleteModal, setShowDeleteModal] = useState(false);

//   // Load user on mount
//   useEffect(() => {
//     const userData = JSON.parse(localStorage.getItem("user"));
//     setUser(userData);
//   }, []);

//   // Handlers
//   const handlePageChange = (pageId) => setActivePage(pageId);
//   const handleShowProfile = () => setActivePage("profile");
//   const handleBackToDashboard = () => setActivePage("dashboard");
//   const handleOpenUpdate = () => setShowUpdateModal(true);
//   const handleOpenDelete = () => setShowDeleteModal(true);

//   // ✅ Render Page Content
//   const renderPageContent = () => {
//     switch (activePage) {
//       case "dashboard":
//         return (
//           <div className="space-y-8 animate-fadeIn">
//             <MotivationBanner />
//             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//               <StreakCard />
//               <WaterCard />
//               <NutritionCard />
//             </div>
//             <WorkoutCard />
//           </div>
//         );

//       case "profile":
//         return <ProfilePage user={user} onBack={handleBackToDashboard} />;

//       case "pose-detection":
//         return (
//           <div className="animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">🎥 Pose Detection</h2>
//             <PoseDetectionPage />
//           </div>
//         );

//       case "nutrition":
//         return (
//           <div className="animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">🍎 Nutrition</h2>
//             <NutritionPage />
//           </div>
//         );

//       case "challenges":
//         return (
//           <div className="animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-6 text-white flex items-center gap-2">
//               🏆 Fitness Challenges
//             </h2>
//             <GamifiedPage /> {/* ✅ Integrated here */}
//           </div>
//         );

//       case "workouts":
//         return (
//           <div className="animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">🏋️ Workouts</h2>
//             <WorkoutPage />
//           </div>
//         );

//       case "progress":
//         return (
//           <div className="animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">📈 Progress Tracker</h2>
//             <ProgressPage />
//           </div>
//         );

//       default:
//         return (
//           <div className="bg-gray-800/50 border border-gray-700 shadow-lg rounded-2xl p-8 animate-fadeIn">
//             <h2 className="text-2xl font-semibold mb-4 text-white">Page Not Found</h2>
//             <p className="text-gray-300">
//               The requested page could not be found. Please select from the sidebar.
//             </p>
//           </div>
//         );
//     }
//   };

//   // ✅ Render Layout
//   return (
//     <div className="flex min-h-screen bg-gray-900 text-white">
//       {/* Sidebar */}
//       <Sidebar
//         user={user}
//         activePage={activePage}
//         onPageChange={handlePageChange}
//         onOpenProfile={handleShowProfile}
//         onOpenUpdate={handleOpenUpdate}
//         onOpenDelete={handleOpenDelete}
//       />

//       {/* Main Content */}
//       <main className="flex-1 p-8 overflow-y-auto">{renderPageContent()}</main>

//       {/* Modals */}
//       {showUpdateModal && (
//         <UpdateModal user={user} onClose={() => setShowUpdateModal(false)} />
//       )}
//       {showDeleteModal && (
//         <DeleteModal user={user} onClose={() => setShowDeleteModal(false)} />
//       )}
//     </div>
//   );
// }

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

import React, { useEffect, useState, useContext } from "react"; // Added useContext
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../context/userContext"; // Import Context
import axios from "../../utils/axiosInstance";

// Layout & Navigation
import Sidebar from "../../components/sidebar/sidebar";

// Mission-Critical Widgets
import MotivationBanner from "../../components/dashboard/MotivationBanner";
import StreakCard from "../../components/dashboard/StreakCard";
import WaterCard from "../../components/dashboard/WaterCard";
import NutritionCard from "../../components/dashboard/NutritionCard";
import WorkoutCard from "../../components/dashboard/WorkoutCard";

// Sub-Modules
import NutritionPage from "../user/NutritionPage";
import ProfilePage from "../../components/modals/ProfileModal";
import PoseDetectionPage from "../user/PoseDetectionPage";
import NewWorkoutPage from "../user/WorkoutPage";
import ProgressPage from "../user/ProgressPage";
import GamifiedPage from "../user/GamifiedPage";

// System Modals
import UpdateModal from "../../components/modals/UpdateModal";
import DeleteModal from "../../components/modals/DeleteModal";
import WorkoutDashboard from "./WorkoutDash";

export default function UserDashboard() {
  const navigate = useNavigate();
  // const [user, setUser] = useState(null);
  const { user, loading } = useContext(UserContext);
  const [activePage, setActivePage] = useState("dashboard");
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [dashboardData, setDashboardData] = useState(null);
  const [workoutData, setWorkoutData] = useState(null);

  // useEffect(() => {
  //   const rawData = localStorage.getItem("user");
  //   if (rawData) {
  //     try {
  //       setUser(JSON.parse(rawData));
  //     } catch (e) {
  //       console.error("Critical: User Data Corruption");
  //     }
  //   }
  // }, []);

  // useEffect(() => {
  //   const fetchDashboard = async () => {
  //     try {
  //       const res = await axios.get("/dashboard");
  //       setDashboardData(res.data.data);
  //     } catch (error) {
  //       console.error("Dashboard Load Error:", error);
  //     }
  //   };

  //   fetchDashboard();
  // }, []);

  useEffect(() => {
    if (activePage === "dashboard") {
      const fetchDashboard = async () => {
        try {
          const res = await axios.get("/dashboard");
          setDashboardData(res.data.data);
        } catch (error) {
          console.error("Dashboard Load Error:", error);
        }
      };

      fetchDashboard();
    }
  }, [activePage]);
  useEffect(() => {
    const fetchWorkout = async () => {
      try {
        const res = await axios.get("/workout/summary");
        setWorkoutData(res.data.data);
      } catch (error) {
        console.error("Workout Summary Load Error:", error);
      }
    };

    if (activePage === "workouts-analytics") {
      fetchWorkout();
    }
  }, [activePage]);

  const handlePageChange = (pageId) => setActivePage(pageId);
  const handleShowProfile = () => setActivePage("profile");
  const handleBackToDashboard = () => setActivePage("dashboard");

  if (loading) {
    return (
      <div className="h-screen bg-black flex items-center justify-center">
        <div className="text-rose-600 font-black animate-pulse tracking-[0.5em]">
          INITIALIZING_SYSTEM...
        </div>
      </div>
    );
  }

  const renderPageContent = () => {
    console.log("ACTIVE PAGE:", activePage);
    switch (activePage) {
      case "dashboard":
        return (
          <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
            {/* 01. MOTIVATION DIRECTIVE */}
            <MotivationBanner />

            {/* 02. PRIMARY DIAGNOSTIC GRID */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-stretch">
              <div className="flex flex-col h-full">
                <StreakCard todayWorkoutPercent={user?.todayProgress || 0} />
              </div>
              <div className="flex flex-col h-full">
                {/* <NutritionCard /> */}
                <NutritionCard nutrition={dashboardData?.nutrition} />
              </div>
            </div>

            {/* 03. SECONDARY STATS */}
            <div className="grid grid-cols-1 gap-6">
              <WaterCard />
            </div>

            {/* 04. MISSION BRIEFING */}
            <WorkoutCard />
          </div>
        );

      case "profile":
        return (
          <ProfilePage
            user={user}
            onBack={handleBackToDashboard}
            onOpenUpdate={() => setShowUpdateModal(true)}
          />
        );

      case "pose-detection":
        return <PoseDetectionPage />;

      case "nutrition":
        return <NutritionPage />;

      case "challenges":
        return <GamifiedPage />;

      case "workouts-analytics":
        return <WorkoutDashboard workout={workoutData} />;

      case "workouts":
        return <NewWorkoutPage />;

      case "progress":
        return <ProgressPage />;

      default:
        return (
          <div className="h-96 flex flex-col items-center justify-center border-2 border-dashed border-white/5 text-center">
            <h2 className="text-xl font-black text-rose-600 uppercase italic">
              Protocol_Error
            </h2>
            <p className="text-xs text-white/20 mt-2 uppercase tracking-widest">
              Target Module Not Found
            </p>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden font-sans selection:bg-rose-600">
      {/* SIDEBAR NAVIGATION */}
      <aside className="relative z-50 shrink-0">
        <Sidebar
          user={user}
          activePage={activePage}
          onPageChange={handlePageChange}
          onOpenProfile={handleShowProfile}
          onOpenUpdate={() => setShowUpdateModal(true)}
          onOpenDelete={() => setShowDeleteModal(true)}
        />
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 overflow-y-auto relative z-10 scrollbar-hide bg-linear-to-b from-neutral-950 to-black">
        <div className="p-6 md:p-10 lg:p-12 max-w-1600px mx-auto min-h-full flex flex-col">
          {/* SIMPLIFIED CLEAN HEADER */}
          <div className="flex justify-between items-end mb-10 border-b border-white/5 pb-6">
            <div>
              <h1 className="text-5xl font-black italic uppercase tracking-tighter text-rose-600">
                Unit_23
              </h1>
              <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.5em] mt-1 italic">
                Jaipur_Sector_Logged_In
              </p>
            </div>
            <div className="text-right hidden md:block">
              <p className="text-[9px] font-black text-white/20 uppercase tracking-widest">
                System_Time
              </p>
              <p className="text-xs font-bold text-white uppercase italic">
                {new Date().toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>

          <div className="flex-1">{renderPageContent()}</div>

          {/* FOOTER */}
          <footer className="mt-12 pt-6 border-t border-white/5 flex justify-between items-center opacity-10">
            <span className="text-[8px] font-black uppercase tracking-[0.5em]">
              AlphaFit_v1.0.4
            </span>
            <span className="text-[8px] font-black uppercase tracking-[0.5em]">
              Secure_Link_Established
            </span>
          </footer>
        </div>
      </main>

      {/* MODALS */}
      {showUpdateModal && (
        <UpdateModal user={user} onClose={() => setShowUpdateModal(false)} />
      )}
      {showDeleteModal && (
        <DeleteModal user={user} onClose={() => setShowDeleteModal(false)} />
      )}
    </div>
  );
}
