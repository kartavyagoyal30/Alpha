// // import React from "react";
// // import { NavLink, useNavigate } from "react-router-dom";
// // import {
// //   LuTrendingUp,
// //   LuCamera,
// //   LuFlame,
// //   LuGamepad2,
// //   LuDumbbell,
// //   LuListTodo,
// //   LuUser,
// //   LuLogOut,
// // } from "react-icons/lu";

// // const Sidebar = () => {
// //   const navigate = useNavigate();

// //   const menuItems = [
// //     { label: "Dashboard", path: "/user/dashboard", icon: <LuTrendingUp /> },
// //     { label: "Pose Detection", path: "/user/pose-detection", icon: <LuCamera /> },
// //     { label: "Nutrition", path: "/user/nutrition", icon: <LuFlame /> },
// //     { label: "Challenges", path: "/user/challenges", icon: <LuGamepad2 /> },
// //     { label: "Workouts", path: "/user/workouts", icon: <LuDumbbell /> },
// //     { label: "Progress", path: "/user/progress", icon: <LuListTodo /> },
// //   ];

// //   const handleLogout = () => {
// //     localStorage.removeItem("token");
// //     navigate("/login");
// //   };

// //   return (
// //     <aside className="w-64 bg-gray-800/80 backdrop-blur-sm border-r border-gray-700 flex flex-col p-5">
// //       {/* Logo & User */}
// //       <div className="flex items-center gap-3 mb-8">
// //         <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center">
// //           <LuUser size={20} />
// //         </div>
// //         <div>
// //           <h2 className="text-lg font-semibold text-white">Alpha Fit</h2>
// //           <p className="text-xs text-gray-400">Fitness Dashboard</p>
// //         </div>
// //       </div>

// //       {/* Navigation */}
// //       <nav className="flex-1 space-y-2">
// //         {menuItems.map((item) => (
// //           <NavLink
// //             key={item.path}
// //             to={item.path}
// //             className={({ isActive }) =>
// //               `flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-300 ${
// //                 isActive
// //                   ? "bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-lg shadow-purple-500/30"
// //                   : "text-gray-400 hover:bg-gray-700/50 hover:text-white"
// //               }`
// //             }
// //           >
// //             {item.icon}
// //             <span>{item.label}</span>
// //           </NavLink>
// //         ))}
// //       </nav>

// //       {/* Logout */}
// //       <button
// //         onClick={handleLogout}
// //         className="flex items-center gap-3 px-4 py-2 rounded-lg text-gray-400 hover:bg-gray-700/50 hover:text-white transition mt-auto"
// //       >
// //         <LuLogOut /> Logout
// //       </button>
// //     </aside>
// //   );
// // };

// // export default Sidebar;


// // src/components/sidebar/Sidebar.jsx
// import React, { useState } from "react";
// import { NavLink, useNavigate } from "react-router-dom";
// import {
//   LuTrendingUp,
//   LuCamera,
//   LuFlame,
//   LuGamepad2,
//   LuDumbbell,
//   LuListTodo,
//   LuLogOut,
//   LuUser,
// } from "react-icons/lu";
// import UserMenu from "./UserMenu";

// const Sidebar = () => {
//   const navigate = useNavigate();
//   const [showMenu, setShowMenu] = useState(false);

//   const menuItems = [
//     { label: "Dashboard", path: "/user/dashboard", icon: <LuTrendingUp /> },
//     { label: "Pose Detection", path: "/user/pose-detection", icon: <LuCamera /> },
//     { label: "Nutrition", path: "/user/nutrition", icon: <LuFlame /> },
//     { label: "Challenges", path: "/user/challenges", icon: <LuGamepad2 /> },
//     { label: "Workouts", path: "/user/workouts", icon: <LuDumbbell /> },
//     { label: "Progress", path: "/user/progress", icon: <LuListTodo /> },
//   ];

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     navigate("/login");
//   };

//   return (
//     <aside className="w-64 bg-gray-800/80 backdrop-blur-sm border-r border-gray-700 flex flex-col p-5 relative">
//       {/* Alpha Fit Icon & Menu */}
//       <div className="relative mb-8">
//         <button
//           onClick={() => setShowMenu((prev) => !prev)}
//           className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-gray-700/50 transition"
//         >
//           <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center">
//             <LuUser size={20} />
//           </div>
//           <div>
//             <h2 className="text-lg font-semibold text-white">Alpha Fit</h2>
//             <p className="text-xs text-gray-400">Fitness Dashboard</p>
//           </div>
//         </button>

//         {showMenu && (
//           <UserMenu
//             onClose={() => setShowMenu(false)}
//             navigate={navigate}
//           />
//         )}
//       </div>

//       {/* Navigation */}
//       <nav className="flex-1 space-y-2">
//         {menuItems.map((item) => (
//           <NavLink
//             key={item.path}
//             to={item.path}
//             className={({ isActive }) =>
//               `flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-300 ${
//                 isActive
//                   ? "bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-lg"
//                   : "text-gray-400 hover:bg-gray-700/50 hover:text-white"
//               }`
//             }
//           >
//             {item.icon}
//             <span>{item.label}</span>
//           </NavLink>
//         ))}
//       </nav>

//       {/* Logout */}
//       <button
//         onClick={handleLogout}
//         className="flex items-center gap-3 px-4 py-2 rounded-lg text-gray-400 hover:bg-gray-700/50 hover:text-white transition mt-auto"
//       >
//         <LuLogOut /> Logout
//       </button>
//     </aside>
//   );
// };

// export default Sidebar;




// import React, { useState, useRef, useEffect } from "react";
// import { NavLink, useNavigate } from "react-router-dom";
// import {
//   LuTrendingUp,
//   LuCamera,
//   LuFlame,
//   LuGamepad2,
//   LuDumbbell,
//   LuListTodo,
//   LuLogOut,
//   LuUser,
// } from "react-icons/lu";
// import UserMenu from "./UserMenu";

// const Sidebar = () => {
//   const navigate = useNavigate();
//   const [showMenu, setShowMenu] = useState(false);
//   const menuRef = useRef(null); // Reference to the menu container

//   const menuItems = [
//     { label: "Dashboard", path: "/user/dashboard", icon: <LuTrendingUp /> },
//     { label: "Pose Detection", path: "/user/pose-detection", icon: <LuCamera /> },
//     { label: "Nutrition", path: "/user/nutrition", icon: <LuFlame /> },
//     { label: "Challenges", path: "/user/challenges", icon: <LuGamepad2 /> },
//     { label: "Workouts", path: "/user/workouts", icon: <LuDumbbell /> },
//     { label: "Progress", path: "/user/progress", icon: <LuListTodo /> },
//   ];

//   // Click outside to close menu
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       // If menu is open and click is outside the menuRef, close it
//       if (menuRef.current && !menuRef.current.contains(event.target)) {
//         setShowMenu(false);
//       }
//     };

//     // Only add listener when menu is open
//     if (showMenu) {
//       document.addEventListener("mousedown", handleClickOutside);
//       document.addEventListener("touchstart", handleClickOutside); // For mobile
//     }

//     // Cleanup
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//       document.removeEventListener("touchstart", handleClickOutside);
//     };
//   }, [showMenu]);

//   // Close on Escape key
//   useEffect(() => {
//     const handleEscape = (e) => {
//       if (e.key === "Escape" && showMenu) {
//         setShowMenu(false);
//       }
//     };

//     document.addEventListener("keydown", handleEscape);
//     return () => document.removeEventListener("keydown", handleEscape);
//   }, [showMenu]);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     navigate("/login");
//   };

//   return (
//     <aside className="w-64 bg-gray-800/80 backdrop-blur-sm border-r border-gray-700 flex flex-col p-5 relative">
//       {/* Alpha Fit Icon & Menu - Wrapped in ref */}
//       <div className="relative mb-8" ref={menuRef}>
//         <button
//           onClick={() => setShowMenu((prev) => !prev)}
//           className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-gray-700/50 transition"
//         >
//           <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center">
//             <LuUser size={20} />
//           </div>
//           <div>
//             <h2 className="text-lg font-semibold text-white">Alpha Fit</h2>
//             <p className="text-xs text-gray-400">Fitness Dashboard</p>
//           </div>
//         </button>

//         {showMenu && (
//           <UserMenu
//             onClose={() => setShowMenu(false)}
//             navigate={navigate}
//           />
//         )}
//       </div>

//       {/* Navigation */}
//       <nav className="flex-1 space-y-2">
//         {menuItems.map((item) => (
//           <NavLink
//             key={item.path}
//             to={item.path}
//             className={({ isActive }) =>
//               `flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-300 ${
//                 isActive
//                   ? "bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-lg"
//                   : "text-gray-400 hover:bg-gray-700/50 hover:text-white"
//               }`
//             }
//           >
//             {item.icon}
//             <span>{item.label}</span>
//           </NavLink>
//         ))}
//       </nav>

//       {/* Logout */}
//       <button
//         onClick={handleLogout}
//         className="flex items-center gap-3 px-4 py-2 rounded-lg text-gray-400 hover:bg-gray-700/50 hover:text-white transition mt-auto"
//       >
//         <LuLogOut /> Logout
//       </button>
//     </aside>
//   );
// };

// export default Sidebar;


// import React, { useState, useRef, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   LuTrendingUp,
//   LuCamera,
//   LuFlame,
//   LuGamepad2,
//   LuDumbbell,
//   LuListTodo,
//   LuLogOut,
//   LuUser,
// } from "react-icons/lu";
// import UserMenu from "./UserMenu";

// const Sidebar = ({ user, activePage, onPageChange, onOpenProfile, onOpenUpdate, onOpenDelete }) => {
//   const navigate = useNavigate();
//   const [showMenu, setShowMenu] = useState(false);
//   const menuRef = useRef(null);

//   const menuItems = [
//     { id: "dashboard", label: "Dashboard", icon: LuTrendingUp },
//     { id: "pose-detection", label: "Pose Detection", icon: LuCamera },
//     { id: "nutrition", label: "Nutrition", icon: LuFlame },
//     { id: "challenges", label: "Challenges", icon: LuGamepad2 },
//     { id: "workouts", label: "Workouts", icon: LuDumbbell },
//     { id: "progress", label: "Progress", icon: LuListTodo },
//   ];

//   // Click outside to close menu
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (menuRef.current && !menuRef.current.contains(event.target)) {
//         setShowMenu(false);
//       }
//     };

//     if (showMenu) {
//       document.addEventListener("mousedown", handleClickOutside);
//       document.addEventListener("touchstart", handleClickOutside);
//     }

//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//       document.removeEventListener("touchstart", handleClickOutside);
//     };
//   }, [showMenu]);

//   // Close on Escape key
//   useEffect(() => {
//     const handleEscape = (e) => {
//       if (e.key === "Escape" && showMenu) {
//         setShowMenu(false);
//       }
//     };

//     document.addEventListener("keydown", handleEscape);
//     return () => document.removeEventListener("keydown", handleEscape);
//   }, [showMenu]);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     navigate("/login");
//   };

//   return (
//     <aside className="w-64 bg-gray-800/80 backdrop-blur-sm border-r border-gray-700 flex flex-col p-5">
//       {/* Alpha Fit Icon & Menu */}
//       <div className="relative mb-8" ref={menuRef}>
//         <button
//           onClick={() => setShowMenu((prev) => !prev)}
//           className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-gray-700/50 transition"
//         >
//           <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center">
//             <LuUser size={20} />
//           </div>
//           <div className="text-left">
//             <h2 className="text-lg font-semibold text-white">Alpha Fit</h2>
//             <p className="text-xs text-gray-400">Fitness Dashboard</p>
//           </div>
//         </button>

//         {showMenu && (
//           <UserMenu
//             user={user}
//             onClose={() => setShowMenu(false)}
//             onOpenProfile={() => {
//               setShowMenu(false);
//               onOpenProfile();
//             }}
//             onOpenUpdate={() => {
//               setShowMenu(false);
//               onOpenUpdate();
//             }}
//             onOpenDelete={() => {
//               setShowMenu(false);
//               onOpenDelete();
//             }}
//           />
//         )}
//       </div>

//       {/* Navigation */}
//       <nav className="flex-1 space-y-2">
//         {menuItems.map((item) => {
//           const Icon = item.icon;
//           return (
//             <button
//               key={item.id}
//               onClick={() => onPageChange(item.id)}
//               className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-300 ${
//                 activePage === item.id
//                   ? "bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-lg"
//                   : "text-gray-400 hover:bg-gray-700/50 hover:text-white"
//               }`}
//             >
//               <Icon className="w-5 h-5" />
//               <span>{item.label}</span>
//             </button>
//           );
//         })}
//       </nav>

//       {/* Logout */}
//       <button
//         onClick={handleLogout}
//         className="flex items-center gap-3 px-4 py-2 rounded-lg text-gray-400 hover:bg-gray-700/50 hover:text-white transition mt-auto"
//       >
//         <LuLogOut className="w-5 h-5" /> Logout
//       </button>
//     </aside>
//   );
// };

// export default Sidebar;


// import React, { useState, useRef, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   LuTrendingUp,
//   LuCamera,
//   LuFlame,
//   LuGamepad2,
//   LuDumbbell,
//   LuListTodo,
//   LuLogOut,
//   LuUser,
// } from "react-icons/lu";
// import UserMenu from "./UserMenu";

// const Sidebar = ({
//   user,
//   activePage,
//   onPageChange,
//   onOpenProfile,
//   onOpenUpdate,
//   onOpenDelete,
// }) => {
//   const navigate = useNavigate();
//   const [showMenu, setShowMenu] = useState(false);
//   const menuRef = useRef(null);

//   const menuItems = [
//     { id: "dashboard", label: "Dashboard", icon: LuTrendingUp },
//     { id: "pose-detection", label: "Pose Detection", icon: LuCamera },
//     { id: "nutrition", label: "Nutrition", icon: LuFlame },
//     { id: "challenges", label: "Challenges", icon: LuGamepad2 },
//     { id: "workouts", label: "Workouts", icon: LuDumbbell },
//     { id: "progress", label: "Progress", icon: LuListTodo },
//   ];

//   // ✅ Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (menuRef.current && !menuRef.current.contains(event.target)) {
//         setShowMenu(false);
//       }
//     };

//     if (showMenu) {
//       document.addEventListener("mousedown", handleClickOutside);
//       document.addEventListener("touchstart", handleClickOutside);
//     }

//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//       document.removeEventListener("touchstart", handleClickOutside);
//     };
//   }, [showMenu]);

//   // ✅ Close on Escape key
//   useEffect(() => {
//     const handleEscape = (e) => {
//       if (e.key === "Escape" && showMenu) setShowMenu(false);
//     };
//     document.addEventListener("keydown", handleEscape);
//     return () => document.removeEventListener("keydown", handleEscape);
//   }, [showMenu]);

//   // ✅ Logout → Clear storage and redirect to Home page
//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     navigate("/"); // ⬅️ Go to Home page instead of Login
//   };

//   return (
//     <aside className="w-64 bg-gray-800/80 backdrop-blur-sm border-r border-gray-700 flex flex-col p-5">
//       {/* Alpha Fit Logo and Dropdown */}
//       <div className="relative mb-8" ref={menuRef}>
//         <button
//           onClick={() => setShowMenu((prev) => !prev)}
//           className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-gray-700/50 transition"
//         >
//           <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center">
//             <LuUser size={20} />
//           </div>
//           <div className="text-left">
//             <h2 className="text-lg font-semibold text-white">Alpha Fit</h2>
//             <p className="text-xs text-gray-400">Fitness Dashboard</p>
//           </div>
//         </button>

//         {showMenu && (
//           <UserMenu
//             user={user}
//             onClose={() => setShowMenu(false)}
//             onOpenProfile={() => {
//               setShowMenu(false);
//               onOpenProfile();
//             }}
//             onOpenUpdate={() => {
//               setShowMenu(false);
//               onOpenUpdate();
//             }}
//             onOpenDelete={() => {
//               setShowMenu(false);
//               onOpenDelete();
//             }}
//           />
//         )}
//       </div>

//       {/* Sidebar Navigation */}
//       <nav className="flex-1 space-y-2">
//         {menuItems.map((item) => {
//           const Icon = item.icon;
//           return (
//             <button
//               key={item.id}
//               onClick={() => onPageChange(item.id)}
//               className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-300 ${
//                 activePage === item.id
//                   ? "bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-lg"
//                   : "text-gray-400 hover:bg-gray-700/50 hover:text-white"
//               }`}
//             >
//               <Icon className="w-5 h-5" />
//               <span>{item.label}</span>
//             </button>
//           );
//         })}
//       </nav>

//       {/* Logout Button */}
//       <button
//         onClick={handleLogout}
//         className="flex items-center gap-3 px-4 py-2 rounded-lg text-gray-400 hover:bg-gray-700/50 hover:text-white transition mt-auto"
//       >
//         <LuLogOut className="w-5 h-5" /> Logout
//       </button>
//     </aside>
//   );
// };

// export default Sidebar;


// import React, { useState, useRef, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   LuTrendingUp,
//   LuCamera,
//   LuFlame,
//   LuGamepad2,
//   LuDumbbell,
//   LuListTodo,
//   LuLogOut,
// } from "react-icons/lu";
// import UserMenu from "./UserMenu";

// const Sidebar = ({
//   user,
//   activePage,
//   onPageChange,
//   onOpenProfile,
//   onOpenUpdate,
//   onOpenDelete,
// }) => {
//   const navigate = useNavigate();
//   const [showMenu, setShowMenu] = useState(false);
//   const menuRef = useRef(null);

//   const menuItems = [
//     { id: "dashboard", label: "DASHBOARD", icon: LuTrendingUp },
//     { id: "pose-detection", label: "VISION TRACKING", icon: LuCamera },
//     { id: "nutrition", label: "FUEL ANALYSIS", icon: LuFlame },
//     { id: "challenges", label: "ELITE CHALLENGES", icon: LuGamepad2 },
//     { id: "workouts", label: "COMBAT ROUTINES", icon: LuDumbbell },
//     { id: "progress", label: "NEURAL PROGRESS", icon: LuListTodo },
//   ];

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (menuRef.current && !menuRef.current.contains(event.target)) {
//         setShowMenu(false);
//       }
//     };
//     if (showMenu) {
//       document.addEventListener("mousedown", handleClickOutside);
//     }
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, [showMenu]);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     navigate("/");
//   };

//   return (
//     <aside className="w-72 h-screen bg-black border-r border-white/10 flex flex-col p-6 relative overflow-hidden font-sans">
//       {/* Subtle Sidebar Grid Background */}
//       <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
//            style={{ backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`, backgroundSize: '20px 20px' }} />

//       {/* Header Profile Section */}
//       <div className="relative mb-12 z-10" ref={menuRef}>
//         <button
//           onClick={() => setShowMenu((prev) => !prev)}
//           className="flex items-center gap-4 w-full p-3 bg-neutral-900/50 border border-white/5 hover:border-rose-600/50 transition-all group"
//         >
//           <div className="relative">
//             <div className="w-12 h-12 bg-neutral-800 border border-white/10 flex items-center justify-center overflow-hidden">
//               {user?.profileImageUrl ? (
//                 <img src={user.profileImageUrl} alt="Avatar" className="w-full h-full object-cover" />
//               ) : (
//                 <span className="text-xl font-black text-rose-600 italic">
//                   {user?.name?.charAt(0) || "C"}
//                 </span>
//               )}
//             </div>
//             <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-black rounded-full" />
//           </div>

//           <div className="text-left overflow-hidden">
//             <h2 className="text-[11px] font-black text-white uppercase tracking-widest truncate italic">
//               {user?.name || "CADET UNKNOWN"}
//             </h2>
//             <p className="text-[9px] font-bold text-rose-500 uppercase tracking-tighter mt-0.5">
//               UNIT STATUS: ACTIVE
//             </p>
//           </div>
//         </button>

//         {showMenu && (
//           <div className="absolute left-0 w-full mt-2 z-50">
//             <UserMenu
//               user={user}
//               onClose={() => setShowMenu(false)}
//               onOpenProfile={() => { setShowMenu(false); onOpenProfile(); }}
//               onOpenUpdate={() => { setShowMenu(false); onOpenUpdate(); }}
//               onOpenDelete={() => { setShowMenu(false); onOpenDelete(); }}
//             />
//           </div>
//         )}
//       </div>

//       {/* Navigation Modules */}
//       <nav className="flex-1 space-y-1 z-10">
//         <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.4em] mb-4 ml-2">Main Console</p>
//         {menuItems.map((item) => {
//           const Icon = item.icon;
//           const isActive = activePage === item.id;
//           return (
//             <button
//               key={item.id}
//               onClick={() => onPageChange(item.id)}
//               className={`w-full flex items-center gap-4 px-4 py-3 transition-all relative group ${
//                 isActive
//                   ? "text-white"
//                   : "text-white/40 hover:text-white hover:bg-white/5"
//               }`}
//             >
//               {isActive && (
//                 <div className="absolute left-0 top-0 w-1 h-full bg-rose-600 shadow-[0_0_10px_rgba(225,29,72,0.8)]" />
//               )}
//               <Icon className={`w-5 h-5 transition-colors ${isActive ? "text-rose-500" : "group-hover:text-rose-400"}`} />
//               <span className={`text-[10px] font-black tracking-widest transition-all ${isActive ? "translate-x-1" : "group-hover:translate-x-1"}`}>
//                 {item.label}
//               </span>
//               {isActive && (
//                  <div className="ml-auto w-1 h-1 bg-rose-600 rounded-full animate-pulse" />
//               )}
//             </button>
//           );
//         })}
//       </nav>

//       {/* Footer / System Exit */}
//       <div className="mt-auto pt-6 border-t border-white/5 z-10">
//         <button
//           onClick={handleLogout}
//           className="w-full flex items-center gap-4 px-4 py-3 text-white/30 hover:text-rose-500 transition-all group"
//         >
//           <LuLogOut className="w-5 h-5 group-hover:rotate-12 transition-transform" />
//           <span className="text-[10px] font-black tracking-widest uppercase">Terminate Link</span>
//         </button>
//       </div>

//       {/* Visual Accent - Sidebar Bottom */}
//       <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-rose-600/20 to-transparent" />
//     </aside>
//   );
// };

// export default Sidebar;

import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  LuTrendingUp,
  LuCamera,
  LuFlame,
  LuGamepad2,
  LuDumbbell,
  LuListTodo,
  LuLogOut,
} from "react-icons/lu";
import UserMenu from "./UserMenu";

const Sidebar = ({
  user, // Ensure this object contains { name: "Your Name" }
  activePage,
  onPageChange,
  onOpenProfile,
  onOpenUpdate,
  onOpenDelete,
}) => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);

  const menuItems = [
    { id: "dashboard", label: "DASHBOARD", icon: LuTrendingUp },
    { id: "pose-detection", label: "VISION TRACKING", icon: LuCamera },
    { id: "nutrition", label: "FUEL ANALYSIS", icon: LuFlame },
    { id: "challenges", label: "ELITE CHALLENGES", icon: LuGamepad2 },
    { id: "workouts", label: "COMBAT ROUTINES", icon: LuDumbbell },
    { id: "workouts-analytics", label: "STRENGTH INTEL", icon: LuTrendingUp },
    { id: "progress", label: "NEURAL PROGRESS", icon: LuListTodo },
  ];

  // Logic to safely extract name and initials
  const displayName = user?.name || "CADET UNKNOWN";
  const initials = user?.name ? user.name.charAt(0).toUpperCase() : "K";

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    };
    if (showMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showMenu]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <aside className="w-72 h-screen bg-black border-r border-white/10 flex flex-col p-6 relative overflow-hidden font-sans">
      {/* Subtle Sidebar Grid Background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`, backgroundSize: '20px 20px' }} />

      {/* Header Profile Section */}
      <div className="relative mb-12 z-50" ref={menuRef}>
        <button
          onClick={() => setShowMenu((prev) => !prev)}
          className="flex items-center gap-4 w-full p-3 bg-neutral-900/50 border border-white/5 hover:border-rose-600/50 transition-all group"
        >
          <div className="relative">
            <div className="w-12 h-12 bg-neutral-800 border border-white/10 flex items-center justify-center overflow-hidden">
              {user?.profileImageUrl ? (
                <img src={user.profileImageUrl} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <span className="text-xl font-black text-rose-600 italic">
                  {initials}
                </span>
              )}
            </div>
            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-black rounded-full" />
          </div>

          <div className="text-left overflow-hidden">
            <h2 className="text-[11px] font-black text-white uppercase tracking-widest truncate italic">
              {displayName}
            </h2>
            <p className="text-[9px] font-bold text-rose-500 uppercase tracking-tighter mt-0.5">
              UNIT STATUS: ACTIVE
            </p>
          </div>
        </button>

        {showMenu && (
          <div className="absolute left-0 w-full mt-2 z-50">
            <UserMenu
              user={user}
              onClose={() => setShowMenu(false)}
              onOpenProfile={() => { setShowMenu(false); onOpenProfile(); }}
              onOpenUpdate={() => { setShowMenu(false); onOpenUpdate(); }}
              onOpenDelete={() => { setShowMenu(false); onOpenDelete(); }}
            />
          </div>
        )}
      </div>

      {/* Navigation Modules */}
      <nav className="flex-1 space-y-1 z-10">
        <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.4em] mb-4 ml-2">Main Console</p>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 transition-all relative group ${
                isActive
                  ? "text-white"
                  : "text-white/40 hover:text-white hover:bg-white/5"
              }`}
            >
              {isActive && (
                <div className="absolute left-0 top-0 w-1 h-full bg-rose-600 shadow-[0_0_10px_rgba(225,29,72,0.8)]" />
              )}
              <Icon className={`w-5 h-5 transition-colors ${isActive ? "text-rose-500" : "group-hover:text-rose-400"}`} />
              <span className={`text-[10px] font-black tracking-widest transition-all ${isActive ? "translate-x-1" : "group-hover:translate-x-1"}`}>
                {item.label}
              </span>
              {isActive && (
                 <div className="ml-auto w-1 h-1 bg-rose-600 rounded-full animate-pulse" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer / System Exit */}
      <div className="mt-auto pt-6 border-t border-white/5 z-10">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-4 px-4 py-3 text-white/30 hover:text-rose-500 transition-all group"
        >
          <LuLogOut className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          <span className="text-[10px] font-black tracking-widest uppercase">Terminate Link</span>
        </button>
      </div>

      {/* Visual Accent - Sidebar Bottom */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-rose-600/20 to-transparent" />
    </aside>
  );
};

export default Sidebar;