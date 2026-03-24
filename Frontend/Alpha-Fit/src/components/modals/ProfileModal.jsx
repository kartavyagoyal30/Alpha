// // // src/components/modals/ProfileModal.jsx
// // import React from "react";

// // const ProfileModal = ({ onClose }) => {
// //   const user = JSON.parse(localStorage.getItem("user")) || {
// //     name: "Alex Morgan",
// //     email: "alex@example.com",
// //   };

// //   return (
// //     <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
// //       <div className="bg-gray-800 p-6 rounded-xl w-80 border border-gray-700 shadow-lg">
// //         <h2 className="text-xl font-semibold mb-4 text-white">Profile</h2>
// //         <p className="text-gray-300"><strong>Name:</strong> {user.name}</p>
// //         <p className="text-gray-300 mt-2"><strong>Email:</strong> {user.email}</p>
// //         <button
// //           onClick={onClose}
// //           className="mt-4 w-full py-2 rounded-lg bg-purple-600 hover:bg-purple-500 transition"
// //         >
// //           Close
// //         </button>
// //       </div>
// //     </div>
// //   );
// // };

// // export default ProfileModal;


// import React, { useEffect, useState } from 'react';
// import { LuX, LuUser, LuMail, LuPhone, LuCalendar, LuTarget, LuActivity, LuTrendingUp, LuAward, LuClock } from 'react-icons/lu';

// export default function ProfileModal({ user, onClose }) {
//   const [userData, setUserData] = useState(user);
//   const [loading, setLoading] = useState(false);

//   // Fetch complete user data from API if needed
//   useEffect(() => {
//     const fetchCompleteProfile = async () => {
//       if (!user?.id) return;

//       setLoading(true);
//       try {
//         const response = await fetch(`/api/users/${user.id}`, {
//           headers: {
//             'Authorization': `Bearer ${localStorage.getItem('token')}`,
//             'Content-Type': 'application/json'
//           }
//         });

//         if (response.ok) {
//           const data = await response.json();
//           setUserData(data);
//         }
//       } catch (error) {
//         console.error('Failed to fetch profile:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCompleteProfile();
//   }, [user]);

//   // Format date helper
//   const formatDate = (date) => {
//     if (!date) return 'N/A';
//     return new Date(date).toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'long',
//       day: 'numeric'
//     });
//   };

//   // Calculate BMI
//   const calculateBMI = () => {
//     if (!userData?.height || !userData?.weight) return null;
//     const heightInMeters = userData.height / 100;
//     const bmi = (userData.weight / (heightInMeters * heightInMeters)).toFixed(1);
//     return bmi;
//   };

//   // Get BMI category
//   const getBMICategory = (bmi) => {
//     if (!bmi) return { label: 'N/A', color: 'gray' };
//     if (bmi < 18.5) return { label: 'Underweight', color: 'blue' };
//     if (bmi < 25) return { label: 'Normal', color: 'green' };
//     if (bmi < 30) return { label: 'Overweight', color: 'yellow' };
//     return { label: 'Obese', color: 'red' };
//   };

//   // Get user initials
//   const getInitials = (name) => {
//     if (!name) return 'AF';
//     const names = name.split(' ');
//     return names.length > 1 
//       ? `${names[0][0]}${names[1][0]}`.toUpperCase()
//       : names[0].substring(0, 2).toUpperCase();
//   };

//   const bmi = calculateBMI();
//   const bmiCategory = getBMICategory(bmi);

//   // Calculate account age
//   const getAccountAge = () => {
//     if (!userData?.createdAt) return 'N/A';
//     const created = new Date(userData.createdAt);
//     const now = new Date();
//     const diffTime = Math.abs(now - created);
//     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

//     if (diffDays < 30) return `${diffDays} days`;
//     if (diffDays < 365) return `${Math.floor(diffDays / 30)} months`;
//     return `${Math.floor(diffDays / 365)} years`;
//   };

//   return (
//     <div 
//       className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn"
//       onClick={onClose}
//     >
//       <div 
//         className="bg-gray-800 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl animate-slideUp"
//         onClick={(e) => e.stopPropagation()}
//       >
//         {/* Header with Cover */}
//         <div className="relative h-32 bg-gradient-to-r from-purple-600 via-purple-700 to-blue-600 rounded-t-2xl">
//           {/* Close Button */}
//           <button 
//             onClick={onClose}
//             className="absolute top-4 right-4 p-2 bg-black/30 hover:bg-black/50 rounded-lg transition-colors z-10"
//             aria-label="Close"
//           >
//             <LuX className="w-6 h-6 text-white" />
//           </button>

//           {/* Profile Avatar - Overlapping */}
//           <div className="absolute -bottom-16 left-8">
//             <div className="w-32 h-32 rounded-full border-4 border-gray-800 bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center overflow-hidden shadow-xl">
//               {userData?.profileImage ? (
//                 <img 
//                   src={userData.profileImage} 
//                   alt={userData.name} 
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <span className="text-white font-bold text-4xl">
//                   {getInitials(userData?.name)}
//                 </span>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Profile Info */}
//         <div className="pt-20 px-8 pb-6">
//           <div className="flex items-start justify-between mb-6">
//             <div>
//               <h2 className="text-3xl font-bold text-white mb-2">
//                 {userData?.name || 'User Name'}
//               </h2>
//               <p className="text-gray-400 flex items-center gap-2">
//                 <LuMail className="w-4 h-4" />
//                 {userData?.email || 'user@example.com'}
//               </p>
//             </div>

//             {/* Status Badge */}
//             <div className="px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-full text-green-400 text-sm font-medium flex items-center gap-2">
//               <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
//               Active Member
//             </div>
//           </div>

//           {/* Stats Grid */}
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
//             <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-700">
//               <div className="flex items-center gap-2 text-purple-400 mb-2">
//                 <LuActivity className="w-5 h-5" />
//                 <span className="text-xs text-gray-400">Current Streak</span>
//               </div>
//               <p className="text-2xl font-bold text-white">{userData?.currentStreak || 0}</p>
//               <p className="text-xs text-gray-500">days</p>
//             </div>

//             <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-700">
//               <div className="flex items-center gap-2 text-green-400 mb-2">
//                 <LuTrendingUp className="w-5 h-5" />
//                 <span className="text-xs text-gray-400">Total Workouts</span>
//               </div>
//               <p className="text-2xl font-bold text-white">{userData?.totalWorkouts || 0}</p>
//               <p className="text-xs text-gray-500">completed</p>
//             </div>

//             <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-700">
//               <div className="flex items-center gap-2 text-yellow-400 mb-2">
//                 <LuAward className="w-5 h-5" />
//                 <span className="text-xs text-gray-400">Achievements</span>
//               </div>
//               <p className="text-2xl font-bold text-white">{userData?.achievements || 0}</p>
//               <p className="text-xs text-gray-500">earned</p>
//             </div>

//             <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-700">
//               <div className="flex items-center gap-2 text-blue-400 mb-2">
//                 <LuClock className="w-5 h-5" />
//                 <span className="text-xs text-gray-400">Member For</span>
//               </div>
//               <p className="text-2xl font-bold text-white">{getAccountAge()}</p>
//               <p className="text-xs text-gray-500">active</p>
//             </div>
//           </div>

//           {/* Main Content - Two Columns */}
//           <div className="grid md:grid-cols-2 gap-6">
//             {/* Personal Information */}
//             <div className="bg-gray-900/30 rounded-xl p-6 border border-gray-700">
//               <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
//                 <LuUser className="w-5 h-5 text-purple-400" />
//                 Personal Information
//               </h3>

//               <div className="space-y-4">
//                 <div>
//                   <label className="text-sm text-gray-400 block mb-1">Full Name</label>
//                   <p className="text-white font-medium">{userData?.name || 'Not provided'}</p>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <label className="text-sm text-gray-400 block mb-1">Gender</label>
//                     <p className="text-white font-medium capitalize">{userData?.gender || 'Not set'}</p>
//                   </div>
//                   <div>
//                     <label className="text-sm text-gray-400 block mb-1">Age</label>
//                     <p className="text-white font-medium">{userData?.age || '-'} years</p>
//                   </div>
//                 </div>

//                 <div>
//                   <label className="text-sm text-gray-400 block mb-1">Date of Birth</label>
//                   <p className="text-white font-medium">{userData?.dateOfBirth ? formatDate(userData.dateOfBirth) : 'Not provided'}</p>
//                 </div>

//                 <div>
//                   <label className="text-sm text-gray-400 block mb-1 flex items-center gap-2">
//                     <LuPhone className="w-4 h-4" />
//                     Phone Number
//                   </label>
//                   <p className="text-white font-medium">{userData?.phone || 'Not provided'}</p>
//                 </div>

//                 <div>
//                   <label className="text-sm text-gray-400 block mb-1 flex items-center gap-2">
//                     <LuCalendar className="w-4 h-4" />
//                     Member Since
//                   </label>
//                   <p className="text-white font-medium">{formatDate(userData?.createdAt)}</p>
//                 </div>
//               </div>
//             </div>

//             {/* Physical Stats */}
//             <div className="bg-gray-900/30 rounded-xl p-6 border border-gray-700">
//               <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
//                 <LuActivity className="w-5 h-5 text-blue-400" />
//                 Physical Stats
//               </h3>

//               <div className="space-y-4">
//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <label className="text-sm text-gray-400 block mb-1">Height</label>
//                     <p className="text-white font-medium text-2xl">{userData?.height || '-'}</p>
//                     <p className="text-xs text-gray-500">cm</p>
//                   </div>
//                   <div>
//                     <label className="text-sm text-gray-400 block mb-1">Weight</label>
//                     <p className="text-white font-medium text-2xl">{userData?.weight || '-'}</p>
//                     <p className="text-xs text-gray-500">kg</p>
//                   </div>
//                 </div>

//                 {/* BMI Card */}
//                 {bmi && (
//                   <div className={`p-4 rounded-lg border ${
//                     bmiCategory.color === 'green' ? 'bg-green-500/10 border-green-500/30' :
//                     bmiCategory.color === 'yellow' ? 'bg-yellow-500/10 border-yellow-500/30' :
//                     bmiCategory.color === 'red' ? 'bg-red-500/10 border-red-500/30' :
//                     'bg-blue-500/10 border-blue-500/30'
//                   }`}>
//                     <div className="flex items-center justify-between mb-2">
//                       <span className="text-sm text-gray-400">Body Mass Index (BMI)</span>
//                       <span className={`px-3 py-1 rounded-full text-xs font-medium ${
//                         bmiCategory.color === 'green' ? 'bg-green-500/20 text-green-400' :
//                         bmiCategory.color === 'yellow' ? 'bg-yellow-500/20 text-yellow-400' :
//                         bmiCategory.color === 'red' ? 'bg-red-500/20 text-red-400' :
//                         'bg-blue-500/20 text-blue-400'
//                       }`}>
//                         {bmiCategory.label}
//                       </span>
//                     </div>
//                     <p className="text-3xl font-bold text-white">{bmi}</p>
//                   </div>
//                 )}

//                 <div>
//                   <label className="text-sm text-gray-400 block mb-1">Target Weight</label>
//                   <p className="text-white font-medium">{userData?.targetWeight || '-'} kg</p>
//                 </div>

//                 <div>
//                   <label className="text-sm text-gray-400 block mb-1">Blood Group</label>
//                   <p className="text-white font-medium">{userData?.bloodGroup || 'Not provided'}</p>
//                 </div>
//               </div>
//             </div>

//             {/* Fitness Goals */}
//             <div className="bg-gray-900/30 rounded-xl p-6 border border-gray-700">
//               <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
//                 <LuTarget className="w-5 h-5 text-green-400" />
//                 Fitness Goals
//               </h3>

//               <div className="space-y-4">
//                 <div>
//                   <label className="text-sm text-gray-400 block mb-1">Primary Goal</label>
//                   <p className="text-white font-medium capitalize">{userData?.fitnessGoal || 'Not set'}</p>
//                 </div>

//                 <div>
//                   <label className="text-sm text-gray-400 block mb-1">Activity Level</label>
//                   <p className="text-white font-medium capitalize">{userData?.activityLevel || 'Not set'}</p>
//                 </div>

//                 <div>
//                   <label className="text-sm text-gray-400 block mb-1">Preferred Workout Time</label>
//                   <p className="text-white font-medium capitalize">{userData?.preferredWorkoutTime || 'Not set'}</p>
//                 </div>

//                 <div>
//                   <label className="text-sm text-gray-400 block mb-1">Weekly Workout Goal</label>
//                   <p className="text-white font-medium">{userData?.weeklyWorkoutGoal || '-'} days/week</p>
//                 </div>
//               </div>
//             </div>

//             {/* Dietary Preferences */}
//             <div className="bg-gray-900/30 rounded-xl p-6 border border-gray-700">
//               <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
//                 <LuActivity className="w-5 h-5 text-orange-400" />
//                 Dietary Preferences
//               </h3>

//               <div className="space-y-4">
//                 <div>
//                   <label className="text-sm text-gray-400 block mb-1">Diet Type</label>
//                   <p className="text-white font-medium capitalize">{userData?.dietType || 'Not set'}</p>
//                 </div>

//                 <div>
//                   <label className="text-sm text-gray-400 block mb-1">Daily Calorie Goal</label>
//                   <p className="text-white font-medium">{userData?.dailyCalorieGoal || '-'} kcal</p>
//                 </div>

//                 <div>
//                   <label className="text-sm text-gray-400 block mb-1">Protein Goal</label>
//                   <p className="text-white font-medium">{userData?.proteinGoal || '-'} g/day</p>
//                 </div>

//                 <div>
//                   <label className="text-sm text-gray-400 block mb-1">Water Intake Goal</label>
//                   <p className="text-white font-medium">{userData?.waterIntakeGoal || '2500'} ml/day</p>
//                 </div>

//                 {userData?.allergies && (
//                   <div>
//                     <label className="text-sm text-gray-400 block mb-1">Allergies</label>
//                     <p className="text-white font-medium">{userData.allergies}</p>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* Loading State */}
//           {loading && (
//             <div className="absolute inset-0 bg-gray-800/50 backdrop-blur-sm flex items-center justify-center rounded-2xl">
//               <div className="flex flex-col items-center gap-3">
//                 <div className="w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
//                 <p className="text-white font-medium">Loading profile...</p>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Footer */}
//         <div className="px-8 py-6 border-t border-gray-700 bg-gray-900/30 rounded-b-2xl">
//           <div className="flex items-center justify-between">
//             <p className="text-sm text-gray-400">
//               Last updated: {formatDate(userData?.updatedAt || new Date())}
//             </p>
//             <button 
//               onClick={onClose}
//               className="px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white rounded-lg font-medium transition-all shadow-lg"
//             >
//               Close Profile
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


// import React, { useEffect, useState } from 'react';
// import { LuUser, LuMail, LuPhone, LuCalendar, LuTarget, LuActivity, LuTrendingUp, LuAward, LuClock, LuArrowLeft } from 'react-icons/lu';

// export default function ProfilePage({ user, onBack }) {
//   const [userData, setUserData] = useState(user);
//   const [loading, setLoading] = useState(false);

//   // Fetch complete user data from API if needed
//   useEffect(() => {
//     const fetchCompleteProfile = async () => {
//       if (!user?.id) return;

//       setLoading(true);
//       try {
//         const response = await fetch(`/api/users/${user.id}`, {
//           headers: {
//             'Authorization': `Bearer ${localStorage.getItem('token')}`,
//             'Content-Type': 'application/json'
//           }
//         });

//         if (response.ok) {
//           const data = await response.json();
//           setUserData(data);
//         }
//       } catch (error) {
//         console.error('Failed to fetch profile:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCompleteProfile();
//   }, [user]);

//   // Format date helper
//   const formatDate = (date) => {
//     if (!date) return 'N/A';
//     return new Date(date).toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'long',
//       day: 'numeric'
//     });
//   };

//   // Calculate BMI
//   const calculateBMI = () => {
//     if (!userData?.height || !userData?.weight) return null;
//     const heightInMeters = userData.height / 100;
//     const bmi = (userData.weight / (heightInMeters * heightInMeters)).toFixed(1);
//     return bmi;
//   };

//   // Get BMI category
//   const getBMICategory = (bmi) => {
//     if (!bmi) return { label: 'N/A', color: 'gray' };
//     if (bmi < 18.5) return { label: 'Underweight', color: 'blue' };
//     if (bmi < 25) return { label: 'Normal', color: 'green' };
//     if (bmi < 30) return { label: 'Overweight', color: 'yellow' };
//     return { label: 'Obese', color: 'red' };
//   };

//   // Get user initials
//   const getInitials = (name) => {
//     if (!name) return 'AF';
//     const names = name.split(' ');
//     return names.length > 1 
//       ? `${names[0][0]}${names[1][0]}`.toUpperCase()
//       : names[0].substring(0, 2).toUpperCase();
//   };

//   const bmi = calculateBMI();
//   const bmiCategory = getBMICategory(bmi);

//   // Calculate account age
//   const getAccountAge = () => {
//     if (!userData?.createdAt) return 'N/A';
//     const created = new Date(userData.createdAt);
//     const now = new Date();
//     const diffTime = Math.abs(now - created);
//     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

//     if (diffDays < 30) return `${diffDays} days`;
//     if (diffDays < 365) return `${Math.floor(diffDays / 30)} months`;
//     return `${Math.floor(diffDays / 365)} years`;
//   };

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-full">
//         <div className="flex flex-col items-center gap-3">
//           <div className="w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
//           <p className="text-white font-medium">Loading profile...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="p-8 space-y-6 animate-fadeIn">
//       {/* Back Button */}
//       <button
//         onClick={onBack}
//         className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4"
//       >
//         <LuArrowLeft className="w-5 h-5" />
//         <span>Back to Dashboard</span>
//       </button>

//       {/* Header with Cover */}
//       <div className="relative h-40 bg-gradient-to-r from-purple-600 via-purple-700 to-blue-600 rounded-2xl overflow-hidden">
//         {/* Profile Avatar - Overlapping */}
//         <div className="absolute -bottom-16 left-8">
//           <div className="w-32 h-32 rounded-full border-4 border-gray-900 bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center overflow-hidden shadow-xl">
//             {userData?.profileImage ? (
//               <img 
//                 src={userData.profileImage} 
//                 alt={userData.name} 
//                 className="w-full h-full object-cover"
//               />
//             ) : (
//               <span className="text-white font-bold text-4xl">
//                 {getInitials(userData?.name)}
//               </span>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Profile Info */}
//       <div className="pt-20 space-y-6">
//         <div className="flex items-start justify-between">
//           <div>
//             <h1 className="text-4xl font-bold text-white mb-2">
//               {userData?.name || 'User Name'}
//             </h1>
//             <p className="text-gray-400 flex items-center gap-2">
//               <LuMail className="w-4 h-4" />
//               {userData?.email || 'user@example.com'}
//             </p>
//           </div>

//           {/* Status Badge */}
//           <div className="px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-full text-green-400 text-sm font-medium flex items-center gap-2">
//             <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
//             Active Member
//           </div>
//         </div>

//         {/* Stats Grid */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//           <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 hover:border-purple-500/50 transition-all">
//             <div className="flex items-center gap-2 text-purple-400 mb-2">
//               <LuActivity className="w-5 h-5" />
//               <span className="text-xs text-gray-400">Current Streak</span>
//             </div>
//             <p className="text-3xl font-bold text-white">{userData?.currentStreak || 0}</p>
//             <p className="text-xs text-gray-500">days</p>
//           </div>

//           <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 hover:border-green-500/50 transition-all">
//             <div className="flex items-center gap-2 text-green-400 mb-2">
//               <LuTrendingUp className="w-5 h-5" />
//               <span className="text-xs text-gray-400">Total Workouts</span>
//             </div>
//             <p className="text-3xl font-bold text-white">{userData?.totalWorkouts || 0}</p>
//             <p className="text-xs text-gray-500">completed</p>
//           </div>

//           <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 hover:border-yellow-500/50 transition-all">
//             <div className="flex items-center gap-2 text-yellow-400 mb-2">
//               <LuAward className="w-5 h-5" />
//               <span className="text-xs text-gray-400">Achievements</span>
//             </div>
//             <p className="text-3xl font-bold text-white">{userData?.achievements || 0}</p>
//             <p className="text-xs text-gray-500">earned</p>
//           </div>

//           <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 hover:border-blue-500/50 transition-all">
//             <div className="flex items-center gap-2 text-blue-400 mb-2">
//               <LuClock className="w-5 h-5" />
//               <span className="text-xs text-gray-400">Member For</span>
//             </div>
//             <p className="text-3xl font-bold text-white">{getAccountAge()}</p>
//             <p className="text-xs text-gray-500">active</p>
//           </div>
//         </div>

//         {/* Main Content - Two Columns */}
//         <div className="grid md:grid-cols-2 gap-6">
//           {/* Personal Information */}
//           <div className="bg-gray-800/30 rounded-xl p-6 border border-gray-700">
//             <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
//               <LuUser className="w-5 h-5 text-purple-400" />
//               Personal Information
//             </h3>

//             <div className="space-y-4">
//               <div>
//                 <label className="text-sm text-gray-400 block mb-1">Full Name</label>
//                 <p className="text-white font-medium">{userData?.name || 'Not provided'}</p>
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="text-sm text-gray-400 block mb-1">Gender</label>
//                   <p className="text-white font-medium capitalize">{userData?.gender || 'Not set'}</p>
//                 </div>
//                 <div>
//                   <label className="text-sm text-gray-400 block mb-1">Age</label>
//                   <p className="text-white font-medium">{userData?.age || '-'} years</p>
//                 </div>
//               </div>

//               <div>
//                 <label className="text-sm text-gray-400 block mb-1">Date of Birth</label>
//                 <p className="text-white font-medium">{userData?.dateOfBirth ? formatDate(userData.dateOfBirth) : 'Not provided'}</p>
//               </div>

//               <div>
//                 <label className="text-sm text-gray-400 block mb-1 flex items-center gap-2">
//                   <LuPhone className="w-4 h-4" />
//                   Phone Number
//                 </label>
//                 <p className="text-white font-medium">{userData?.phone || 'Not provided'}</p>
//               </div>

//               <div>
//                 <label className="text-sm text-gray-400 block mb-1 flex items-center gap-2">
//                   <LuCalendar className="w-4 h-4" />
//                   Member Since
//                 </label>
//                 <p className="text-white font-medium">{formatDate(userData?.createdAt)}</p>
//               </div>
//             </div>
//           </div>

//           {/* Physical Stats */}
//           <div className="bg-gray-800/30 rounded-xl p-6 border border-gray-700">
//             <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
//               <LuActivity className="w-5 h-5 text-blue-400" />
//               Physical Stats
//             </h3>

//             <div className="space-y-4">
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="text-sm text-gray-400 block mb-1">Height</label>
//                   <p className="text-white font-medium text-2xl">{userData?.height || '-'}</p>
//                   <p className="text-xs text-gray-500">cm</p>
//                 </div>
//                 <div>
//                   <label className="text-sm text-gray-400 block mb-1">Weight</label>
//                   <p className="text-white font-medium text-2xl">{userData?.weight || '-'}</p>
//                   <p className="text-xs text-gray-500">kg</p>
//                 </div>
//               </div>

//               {/* BMI Card */}
//               {bmi && (
//                 <div className={`p-4 rounded-lg border ${
//                   bmiCategory.color === 'green' ? 'bg-green-500/10 border-green-500/30' :
//                   bmiCategory.color === 'yellow' ? 'bg-yellow-500/10 border-yellow-500/30' :
//                   bmiCategory.color === 'red' ? 'bg-red-500/10 border-red-500/30' :
//                   'bg-blue-500/10 border-blue-500/30'
//                 }`}>
//                   <div className="flex items-center justify-between mb-2">
//                     <span className="text-sm text-gray-400">Body Mass Index (BMI)</span>
//                     <span className={`px-3 py-1 rounded-full text-xs font-medium ${
//                       bmiCategory.color === 'green' ? 'bg-green-500/20 text-green-400' :
//                       bmiCategory.color === 'yellow' ? 'bg-yellow-500/20 text-yellow-400' :
//                       bmiCategory.color === 'red' ? 'bg-red-500/20 text-red-400' :
//                       'bg-blue-500/20 text-blue-400'
//                     }`}>
//                       {bmiCategory.label}
//                     </span>
//                   </div>
//                   <p className="text-3xl font-bold text-white">{bmi}</p>
//                 </div>
//               )}

//               <div>
//                 <label className="text-sm text-gray-400 block mb-1">Target Weight</label>
//                 <p className="text-white font-medium">{userData?.targetWeight || '-'} kg</p>
//               </div>

//               <div>
//                 <label className="text-sm text-gray-400 block mb-1">Blood Group</label>
//                 <p className="text-white font-medium">{userData?.bloodGroup || 'Not provided'}</p>
//               </div>
//             </div>
//           </div>

//           {/* Fitness Goals */}
//           <div className="bg-gray-800/30 rounded-xl p-6 border border-gray-700">
//             <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
//               <LuTarget className="w-5 h-5 text-green-400" />
//               Fitness Goals
//             </h3>

//             <div className="space-y-4">
//               <div>
//                 <label className="text-sm text-gray-400 block mb-1">Primary Goal</label>
//                 <p className="text-white font-medium capitalize">{userData?.fitnessGoal || 'Not set'}</p>
//               </div>

//               <div>
//                 <label className="text-sm text-gray-400 block mb-1">Activity Level</label>
//                 <p className="text-white font-medium capitalize">{userData?.activityLevel || 'Not set'}</p>
//               </div>

//               <div>
//                 <label className="text-sm text-gray-400 block mb-1">Preferred Workout Time</label>
//                 <p className="text-white font-medium capitalize">{userData?.preferredWorkoutTime || 'Not set'}</p>
//               </div>

//               <div>
//                 <label className="text-sm text-gray-400 block mb-1">Weekly Workout Goal</label>
//                 <p className="text-white font-medium">{userData?.weeklyWorkoutGoal || '-'} days/week</p>
//               </div>
//             </div>
//           </div>

//           {/* Dietary Preferences */}
//           <div className="bg-gray-800/30 rounded-xl p-6 border border-gray-700">
//             <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
//               <LuActivity className="w-5 h-5 text-orange-400" />
//               Dietary Preferences
//             </h3>

//             <div className="space-y-4">
//               <div>
//                 <label className="text-sm text-gray-400 block mb-1">Diet Type</label>
//                 <p className="text-white font-medium capitalize">{userData?.dietType || 'Not set'}</p>
//               </div>

//               <div>
//                 <label className="text-sm text-gray-400 block mb-1">Daily Calorie Goal</label>
//                 <p className="text-white font-medium">{userData?.dailyCalorieGoal || '-'} kcal</p>
//               </div>

//               <div>
//                 <label className="text-sm text-gray-400 block mb-1">Protein Goal</label>
//                 <p className="text-white font-medium">{userData?.proteinGoal || '-'} g/day</p>
//               </div>

//               <div>
//                 <label className="text-sm text-gray-400 block mb-1">Water Intake Goal</label>
//                 <p className="text-white font-medium">{userData?.waterIntakeGoal || '2500'} ml/day</p>
//               </div>

//               {userData?.allergies && (
//                 <div>
//                   <label className="text-sm text-gray-400 block mb-1">Allergies</label>
//                   <p className="text-white font-medium">{userData.allergies}</p>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Footer Info */}
//         <div className="bg-gray-800/30 rounded-xl p-4 border border-gray-700">
//           <p className="text-sm text-gray-400 text-center">
//             Last updated: {formatDate(userData?.updatedAt || new Date())}
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }


// import React, { useContext } from "react";
// import { UserContext } from "../../context/userContext";
// import { LuUser, LuMail, LuGraduationCap, LuCalendar, LuRuler, LuDumbbell, LuChevronLeft } from "react-icons/lu";

// const ProfilePage = ({ onBack }) => {
//   const { user } = useContext(UserContext);

//   // Measurements - In a real app, these would come from your 'user' object or a 'measurements' collection
//   const biometrics = [
//     { label: "Height", value: "175 cm", icon: <LuRuler size={16} /> },
//     { label: "Weight", value: "70 kg", icon: <LuDumbbell size={16} /> },
//     { label: "BMI", value: "22.8", icon: <LuUser size={16} /> },
//   ];

//   return (
//     <div className="bg-neutral-950 border border-white/10 p-8 h-full flex flex-col relative font-sans overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
//       {/* Background Decor */}
//       <div className="absolute top-0 right-0 w-64 h-64 bg-rose-600/5 blur-[120px] -z-10" />

//       {/* Header with Navigation */}
//       <div className="flex items-center justify-between mb-12">
//         <button 
//           onClick={onBack}
//           className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-rose-600 transition-colors"
//         >
//           <LuChevronLeft size={14} /> Back_to_Console
//         </button>
//         <span className="text-[10px] font-black text-rose-600 uppercase tracking-[0.4em] italic">
//           Accessing_Bio_File: {user?.name || "KARTAVYA"}
//         </span>
//       </div>

//       <div className="flex flex-col lg:flex-row gap-12 flex-1">
//         {/* LEFT COLUMN: IDENTITY CARD */}
//         <div className="w-full lg:w-1/3 flex flex-col items-center">
//           <div className="relative group mb-6">
//             <div className="w-40 h-40 bg-neutral-900 border-2 border-white/10 flex items-center justify-center overflow-hidden">
//               {user?.profileImageUrl ? (
//                 <img src={user.profileImageUrl} alt="Profile" className="w-full h-full object-cover" />
//               ) : (
//                 <span className="text-6xl font-black text-rose-600 italic">
//                   {user?.name?.charAt(0).toUpperCase() || "K"}
//                 </span>
//               )}
//             </div>
//             <div className="absolute -bottom-2 -right-2 bg-rose-600 text-white p-2">
//               <LuUser size={16} />
//             </div>
//           </div>
//           <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white">
//             {user?.name || "KARTAVYA"}
//           </h2>
//           <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.4em] mt-2">
//             Unit_23 // Jaipur_District
//           </p>
//         </div>

//         {/* RIGHT COLUMN: DATA TERMINAL */}
//         <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">

//           {/* LOGIN & STATUS DETAILS */}
//           <div className="space-y-4">
//             <p className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-4">Identity_Credentials</p>

//             <div className="bg-neutral-900/50 border border-white/5 p-4 flex items-center gap-4">
//               <LuMail className="text-rose-600" />
//               <div>
//                 <p className="text-[8px] font-black text-white/20 uppercase tracking-widest">Email_Address</p>
//                 <p className="text-sm font-bold text-white italic">{user?.email}</p>
//               </div>
//             </div>

//             <div className="bg-neutral-900/50 border border-white/5 p-4 flex items-center gap-4">
//               <LuCalendar className="text-rose-600" />
//               <div>
//                 <p className="text-[8px] font-black text-white/20 uppercase tracking-widest">Current_Age</p>
//                 <p className="text-sm font-bold text-white italic">23 Years</p>
//               </div>
//             </div>

//             <div className="bg-neutral-900/50 border border-white/5 p-4 flex items-center gap-4">
//               <LuGraduationCap className="text-rose-600" />
//               <div>
//                 <p className="text-[8px] font-black text-white/20 uppercase tracking-widest">Academic_Status</p>
//                 <p className="text-sm font-bold text-white italic">College Student</p>
//               </div>
//             </div>
//           </div>

//           {/* PHYSICAL MEASUREMENTS */}
//           <div className="space-y-4">
//             <p className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-4">Physical_Biometrics</p>
//             {biometrics.map((bio, idx) => (
//               <div key={idx} className="bg-neutral-900/50 border border-white/5 p-4 flex items-center justify-between group hover:border-rose-600/50 transition-all">
//                 <div className="flex items-center gap-4">
//                   <span className="text-white/20 group-hover:text-rose-600 transition-colors">{bio.icon}</span>
//                   <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">{bio.label}</p>
//                 </div>
//                 <p className="text-lg font-black italic text-white">{bio.value}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* TERMINAL FOOTER */}
//       <div className="mt-auto pt-8 border-t border-white/5 flex justify-between items-center opacity-30">
//         <p className="text-[8px] font-black text-white/50 uppercase tracking-[0.4em]">AlphaFit_Bio_Archive_v1.0</p>
//         <div className="flex gap-2">
//           <div className="h-1 w-8 bg-rose-600" />
//           <div className="h-1 w-2 bg-white/20" />
//           <div className="h-1 w-2 bg-white/20" />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProfilePage;.

import React, { useContext, useState, useEffect } from "react";
import { UserContext } from "../../context/userContext";
import {
  LuUser, LuMail, LuGraduationCap, LuCalendar,
  LuRuler, LuDumbbell, LuChevronLeft, LuPencil, LuActivity, LuTarget, LuFlame, LuHeart
} from "react-icons/lu";

// onOpenUpdate is the function passed from UserDashboard to open the UpdateModal
const ProfilePage = ({ onBack, onOpenUpdate }) => {
  const { user } = useContext(UserContext);
  const [measurement, setMeasurement] = useState(null);

  useEffect(() => {
    const fetchLatestMeasurement = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;
        const response = await fetch("http://localhost:8000/api/measurements/latest", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        if (response.ok) {
          const data = await response.json();
          setMeasurement(data);
        }
      } catch (err) {
        console.error("Failed to fetch user measurements", err);
      }
    };
    fetchLatestMeasurement();
  }, [user]);

  // Measurements tracking for your fitness journey
  const biometrics = [
    { label: "Height", value: measurement?.height ? `${measurement.height} cm` : "-- cm", icon: <LuRuler size={16} /> },
    { label: "Weight", value: measurement?.weight ? `${measurement.weight} kg` : "-- kg", icon: <LuDumbbell size={16} /> },
    { label: "Age", value: measurement?.age ? `${measurement.age}` : (user?.age || "23"), icon: <LuCalendar size={16} /> },
  ];

  const fitnessParams = [
    { label: "Gender", value: measurement?.gender ? measurement.gender.replace(/_/g, " ") : "--", icon: <LuUser size={16} /> },
    { label: "Activity Level", value: measurement?.activityLevel ? measurement.activityLevel.replace(/_/g, " ") : "--", icon: <LuActivity size={16} /> },
    { label: "Goal", value: measurement?.goal ? measurement.goal.replace(/_/g, " ") : "--", icon: <LuTarget size={16} /> },
    { label: "Diet", value: measurement?.dietaryPreferences ? measurement.dietaryPreferences.replace(/_/g, " ") : "--", icon: <LuFlame size={16} /> },
  ];

  return (
    <div className="bg-neutral-950 border border-white/10 p-8 h-full flex flex-col relative font-sans overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-rose-600/5 blur-[120px] -z-10" />

      {/* Header with Navigation and Update Trigger */}
      <div className="flex items-center justify-between mb-12">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-rose-600 transition-colors"
        >
          <LuChevronLeft size={14} /> Back_to_Console
        </button>

        <button
          onClick={onOpenUpdate}
          className="flex items-center gap-2 px-4 py-2 bg-rose-600 text-[10px] font-black uppercase tracking-widest text-white hover:bg-white hover:text-black transition-all italic shadow-[0_0_15px_rgba(225,29,72,0.3)]"
        >
          <LuPencil size={14} /> Recalibrate_System_Data
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 flex-1">
        {/* LEFT COLUMN: IDENTITY CARD */}
        <div className="w-full lg:w-1/3 flex flex-col items-center">
          <div className="relative group mb-6">
            <div className="w-40 h-40 bg-neutral-900 border-2 border-white/10 flex items-center justify-center overflow-hidden">
              {user?.profileImageUrl ? (
                <img src={user.profileImageUrl} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <span className="text-6xl font-black text-rose-600 italic">
                  {user?.name?.charAt(0).toUpperCase() || "K"}
                </span>
              )}
            </div>
          </div>
          <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white text-center">
            {user?.name || "KARTAVYA"}
          </h2>
          <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.4em] mt-2">
            Unit_23 // Jaipur_Sector
          </p>
        </div>

        {/* RIGHT COLUMN: DATA TERMINAL */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <p className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-4">Identity_Credentials</p>

            <div className="bg-neutral-900/50 border border-white/5 p-4 flex items-center gap-4">
              <LuMail className="text-rose-600" />
              <div>
                <p className="text-[8px] font-black text-white/20 uppercase tracking-widest">Email_Address</p>
                <p className="text-sm font-bold text-white italic">{user?.email}</p>
              </div>
            </div>

            <div className="bg-neutral-900/50 border border-white/5 p-4 flex items-center gap-4">
              <LuGraduationCap className="text-rose-600" />
              <div>
                <p className="text-[8px] font-black text-white/20 uppercase tracking-widest">Academic_Status</p>
                <p className="text-sm font-bold text-white italic">{user?.college || "College Student"}</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-4">Physical_Biometrics</p>
            {biometrics.map((bio, idx) => (
              <div key={idx} className="bg-neutral-900/50 border border-white/5 p-4 flex items-center justify-between group hover:border-rose-600/50 transition-all">
                <div className="flex items-center gap-4">
                  <span className="text-white/20 group-hover:text-rose-600 transition-colors">{bio.icon}</span>
                  <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">{bio.label}</p>
                </div>
                <p className="text-lg font-black italic text-white">{bio.value}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4 md:col-span-2">
            <p className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-4">Fitness_Parameters</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {fitnessParams.map((param, idx) => (
                <div key={idx} className="bg-neutral-900/50 border border-white/5 p-4 flex items-center justify-between group hover:border-rose-600/50 transition-all">
                  <div className="flex items-center gap-4">
                    <span className="text-white/20 group-hover:text-rose-600 transition-colors">{param.icon}</span>
                    <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">{param.label}</p>
                  </div>
                  <p className="text-sm font-black italic text-white uppercase">{param.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-auto pt-8 border-t border-white/5 opacity-30 text-[8px] font-black text-white/50 uppercase tracking-[0.4em]">
        AlphaFit_Bio_Archive_Secure_Link_Jaipur_Node
      </footer>
    </div>
  );
};

export default ProfilePage;