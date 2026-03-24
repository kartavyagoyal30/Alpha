// import React, { useRef, useEffect, useState } from "react";
// import { Pose } from "@mediapipe/pose";
// import { Camera } from "@mediapipe/camera_utils";
// import * as drawingUtils from "@mediapipe/drawing_utils";

// export default function PoseDetectionPage() {
//   const videoRef = useRef(null);
//   const canvasRef = useRef(null);
//   const [exercise, setExercise] = useState("pushup");
//   const [counter, setCounter] = useState(0);
//   const [feedback, setFeedback] = useState("Get Ready...");
//   const [state, setState] = useState("get_ready");

//   // --- Angle utility ---
//   const calculateAngle = (a, b, c) => {
//     const radians =
//       Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x);
//     let angle = Math.abs((radians * 180.0) / Math.PI);
//     if (angle > 180) angle = 360 - angle;
//     return angle;
//   };

//   // --- Pose callback ---
//   const onResults = (results) => {
//     const canvasCtx = canvasRef.current.getContext("2d");
//     canvasCtx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
//     canvasCtx.drawImage(results.image, 0, 0, canvasRef.current.width, canvasRef.current.height);

//     if (results.poseLandmarks) {
//       drawingUtils.drawConnectors(canvasCtx, results.poseLandmarks, Pose.POSE_CONNECTIONS, {
//         color: "#00FF00",
//         lineWidth: 2,
//       });
//       drawingUtils.drawLandmarks(canvasCtx, results.poseLandmarks, {
//         color: "#FF0000",
//         lineWidth: 1,
//       });

//       const lm = results.poseLandmarks;
//       // Extract landmarks
//       const leftShoulder = lm[11];
//       const leftElbow = lm[13];
//       const leftWrist = lm[15];
//       const leftHip = lm[23];
//       const leftKnee = lm[25];
//       const leftAnkle = lm[27];

//       let newFeedback = feedback;
//       let newState = state;
//       let newCounter = counter;

//       if (exercise === "pushup") {
//         const elbowAngle = calculateAngle(leftShoulder, leftElbow, leftWrist);
//         const backAngle = calculateAngle(leftShoulder, leftHip, leftAnkle);

//         if (newState === "get_ready" && backAngle > 140 && elbowAngle > 150) {
//           newState = "ready";
//           newFeedback = "Good Form!";
//         } else if (newState === "ready" && elbowAngle < 95) {
//           newState = "down";
//           newFeedback = "Down!";
//         } else if (newState === "down" && elbowAngle > 150) {
//           newState = "ready";
//           newCounter += 1;
//           newFeedback = "Rep Counted!";
//         }
//       } else if (exercise === "squat") {
//         const kneeAngle = calculateAngle(leftHip, leftKnee, leftAnkle);
//         if (newState === "get_ready" && kneeAngle > 150) {
//           newState = "ready";
//           newFeedback = "Standing straight!";
//         } else if (newState === "ready" && kneeAngle < 100) {
//           newState = "down";
//           newFeedback = "Down!";
//         } else if (newState === "down" && kneeAngle > 140) {
//           newState = "ready";
//           newCounter += 1;
//           newFeedback = "Rep Counted!";
//         }
//       } else if (exercise === "plank") {
//         const backAngle = calculateAngle(leftShoulder, leftHip, leftAnkle);
//         if (backAngle > 160) {
//           newFeedback = "Hold!";
//         } else {
//           newFeedback = "Fix your position!";
//         }
//       }

//       setFeedback(newFeedback);
//       setCounter(newCounter);
//       setState(newState);
//     }
//   };

//   useEffect(() => {
//     const pose = new Pose({
//       locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`,
//     });

//     pose.setOptions({
//       modelComplexity: 1,
//       smoothLandmarks: true,
//       enableSegmentation: false,
//       minDetectionConfidence: 0.5,
//       minTrackingConfidence: 0.5,
//     });

//     pose.onResults(onResults);

//     const camera = new Camera(videoRef.current, {
//       onFrame: async () => {
//         await pose.send({ image: videoRef.current });
//       },
//       width: 640,
//       height: 480,
//     });

//     camera.start();

//     return () => {
//       camera.stop();
//     };
//   }, [exercise]);

//   return (
//     <div className="p-6 space-y-6">
//       <h1 className="text-3xl font-bold text-white mb-2">Pose Detection</h1>

//       {/* Dropdown for exercise selection */}
//       <div className="flex items-center gap-3 mb-4">
//         <label className="text-gray-300">Select Exercise:</label>
//         <select
//           value={exercise}
//           onChange={(e) => {
//             setExercise(e.target.value);
//             setCounter(0);
//             setState("get_ready");
//             setFeedback("Get Ready...");
//           }}
//           className="bg-gray-800 text-white rounded-lg p-2 border border-gray-600"
//         >
//           <option value="pushup">Push-up</option>
//           <option value="squat">Squat</option>
//           <option value="plank">Plank</option>
//         </select>
//       </div>

//       <div className="relative border border-gray-700 rounded-xl overflow-hidden w-fit mx-auto">
//         <video ref={videoRef} className="rounded-xl" width="640" height="480" autoPlay muted />
//         <canvas
//           ref={canvasRef}
//           width="640"
//           height="480"
//           className="absolute top-0 left-0"
//         ></canvas>
//       </div>

//       <div className="text-center mt-4 space-y-2">
//         <h2 className="text-xl text-purple-400 font-semibold">
//           {exercise.toUpperCase()}
//         </h2>
//         <p className="text-gray-300">Reps: <span className="text-white font-bold">{counter}</span></p>
//         <p className="text-gray-300">Status: <span className="text-yellow-400 font-semibold">{feedback}</span></p>
//       </div>
//     </div>
//   );
// }

// import React, { useRef, useEffect, useState, useCallback } from "react";
// import { Pose } from "@mediapipe/pose";
// import { Camera } from "@mediapipe/camera_utils";
// import * as drawingUtils from "@mediapipe/drawing_utils";
// import { LuCamera, LuDumbbell, LuRotateCcw, LuInfo } from "react-icons/lu";

// export default function PoseDetectionPage() {
//   const videoRef = useRef(null);
//   const canvasRef = useRef(null);
//   const [exercise, setExercise] = useState("pushup");
//   const [counter, setCounter] = useState(0);
//   const [feedback, setFeedback] = useState("Initializing Vision...");
//   const [state, setState] = useState("get_ready");

//   // --- Angle utility ---
//   const calculateAngle = (a, b, c) => {
//     const radians = Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x);
//     let angle = Math.abs((radians * 180.0) / Math.PI);
//     if (angle > 180) angle = 360 - angle;
//     return angle;
//   };

//   // --- Pose callback using useCallback for stability ---
//   const onResults = useCallback((results) => {
//     if (!canvasRef.current || !videoRef.current) return;

//     const canvasCtx = canvasRef.current.getContext("2d");
//     canvasCtx.save();
//     canvasCtx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

//     // Mirror the video for natural movement
//     canvasCtx.translate(canvasRef.current.width, 0);
//     canvasCtx.scale(-1, 1);

//     canvasCtx.drawImage(results.image, 0, 0, canvasRef.current.width, canvasRef.current.height);

//     if (results.poseLandmarks) {
//       // High-tech skeletal drawing
//       drawingUtils.drawConnectors(canvasCtx, results.poseLandmarks, Pose.POSE_CONNECTIONS, {
//         color: "#e11d48", // Rose-600 to match your dashboard
//         lineWidth: 3,
//       });
//       drawingUtils.drawLandmarks(canvasCtx, results.poseLandmarks, {
//         color: "#ffffff",
//         lineWidth: 1,
//         radius: 3,
//       });

//       const lm = results.poseLandmarks;

//       // Tracking Logic
//       let newFeedback = feedback;
//       let newState = state;
//       let newCounter = counter;

//       if (exercise === "pushup") {
//         const elbowAngle = calculateAngle(lm[11], lm[13], lm[15]); // Shoulder-Elbow-Wrist
//         const backAngle = calculateAngle(lm[11], lm[23], lm[27]);   // Shoulder-Hip-Ankle

//         if (newState === "get_ready" && elbowAngle > 160) {
//           newState = "ready";
//           newFeedback = "Core Locked. Descend.";
//         } else if (newState === "ready" && elbowAngle < 90) {
//           newState = "down";
//           newFeedback = "Push Up!";
//         } else if (newState === "down" && elbowAngle > 160) {
//           newState = "ready";
//           newCounter += 1;
//           newFeedback = "Rep Counted.";
//         }
//       }

//       else if (exercise === "bicep_curl") {
//         // Essential for your bicep/tricep supersets
//         const elbowAngle = calculateAngle(lm[11], lm[13], lm[15]);
//         if (elbowAngle > 160) {
//           newState = "down";
//           newFeedback = "Curl Up!";
//         } else if (newState === "down" && elbowAngle < 40) {
//           newState = "up";
//           newCounter += 1;
//           newFeedback = "Full Contraction.";
//         }
//       }

//       else if (exercise === "squat") {
//         const kneeAngle = calculateAngle(lm[23], lm[25], lm[27]); // Hip-Knee-Ankle
//         if (kneeAngle > 160) {
//           newState = "up";
//           newFeedback = "Lower your hips.";
//         } else if (newState === "up" && kneeAngle < 100) {
//           newState = "down";
//           newFeedback = "Stand up!";
//         } else if (newState === "down" && kneeAngle > 160) {
//           newState = "up";
//           newCounter += 1;
//           newFeedback = "Rep Counted.";
//         }
//       }

//       setFeedback(newFeedback);
//       setCounter(newCounter);
//       setState(newState);
//     }
//     canvasCtx.restore();
//   }, [exercise, counter, state, feedback]);

//   useEffect(() => {
//     const pose = new Pose({
//       locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`,
//     });

//     pose.setOptions({
//       modelComplexity: 1,
//       smoothLandmarks: true,
//       minDetectionConfidence: 0.6,
//       minTrackingConfidence: 0.6,
//     });

//     pose.onResults(onResults);

//     if (videoRef.current) {
//       const camera = new Camera(videoRef.current, {
//         onFrame: async () => {
//           await pose.send({ image: videoRef.current });
//         },
//         width: 640,
//         height: 480,
//       });
//       camera.start();

//       return () => {
//         camera.stop();
//         pose.close();
//       };
//     }
//   }, [onResults]);

//   return (
//     <div className="bg-neutral-950 border border-white/10 p-8 h-full flex flex-col relative font-sans overflow-hidden animate-in fade-in duration-500">

//       {/* 01. HEADER SECTION */}
//       <div className="flex justify-between items-start mb-8 border-b border-white/5 pb-6">
//         <div>
//           <h1 className="text-4xl font-black italic uppercase tracking-tighter text-white flex items-center gap-3">
//             <LuCamera className="text-rose-600" /> Vision_Tracking
//           </h1>
//           <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mt-1">
//             Jaipur_Sector_Biometric_Analysis
//           </p>
//         </div>

//         <div className="flex items-center gap-4">
//             <select
//               value={exercise}
//               onChange={(e) => {
//                 setExercise(e.target.value);
//                 setCounter(0);
//                 setState("get_ready");
//               }}
//               className="bg-neutral-900 border border-white/10 text-white text-[10px] font-black uppercase tracking-widest p-3 focus:border-rose-600 transition-all outline-none italic"
//             >
//               <option value="pushup">Protocol: Push-up</option>
//               <option value="bicep_curl">Protocol: Bicep Curl</option>
//               <option value="squat">Protocol: Squat</option>
//               <option value="plank">Protocol: Plank</option>
//             </select>

//             <button
//                 onClick={() => setCounter(0)}
//                 className="bg-white/5 hover:bg-rose-600 p-3 text-white transition-all group"
//             >
//                 <LuRotateCcw className="group-hover:rotate-180 transition-transform duration-500" />
//             </button>
//         </div>
//       </div>

//       {/* 02. MAIN ANALYSIS AREA */}
//       <div className="flex flex-col lg:flex-row gap-8 flex-1">

//         {/* VIDEO FEED */}
//         <div className="relative border border-white/5 bg-black aspect-video lg:flex-1 group">
//           <video ref={videoRef} className="hidden" width="640" height="480" autoPlay muted />
//           <canvas ref={canvasRef} width="640" height="480" className="w-full h-full object-cover" />

//           {/* Corner Decals */}
//           <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-rose-600 -translate-x-1 -translate-y-1" />
//           <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-rose-600 translate-x-1 translate-y-1" />

//           <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-4 py-2 border border-white/10">
//             <p className="text-[8px] font-black text-rose-500 uppercase tracking-widest">Feed_Status</p>
//             <p className="text-[10px] font-bold text-white uppercase italic">Live_Biometric_Sync</p>
//           </div>
//         </div>

//         {/* HUD (Heads Up Display) */}
//         <div className="w-full lg:w-72 flex flex-col gap-4">

//           {/* COUNTER CARD */}
//           <div className="bg-neutral-900 border border-white/5 p-6 flex flex-col items-center justify-center">
//             <p className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-2">Total_Reps</p>
//             <h2 className="text-7xl font-black italic text-rose-600 tabular-nums">
//               {counter < 10 ? `0${counter}` : counter}
//             </h2>
//           </div>

//           {/* FEEDBACK CARD */}
//           <div className="bg-neutral-900 border border-white/5 p-6 flex-1">
//             <div className="flex items-center gap-2 mb-4">
//                 <LuInfo className="text-rose-600" />
//                 <p className="text-[10px] font-black text-white/20 uppercase tracking-widest">Neural_Feedback</p>
//             </div>
//             <p className="text-xl font-black italic text-white leading-tight uppercase">
//               {feedback}
//             </p>

//             <div className="mt-8 pt-8 border-t border-white/5">
//                 <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-2">Active_Muscle_Group</p>
//                 <div className="flex items-center gap-3">
//                     <LuDumbbell className="text-rose-600" />
//                     <span className="text-xs font-bold text-white uppercase italic">
//                         {exercise === 'bicep_curl' ? 'Biceps Brachii' : exercise === 'pushup' ? 'Pectoralis / Triceps' : 'Lower Body'}
//                     </span>
//                 </div>
//             </div>
//           </div>

//         </div>
//       </div>

//       {/* FOOTER ACCOLADE */}
//       <footer className="mt-8 pt-6 border-t border-white/5 opacity-20 text-[8px] font-black text-white uppercase tracking-[0.5em]">
//         Neural_Link_Status: v2.4_Stable // Authorized: Kartavya
//       </footer>
//     </div>
//   );
// }

// import React, { useRef, useEffect, useState, useCallback } from "react";
// import { Pose } from "@mediapipe/pose";
// import { speak } from "../../utils/voice";
// import { Camera } from "@mediapipe/camera_utils";
// import * as drawingUtils from "@mediapipe/drawing_utils";
// import { LuCamera, LuDumbbell, LuRotateCcw, LuInfo, LuActivity } from "react-icons/lu";

// export default function PoseDetectionPage() {
//   const videoRef = useRef(null);
//   const canvasRef = useRef(null);
//   const [exercise, setExercise] = useState("pushup");
//   const [counter, setCounter] = useState(0);
//   const [feedback, setFeedback] = useState("Initializing Vision...");
//   const [state, setState] = useState("get_ready");

//   // --- Angle utility: Essential for biometric precision ---
//   const calculateAngle = (a, b, c) => {
//     const radians = Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x);
//     let angle = Math.abs((radians * 180.0) / Math.PI);
//     if (angle > 180) angle = 360 - angle;
//     return angle;
//   };

//   // --- Pose callback using useCallback to prevent re-render loops ---
//   const onResults = useCallback((results) => {
//     if (!canvasRef.current || !videoRef.current) return;

//     const canvasCtx = canvasRef.current.getContext("2d");
//     canvasCtx.save();
//     canvasCtx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

//     // Mirror the video for a natural Jaipur lab workout experience
//     canvasCtx.translate(canvasRef.current.width, 0);
//     canvasCtx.scale(-1, 1);

//     canvasCtx.drawImage(results.image, 0, 0, canvasRef.current.width, canvasRef.current.height);

//     if (results.poseLandmarks) {
//       // Drawing high-impact rose connectors to match Unit_23 theme
//       drawingUtils.drawConnectors(canvasCtx, results.poseLandmarks, Pose.POSE_CONNECTIONS, {
//         color: "#e11d48",
//         lineWidth: 3,
//       });
//       drawingUtils.drawLandmarks(canvasCtx, results.poseLandmarks, {
//         color: "#ffffff",
//         lineWidth: 1,
//         radius: 2,
//       });

//       const lm = results.poseLandmarks;
//       let newFeedback = feedback;
//       let newState = state;
//       let newCounter = counter;

//       // --- PROTOCOL LOGIC: PUSHUPS ---
//       if (exercise === "pushup") {
//         const elbowAngle = calculateAngle(lm[11], lm[13], lm[15]);
//         if (newState === "get_ready" && elbowAngle > 160) {
//           newState = "ready";
//           newFeedback = "Form Verified. Descend.";
//         } else if (newState === "ready" && elbowAngle < 90) {
//           newState = "down";
//           newFeedback = "Push Up!";
//         } else if (newState === "down" && elbowAngle > 160) {
//           newState = "ready";
//           newCounter += 1;
//           newFeedback = "Rep Counted.";
//         }
//       }

//       // --- PROTOCOL LOGIC: BICEP CURLS (Superset Part A) ---
//       else if (exercise === "bicep_curl") {
//         const elbowAngle = calculateAngle(lm[11], lm[13], lm[15]);
//         if (elbowAngle > 160) {
//           newState = "down";
//           newFeedback = "Curl Up!";
//         } else if (newState === "down" && elbowAngle < 35) {
//           newState = "up";
//           newCounter += 1;
//           newFeedback = "Peak Contraction!";
//         }
//       }

//       // --- PROTOCOL LOGIC: TRICEP EXTENSIONS (Superset Part B) ---
//       else if (exercise === "tricep_extension") {
//         const elbowAngle = calculateAngle(lm[11], lm[13], lm[15]);
//         if (elbowAngle < 50) {
//           newState = "ready";
//           newFeedback = "Extend Arms Fully.";
//         } else if (newState === "ready" && elbowAngle > 155) {
//           newState = "extended";
//           newCounter += 1;
//           newFeedback = "Tricep Locked.";
//         }
//       }

//       // --- PROTOCOL LOGIC: SHOULDER PRESS ---
//       else if (exercise === "shoulder_press") {
//         const elbowAngle = calculateAngle(lm[11], lm[13], lm[15]);
//         if (elbowAngle < 80) {
//           newState = "down";
//           newFeedback = "Press Overhead!";
//         } else if (newState === "down" && elbowAngle > 165) {
//           newState = "up";
//           newCounter += 1;
//           newFeedback = "Good Reach.";
//         }
//       }

//       // --- PROTOCOL LOGIC: SQUATS ---
//       else if (exercise === "squat") {
//         const kneeAngle = calculateAngle(lm[23], lm[25], lm[27]);
//         if (kneeAngle > 165) {
//           newState = "up";
//           newFeedback = "Lower Hips.";
//         } else if (newState === "up" && kneeAngle < 100) {
//           newState = "down";
//           newFeedback = "Drive Up!";
//         } else if (newState === "down" && kneeAngle > 165) {
//           newState = "up";
//           newCounter += 1;
//           newFeedback = "Rep Counted.";
//         }
//       }

//       setFeedback(newFeedback);
//       setCounter(newCounter);
//       setState(newState);
//     }
//     canvasCtx.restore();
//   }, [exercise, counter, state, feedback]);

//   useEffect(() => {
//     const pose = new Pose({
//       locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`,
//     });

//     pose.setOptions({
//       modelComplexity: 1,
//       smoothLandmarks: true,
//       minDetectionConfidence: 0.6,
//       minTrackingConfidence: 0.6,
//     });

//     pose.onResults(onResults);

//     const camera = new Camera(videoRef.current, {
//       onFrame: async () => {
//         await pose.send({ image: videoRef.current });
//       },
//       width: 640,
//       height: 480,
//     });
//     camera.start();

//     return () => {
//       camera.stop();
//       pose.close();
//     };
//   }, [onResults]);

//   return (
//     <div className="bg-neutral-950 border border-white/10 p-8 h-full flex flex-col relative font-sans overflow-hidden animate-in fade-in duration-500">

//       {/* HEADER SECTION */}
//       <div className="flex justify-between items-start mb-8 border-b border-white/5 pb-6">
//         <div>
//           <h1 className="text-4xl font-black italic uppercase tracking-tighter text-white flex items-center gap-3">
//             <LuCamera className="text-rose-600" /> Vision_Tracking
//           </h1>
//           <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mt-1">
//             Neural_Analysis // Jaipur_Sector
//           </p>
//         </div>

//         <div className="flex items-center gap-4">
//             <select
//               value={exercise}
//               onChange={(e) => {
//                 setExercise(e.target.value);
//                 setCounter(0);
//                 setState("get_ready");
//               }}
//               className="bg-neutral-900 border border-white/10 text-white text-[10px] font-black uppercase tracking-widest p-3 focus:border-rose-600 transition-all outline-none italic"
//             >
//               <option value="pushup">Protocol: Push-up</option>
//               <option value="bicep_curl">Protocol: Bicep Curl</option>
//               <option value="tricep_extension">Protocol: Tricep Ext.</option>
//               <option value="shoulder_press">Protocol: Shoulder Press</option>
//               <option value="squat">Protocol: Squat</option>
//             </select>

//             <button
//                 onClick={() => setCounter(0)}
//                 className="bg-white/5 hover:bg-rose-600 p-3 text-white transition-all group"
//             >
//                 <LuRotateCcw className="group-hover:rotate-180 transition-transform duration-500" />
//             </button>
//         </div>
//       </div>

//       <div className="flex flex-col lg:flex-row gap-8 flex-1">

//         {/* VIDEO HUD */}
//         <div className="relative border border-white/5 bg-black aspect-video lg:flex-1 group">
//           <video ref={videoRef} className="hidden" width="640" height="480" autoPlay muted />
//           <canvas ref={canvasRef} width="640" height="480" className="w-full h-full object-cover" />

//           <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 border border-white/10 flex items-center gap-2">
//             <div className="w-2 h-2 bg-rose-600 rounded-full animate-pulse" />
//             <span className="text-[9px] font-black text-white uppercase tracking-widest">Live_Skeletal_Sync</span>
//           </div>
//         </div>

//         {/* SIDEBAR METRICS */}
//         <div className="w-full lg:w-72 flex flex-col gap-4">

//           <div className="bg-neutral-900 border border-white/5 p-6 flex flex-col items-center justify-center">
//             <p className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-2">Rep_Counter</p>
//             <h2 className="text-7xl font-black italic text-rose-600 tabular-nums">
//               {counter < 10 ? `0${counter}` : counter}
//             </h2>
//           </div>

//           <div className="bg-neutral-900 border border-white/5 p-6 flex-1">
//             <div className="flex items-center gap-2 mb-4">
//                 <LuInfo className="text-rose-600" />
//                 <p className="text-[10px] font-black text-white/20 uppercase tracking-widest">Vision_Feedback</p>
//             </div>
//             <p className="text-xl font-black italic text-white leading-tight uppercase min-h-[3rem]">
//               {feedback}
//             </p>

//             <div className="mt-8 pt-8 border-t border-white/5">
//                 <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-2">Target_Group</p>
//                 <div className="flex items-center gap-3">
//                     <LuActivity className="text-rose-600" />
//                     <span className="text-xs font-bold text-white uppercase italic">
//                         {exercise.replace('_', ' ')}
//                     </span>
//                 </div>
//             </div>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }

//

// import React, { useRef, useEffect, useState, useCallback } from "react";
// import { Pose } from "@mediapipe/pose";
// import { speak } from "../../utils/voice";
// import { Camera } from "@mediapipe/camera_utils";
// import * as drawingUtils from "@mediapipe/drawing_utils";
// import { LuCamera, LuRotateCcw, LuInfo, LuActivity } from "react-icons/lu";

// export default function PoseDetectionPage() {
//   const videoRef = useRef(null);
//   const canvasRef = useRef(null);

//   /* ---------- PERFORMANCE REFS ---------- */
//   const counterRef = useRef(0);
//   const stateRef = useRef("get_ready");
//   const feedbackRef = useRef("Initializing Vision...");
//   const lastRepSpokenRef = useRef(0);
//   const lastFeedbackSpokenRef = useRef("");

//   /* ---------- REACT STATE (UI ONLY) ---------- */
//   const [exercise, setExercise] = useState("pushup");
//   const [counter, setCounter] = useState(0);
//   const [feedback, setFeedback] = useState("Initializing Vision...");

//   /* ---------- ANGLE CALC ---------- */
//   const calculateAngle = (a, b, c) => {
//     const radians =
//       Math.atan2(c.y - b.y, c.x - b.x) -
//       Math.atan2(a.y - b.y, a.x - b.x);
//     let angle = Math.abs((radians * 180.0) / Math.PI);
//     if (angle > 180) angle = 360 - angle;
//     return angle;
//   };

//   /* ---------- POSE LOOP ---------- */
//   const onResults = useCallback(
//     (results) => {
//       if (!canvasRef.current || !videoRef.current) return;

//       const canvasCtx = canvasRef.current.getContext("2d");
//       canvasCtx.save();
//       canvasCtx.clearRect(
//         0,
//         0,
//         canvasRef.current.width,
//         canvasRef.current.height
//       );

//       canvasCtx.translate(canvasRef.current.width, 0);
//       canvasCtx.scale(-1, 1);

//       canvasCtx.drawImage(
//         results.image,
//         0,
//         0,
//         canvasRef.current.width,
//         canvasRef.current.height
//       );

//       if (results.poseLandmarks) {
//         drawingUtils.drawConnectors(
//           canvasCtx,
//           results.poseLandmarks,
//           Pose.POSE_CONNECTIONS,
//           { color: "#e11d48", lineWidth: 2 }
//         );

//         const lm = results.poseLandmarks;

//         let newState = stateRef.current;
//         let newCounter = counterRef.current;
//         let newFeedback = feedbackRef.current;

//         /* ---------- PUSHUP ---------- */
//         if (exercise === "pushup") {
//           const elbowAngle = calculateAngle(lm[11], lm[13], lm[15]);

//           if (newState === "get_ready" && elbowAngle > 160) {
//             newState = "ready";
//             newFeedback = "Form Verified. Descend.";
//           } else if (newState === "ready" && elbowAngle < 90) {
//             newState = "down";
//             newFeedback = "Push Up!";
//           } else if (newState === "down" && elbowAngle > 160) {
//             newState = "ready";
//             newCounter += 1;
//             newFeedback = "Rep Counted.";
//           }
//         }

//         /* ---------- SQUAT ---------- */
//         else if (exercise === "squat") {
//           const kneeAngle = calculateAngle(lm[23], lm[25], lm[27]);

//           if (kneeAngle > 165) {
//             newState = "up";
//             newFeedback = "Lower Hips.";
//           } else if (newState === "up" && kneeAngle < 100) {
//             newState = "down";
//             newFeedback = "Drive Up!";
//           } else if (newState === "down" && kneeAngle > 165) {
//             newState = "up";
//             newCounter += 1;
//             newFeedback = "Rep Counted.";
//           }
//         }

//         /* ---------- UPDATE REFS (NO RERENDER) ---------- */
//         stateRef.current = newState;
//         counterRef.current = newCounter;
//         feedbackRef.current = newFeedback;

//         /* ---------- UPDATE UI ONLY IF CHANGED ---------- */
//         if (newCounter !== counter) setCounter(newCounter);
//         if (newFeedback !== feedback) setFeedback(newFeedback);
//       }

//       canvasCtx.restore();
//     },
//     [exercise, counter, feedback]
//   );

//   /* ---------- VOICE (NON BLOCKING) ---------- */

//   useEffect(() => {
//     if (counter > 0 && counter !== lastRepSpokenRef.current) {
//       if (!window.speechSynthesis.speaking) {
//         speak(`${counter}`);
//         lastRepSpokenRef.current = counter;
//       }
//     }
//   }, [counter]);

//   useEffect(() => {
//     if (
//       feedback &&
//       feedback !== lastFeedbackSpokenRef.current &&
//       feedback !== "Initializing Vision..."
//     ) {
//       if (!window.speechSynthesis.speaking) {
//         speak(feedback);
//         lastFeedbackSpokenRef.current = feedback;
//       }
//     }
//   }, [feedback]);

//   /* ---------- MEDIAPIPE INIT ---------- */
//   useEffect(() => {
//     const pose = new Pose({
//       locateFile: (file) =>
//         `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`,
//     });

//     pose.setOptions({
//       modelComplexity: 0, // 🔥 Lower = smoother
//       smoothLandmarks: true,
//       minDetectionConfidence: 0.5,
//       minTrackingConfidence: 0.5,
//     });

//     pose.onResults(onResults);

//     const camera = new Camera(videoRef.current, {
//       onFrame: async () => {
//         await pose.send({ image: videoRef.current });
//       },
//       width: 480,  // 🔥 Reduced resolution
//       height: 360,
//     });

//     camera.start();

//     return () => {
//       camera.stop();
//       pose.close();
//     };
//   }, [onResults]);

//   return (
//     <div className="bg-neutral-950 p-8 h-full flex flex-col">
//       <div className="flex justify-between mb-6">
//         <h1 className="text-3xl text-white flex items-center gap-2">
//           <LuCamera className="text-rose-600" /> Vision Tracking
//         </h1>

//         <button
//           onClick={() => {
//             counterRef.current = 0;
//             setCounter(0);
//           }}
//           className="bg-white/10 p-2 text-white"
//         >
//           <LuRotateCcw />
//         </button>
//       </div>

//       <div className="flex gap-6 flex-1">
//         <div className="flex-1 bg-black border border-white/10">
//           <video ref={videoRef} className="hidden" autoPlay muted />
//           <canvas ref={canvasRef} width="480" height="360" className="w-full h-full" />
//         </div>

//         <div className="w-64 flex flex-col gap-4">
//           <div className="bg-neutral-900 p-6 text-center">
//             <p className="text-white/40 text-xs">Rep Counter</p>
//             <h2 className="text-6xl text-rose-600">{counter}</h2>
//           </div>

//           <div className="bg-neutral-900 p-6">
//             <p className="text-white/40 text-xs mb-2">Feedback</p>
//             <p className="text-white font-bold">{feedback}</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// import React, { useRef, useEffect, useState, useCallback } from "react";
// import { Pose } from "@mediapipe/pose";
// import { Camera } from "@mediapipe/camera_utils";
// import * as drawingUtils from "@mediapipe/drawing_utils";
// import { LuCamera, LuDumbbell, LuRotateCcw, LuInfo, LuActivity } from "react-icons/lu";

// export default function PoseDetectionPage() {
//   const videoRef = useRef(null);
//   const canvasRef = useRef(null);
//   const [exercise, setExercise] = useState("pushup");
//   const [counter, setCounter] = useState(0);
//   const [feedback, setFeedback] = useState("Initializing Vision...");
//   const [state, setState] = useState("get_ready");

//   // --- Angle utility for biometric precision ---
//   const calculateAngle = (a, b, c) => {
//     const radians = Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x);
//     let angle = Math.abs((radians * 180.0) / Math.PI);
//     if (angle > 180) angle = 360 - angle;
//     return angle;
//   };

//   const onResults = useCallback((results) => {
//     if (!canvasRef.current || !videoRef.current) return;

//     const canvasCtx = canvasRef.current.getContext("2d");

//     // Auto-scale canvas to video dimensions to prevent skeletal offset
//     canvasRef.current.width = videoRef.current.videoWidth || 640;
//     canvasRef.current.height = videoRef.current.videoHeight || 480;

//     canvasCtx.save();
//     canvasCtx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

//     // Mirroring for natural Jaipur lab movement
//     canvasCtx.translate(canvasRef.current.width, 0);
//     canvasCtx.scale(-1, 1);

//     canvasCtx.drawImage(results.image, 0, 0, canvasRef.current.width, canvasRef.current.height);

//     if (results.poseLandmarks) {
//       drawingUtils.drawConnectors(canvasCtx, results.poseLandmarks, Pose.POSE_CONNECTIONS, {
//         color: "#e11d48",
//         lineWidth: 3,
//       });
//       drawingUtils.drawLandmarks(canvasCtx, results.poseLandmarks, {
//         color: "#ffffff",
//         lineWidth: 1,
//         radius: 2,
//       });

//       const lm = results.poseLandmarks;
//       let newFeedback = feedback;
//       let newState = state;
//       let newCounter = counter;

//       // --- PROTOCOL LOGIC: PUSHUPS ---
//       if (exercise === "pushup") {
//         const elbowAngle = calculateAngle(lm[11], lm[13], lm[15]);
//         if (newState === "get_ready" && elbowAngle > 160) {
//           newState = "ready";
//           newFeedback = "Form Verified. Descend.";
//         } else if (newState === "ready" && elbowAngle < 90) {
//           newState = "down";
//           newFeedback = "Push Up!";
//         } else if (newState === "down" && elbowAngle > 160) {
//           newState = "ready";
//           newCounter += 1;
//           newFeedback = "Rep Counted.";
//         }
//       }

//       // --- PROTOCOL LOGIC: BICEP CURLS ---
//       else if (exercise === "bicep_curl") {
//         const elbowAngle = calculateAngle(lm[11], lm[13], lm[15]);
//         if (elbowAngle > 160) {
//           newState = "down";
//           newFeedback = "Curl Up!";
//         } else if (newState === "down" && elbowAngle < 35) {
//           newState = "up";
//           newCounter += 1;
//           newFeedback = "Peak Contraction!";
//         }
//       }

//       // --- PROTOCOL LOGIC: TRICEP EXTENSIONS ---
//       else if (exercise === "tricep_extension") {
//         const elbowAngle = calculateAngle(lm[11], lm[13], lm[15]);
//         if (elbowAngle < 50) {
//           newState = "ready";
//           newFeedback = "Extend Arms Fully.";
//         } else if (newState === "ready" && elbowAngle > 155) {
//           newState = "extended";
//           newCounter += 1;
//           newFeedback = "Tricep Locked.";
//         }
//       }

//       // --- PROTOCOL LOGIC: SHOULDER PRESS ---
//       else if (exercise === "shoulder_press") {
//         const elbowAngle = calculateAngle(lm[11], lm[13], lm[15]);
//         if (elbowAngle < 80) {
//           newState = "down";
//           newFeedback = "Press Overhead!";
//         } else if (newState === "down" && elbowAngle > 165) {
//           newState = "up";
//           newCounter += 1;
//           newFeedback = "Good Reach.";
//         }
//       }

//       // --- PROTOCOL LOGIC: SQUATS ---
//       else if (exercise === "squat") {
//         const kneeAngle = calculateAngle(lm[23], lm[25], lm[27]);
//         if (kneeAngle > 165) {
//           newState = "up";
//           newFeedback = "Lower Hips.";
//         } else if (newState === "up" && kneeAngle < 100) {
//           newState = "down";
//           newFeedback = "Drive Up!";
//         } else if (newState === "down" && kneeAngle > 165) {
//           newState = "up";
//           newCounter += 1;
//           newFeedback = "Rep Counted.";
//         }
//       }

//       setFeedback(newFeedback);
//       setCounter(newCounter);
//       setState(newState);
//     }
//     canvasCtx.restore();
//   }, [exercise, counter, state, feedback]);

//   useEffect(() => {
//     let camera = null;

//     // Stable CDN Version for WASM files
//     const pose = new Pose({
//       locateFile: (file) => {
//         return `https://cdn.jsdelivr.net/npm/@mediapipe/pose@0.4.1624666670/${file}`;
//       },
//     });

//     pose.setOptions({
//       modelComplexity: 0,
//       smoothLandmarks: true,
//       minDetectionConfidence: 0.5,
//       minTrackingConfidence: 0.5,
//     });

//     pose.onResults(onResults);

//     if (videoRef.current) {
//       camera = new Camera(videoRef.current, {
//         onFrame: async () => {
//           await pose.send({ image: videoRef.current });
//         },
//         width: 640,
//         height: 480,
//       });

//       camera.start().catch(() => {
//         setFeedback("Camera Blocked. Check Permissions.");
//       });
//     }

//     return () => {
//       if (camera) camera.stop();
//       pose.close();
//     };
//   }, [onResults]);

//   return (
//     <div className="bg-neutral-950 border border-white/10 p-8 h-full flex flex-col relative font-sans overflow-hidden">

//       <div className="flex justify-between items-start mb-8 border-b border-white/5 pb-6">
//         <div>
//           <h1 className="text-4xl font-black italic uppercase tracking-tighter text-white flex items-center gap-3">
//             <LuCamera className="text-rose-600" /> Vision_Tracking
//           </h1>
//           <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mt-1">
//             Neural_Analysis // Jaipur_Sector // Unit_23
//           </p>
//         </div>

//         <div className="flex items-center gap-4">
//             <select
//               value={exercise}
//               onChange={(e) => {
//                 setExercise(e.target.value);
//                 setCounter(0);
//                 setState("get_ready");
//               }}
//               className="bg-neutral-900 border border-white/10 text-white text-[10px] font-black uppercase tracking-widest p-3 focus:border-rose-600 transition-all outline-none italic"
//             >
//               <option value="pushup">Protocol: Push-up</option>
//               <option value="bicep_curl">Protocol: Bicep Curl</option>
//               <option value="tricep_extension">Protocol: Tricep Ext.</option>
//               <option value="shoulder_press">Protocol: Shoulder Press</option>
//               <option value="squat">Protocol: Squat</option>
//             </select>

//             <button onClick={() => setCounter(0)} className="bg-white/5 hover:bg-rose-600 p-3 text-white transition-all">
//                 <LuRotateCcw />
//             </button>
//         </div>
//       </div>

//       <div className="flex flex-col lg:flex-row gap-8 flex-1">
//         <div className="relative border border-white/5 bg-black aspect-video lg:flex-1 group">
//           <video ref={videoRef} className="hidden" playsInline muted />
//           <canvas ref={canvasRef} className="w-full h-full object-cover" />

//           <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 border border-white/10 flex items-center gap-2">
//             <div className="w-2 h-2 bg-rose-600 rounded-full animate-pulse" />
//             <span className="text-[9px] font-black text-white uppercase tracking-widest">Live_Skeletal_Sync</span>
//           </div>
//         </div>

//         <div className="w-full lg:w-72 flex flex-col gap-4">
//           <div className="bg-neutral-900 border border-white/5 p-6 flex flex-col items-center justify-center">
//             <p className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-2">Rep_Counter</p>
//             <h2 className="text-7xl font-black italic text-rose-600 tabular-nums">
//               {counter < 10 ? `0${counter}` : counter}
//             </h2>
//           </div>

//           <div className="bg-neutral-900 border border-white/5 p-6 flex-1">
//             <div className="flex items-center gap-2 mb-4 text-rose-600">
//                 <LuInfo />
//                 <p className="text-[10px] font-black text-white/20 uppercase tracking-widest">Vision_Feedback</p>
//             </div>
//             <p className="text-xl font-black italic text-white leading-tight uppercase">
//               {feedback}
//             </p>

//             <div className="mt-8 pt-8 border-t border-white/5">
//                 <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-2">Active_Module</p>
//                 <div className="flex items-center gap-3">
//                     <LuActivity className="text-rose-600" />
//                     <span className="text-xs font-bold text-white uppercase italic">
//                         {exercise.replace('_', ' ')}
//                     </span>
//                 </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// import React, { useRef, useEffect, useState, useCallback } from "react";
// import * as posedetection from "@tensorflow-models/pose-detection";
// import * as tf from "@tensorflow/tfjs";
// import "@tensorflow/tfjs-backend-webgl";
// import { LuCamera, LuRotateCcw, LuInfo, LuActivity } from "react-icons/lu";

// export default function PoseDetectionPage() {
//   const videoRef = useRef(null);
//   const canvasRef = useRef(null);
//   const detectorRef = useRef(null);

//   const counterRef = useRef(0);
//   const stateRef = useRef("get_ready");

//   const timerRef = useRef(null);
//   const startTimeRef = useRef(null);

//   const [exercise, setExercise] = useState("pushup");
//   const [counter, setCounter] = useState(0);
//   const [feedback, setFeedback] = useState("Initializing Vision...");
//   const [time, setTime] = useState(0);

//   // --------------------------
//   // Angle Calculation
//   // --------------------------

//   const calculateAngle = (a, b, c) => {
//     const radians =
//       Math.atan2(c.y - b.y, c.x - b.x) -
//       Math.atan2(a.y - b.y, a.x - b.x);

//     let angle = Math.abs((radians * 180) / Math.PI);
//     if (angle > 180) angle = 360 - angle;
//     return angle;
//   };

//   // --------------------------
//   // Timer
//   // --------------------------

//   const startTimer = () => {
//     if (startTimeRef.current) return;

//     startTimeRef.current = Date.now();

//     timerRef.current = setInterval(() => {
//       const t = Math.floor((Date.now() - startTimeRef.current) / 1000);
//       setTime(t);
//     }, 1000);
//   };

//   const resetWorkout = () => {
//     counterRef.current = 0;
//     stateRef.current = "get_ready";
//     setCounter(0);

//     startTimeRef.current = null;
//     setTime(0);

//     if (timerRef.current) clearInterval(timerRef.current);
//   };

//   // --------------------------
//   // Drawing Skeleton
//   // --------------------------

//   const drawSkeleton = (ctx, keypoints) => {
//     ctx.strokeStyle = "#e11d48";
//     ctx.lineWidth = 3;

//     keypoints.forEach((kp) => {
//       if (kp.score > 0.4) {
//         ctx.beginPath();
//         ctx.arc(kp.x, kp.y, 4, 0, 2 * Math.PI);
//         ctx.fillStyle = "#fff";
//         ctx.fill();
//       }
//     });
//   };

//   // --------------------------
//   // Exercise Logic
//   // --------------------------

//   const processExercise = (keypoints) => {
//     const kp = {};
//     keypoints.forEach((k) => (kp[k.name] = k));

//     if (!kp.left_elbow || !kp.left_shoulder) return;

//     const elbowAngle = calculateAngle(
//       kp.left_shoulder,
//       kp.left_elbow,
//       kp.left_wrist
//     );

//     let newFeedback = feedback;

//     // PUSHUPS
//     if (exercise === "pushup") {
//       if (stateRef.current === "get_ready" && elbowAngle > 160) {
//         stateRef.current = "ready";
//         newFeedback = "Lower Chest";
//       }

//       else if (stateRef.current === "ready" && elbowAngle < 90) {
//         stateRef.current = "down";
//         newFeedback = "Push Up";
//         startTimer();
//       }

//       else if (stateRef.current === "down" && elbowAngle > 160) {
//         stateRef.current = "ready";
//         counterRef.current += 1;

//         setCounter(counterRef.current);
//         newFeedback = "Rep Counted";
//       }
//     }

//     // BICEP CURL
//     if (exercise === "bicep_curl") {

//       if (elbowAngle > 160) {
//         stateRef.current = "down";
//         newFeedback = "Curl Up";
//       }

//       else if (stateRef.current === "down" && elbowAngle < 40) {
//         stateRef.current = "up";
//         counterRef.current += 1;

//         setCounter(counterRef.current);
//         newFeedback = "Peak contraction";
//         startTimer();
//       }
//     }

//     // SQUATS
//     if (exercise === "squat") {

//       const kneeAngle = calculateAngle(
//         kp.left_hip,
//         kp.left_knee,
//         kp.left_ankle
//       );

//       if (kneeAngle > 165) {
//         stateRef.current = "up";
//         newFeedback = "Lower hips";
//       }

//       else if (stateRef.current === "up" && kneeAngle < 95) {
//         stateRef.current = "down";
//         newFeedback = "Drive up";
//         startTimer();
//       }

//       else if (stateRef.current === "down" && kneeAngle > 165) {
//         stateRef.current = "up";

//         counterRef.current += 1;
//         setCounter(counterRef.current);

//         newFeedback = "Rep Counted";
//       }
//     }

//     setFeedback(newFeedback);
//   };

//   // --------------------------
//   // Pose Loop
//   // --------------------------

//   const detectPose = useCallback(async () => {
//     if (!detectorRef.current || !videoRef.current) return;

//     const poses = await detectorRef.current.estimatePoses(videoRef.current);

//     const ctx = canvasRef.current.getContext("2d");

//     canvasRef.current.width = videoRef.current.videoWidth;
//     canvasRef.current.height = videoRef.current.videoHeight;

//     ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

//     ctx.drawImage(
//       videoRef.current,
//       0,
//       0,
//       canvasRef.current.width,
//       canvasRef.current.height
//     );

//     if (poses.length > 0) {
//       const keypoints = poses[0].keypoints;

//       drawSkeleton(ctx, keypoints);

//       processExercise(keypoints);
//     }

//     requestAnimationFrame(detectPose);
//   }, [exercise]);

//   // --------------------------
//   // Init Camera + Model
//   // --------------------------

//   useEffect(() => {

//     const init = async () => {

//       await tf.setBackend("webgl");

//       detectorRef.current =
//         await posedetection.createDetector(
//           posedetection.SupportedModels.MoveNet,
//           {
//             modelType: posedetection.movenet.modelType.SINGLEPOSE_LIGHTNING
//           }
//         );

//       const stream = await navigator.mediaDevices.getUserMedia({
//         video: true
//       });

//       videoRef.current.srcObject = stream;
//       videoRef.current.onloadeddata = () => detectPose();
//     };

//     init();

//     return () => {
//       if (timerRef.current) clearInterval(timerRef.current);
//     };

//   }, [detectPose]);

//   return (
//     <div className="bg-neutral-950 border border-white/10 p-8 h-full flex flex-col relative font-sans overflow-hidden">

//       <div className="flex justify-between items-start mb-8 border-b border-white/5 pb-6">

//         <div>
//           <h1 className="text-4xl font-black italic uppercase tracking-tighter text-white flex items-center gap-3">
//             <LuCamera className="text-rose-600" /> Vision_Tracking
//           </h1>

//           <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mt-1">
//             Neural_Analysis // AlphaFit
//           </p>
//         </div>

//         <div className="flex items-center gap-4">

//           <select
//             value={exercise}
//             onChange={(e) => {
//               setExercise(e.target.value);
//               resetWorkout();
//             }}
//             className="bg-neutral-900 border border-white/10 text-white text-[10px] font-black uppercase tracking-widest p-3"
//           >

//             <option value="pushup">Protocol: Push-up</option>
//             <option value="bicep_curl">Protocol: Bicep Curl</option>
//             <option value="squat">Protocol: Squat</option>

//           </select>

//           <button
//             onClick={resetWorkout}
//             className="bg-white/5 hover:bg-rose-600 p-3 text-white"
//           >
//             <LuRotateCcw />
//           </button>

//         </div>
//       </div>

//       <div className="flex flex-col lg:flex-row gap-8 flex-1">

//         <div className="relative border border-white/5 bg-black aspect-video lg:flex-1">

//           <video ref={videoRef} className="hidden" autoPlay playsInline />

//           <canvas ref={canvasRef} className="w-full h-full" />

//         </div>

//         <div className="w-full lg:w-72 flex flex-col gap-4">

//           <div className="bg-neutral-900 border border-white/5 p-6 flex flex-col items-center">

//             <p className="text-[10px] text-white/20 uppercase">
//               Rep Counter
//             </p>

//             <h2 className="text-7xl font-black italic text-rose-600">
//               {counter}
//             </h2>

//           </div>

//           <div className="bg-neutral-900 border border-white/5 p-6 flex flex-col items-center">

//             <p className="text-[10px] text-white/20 uppercase">
//               Set Timer
//             </p>

//             <h2 className="text-4xl font-black text-cyan-400">
//               {Math.floor(time / 60)}:
//               {String(time % 60).padStart(2, "0")}
//             </h2>

//           </div>

//           <div className="bg-neutral-900 border border-white/5 p-6 flex-1">

//             <div className="flex items-center gap-2 mb-4 text-rose-600">
//               <LuInfo />
//               <p className="text-[10px] text-white/20 uppercase">
//                 Vision Feedback
//               </p>
//             </div>

//             <p className="text-xl font-black italic text-white uppercase">
//               {feedback}
//             </p>

//             <div className="mt-8 pt-8 border-t border-white/5">

//               <p className="text-[8px] text-white/20 uppercase mb-2">
//                 Active Module
//               </p>

//               <div className="flex items-center gap-3">
//                 <LuActivity className="text-rose-600" />

//                 <span className="text-xs font-bold text-white uppercase italic">
//                   {exercise.replace("_", " ")}
//                 </span>

//               </div>

//             </div>

//           </div>

//         </div>

//       </div>
//     </div>
//   );
// }

// import React, { useRef, useEffect, useState, useCallback } from "react";
// import * as posedetection from "@tensorflow-models/pose-detection";
// import * as tf from "@tensorflow/tfjs";
// import "@tensorflow/tfjs-backend-webgl";

// import {
//   LuCamera,
//   LuRotateCcw,
//   LuInfo,
//   LuActivity
// } from "react-icons/lu";

// export default function PoseDetectionPage() {

//   const videoRef = useRef(null);
//   const canvasRef = useRef(null);
//   const detectorRef = useRef(null);

//   const counterRef = useRef(0);
//   const stateRef = useRef("down");

//   const timerRef = useRef(null);
//   const startTimeRef = useRef(null);

//   const [exercise, setExercise] = useState("bicep_curl");
//   const [counter, setCounter] = useState(0);
//   const [feedback, setFeedback] = useState("Initializing Vision...");
//   const [time, setTime] = useState(0);
//   const [timerRunning, setTimerRunning] = useState(false);

//   // --------------------------
//   // Angle Calculation
//   // --------------------------

//   const calculateAngle = (a, b, c) => {

//     const radians =
//       Math.atan2(c.y - b.y, c.x - b.x) -
//       Math.atan2(a.y - b.y, a.x - b.x);

//     let angle = Math.abs((radians * 180) / Math.PI);

//     if (angle > 180) angle = 360 - angle;

//     return angle;
//   };

//   // --------------------------
//   // Timer Controls
//   // --------------------------

//   const startTimer = () => {

//     if (timerRunning) return;

//     startTimeRef.current = Date.now();

//     timerRef.current = setInterval(() => {

//       const elapsed =
//         Math.floor((Date.now() - startTimeRef.current) / 1000);

//       setTime(elapsed);

//     }, 1000);

//     setTimerRunning(true);
//   };

//   const stopTimer = () => {

//     if (timerRef.current) {

//       clearInterval(timerRef.current);
//       timerRef.current = null;

//     }

//     setTimerRunning(false);
//   };

//   const resetWorkout = () => {

//     counterRef.current = 0;
//     setCounter(0);

//     stateRef.current = "down";

//     stopTimer();

//     startTimeRef.current = null;
//     setTime(0);
//   };

//   // --------------------------
//   // Draw Skeleton
//   // --------------------------

//   const drawSkeleton = (ctx, keypoints) => {

//     ctx.strokeStyle = "#e11d48";
//     ctx.lineWidth = 3;

//     keypoints.forEach((kp) => {

//       if (kp.score > 0.4) {

//         ctx.beginPath();
//         ctx.arc(kp.x, kp.y, 4, 0, 2 * Math.PI);
//         ctx.fillStyle = "#ffffff";
//         ctx.fill();

//       }

//     });

//   };

//   // --------------------------
//   // Exercise Processing
//   // --------------------------

//   const processExercise = (keypoints) => {

//     const kp = {};
//     keypoints.forEach((k) => (kp[k.name] = k));

//     if (
//       !kp.left_shoulder ||
//       !kp.left_elbow ||
//       !kp.left_wrist ||
//       !kp.left_hip
//     ) return;

//     if (
//       kp.left_elbow.score < 0.4 ||
//       kp.left_wrist.score < 0.4
//     ) return;

//     const elbowAngle = calculateAngle(
//       kp.left_shoulder,
//       kp.left_elbow,
//       kp.left_wrist
//     );

//     // ------------------------------------------------
//     // BICEP CURL FORM CHECK
//     // ------------------------------------------------

//     if (exercise === "bicep_curl") {

//       const elbowTorsoDistance =
//         Math.abs(kp.left_elbow.x - kp.left_hip.x);

//       if (elbowTorsoDistance > 80) {

//         setFeedback("Keep elbows close to body");
//         return;

//       }

//       const shoulderAngle = calculateAngle(
//         kp.left_elbow,
//         kp.left_shoulder,
//         kp.left_hip
//       );

//       if (shoulderAngle < 150) {

//         setFeedback("Keep upper arm stable");
//         return;

//       }

//       if (elbowAngle > 160) {

//         stateRef.current = "down";
//         setFeedback("Curl Up");

//       }

//       else if (
//         stateRef.current === "down" &&
//         elbowAngle < 45
//       ) {

//         stateRef.current = "up";

//         counterRef.current += 1;

//         setCounter(counterRef.current);

//         setFeedback("Good Rep");

//       }

//     }

//     // ------------------------------------------------
//     // SQUAT FORM CHECK
//     // ------------------------------------------------

//     if (exercise === "squat") {

//       if (!kp.left_knee || !kp.left_ankle) return;

//       const kneeAngle = calculateAngle(
//         kp.left_hip,
//         kp.left_knee,
//         kp.left_ankle
//       );

//       if (kneeAngle > 170) {

//         stateRef.current = "up";
//         setFeedback("Lower hips");

//       }

//       else if (
//         stateRef.current === "up" &&
//         kneeAngle < 95
//       ) {

//         stateRef.current = "down";

//         setFeedback("Drive Up");

//       }

//       else if (
//         stateRef.current === "down" &&
//         kneeAngle > 170
//       ) {

//         stateRef.current = "up";

//         counterRef.current += 1;

//         setCounter(counterRef.current);

//         setFeedback("Rep Counted");

//       }

//     }

//   };

//   // --------------------------
//   // Pose Detection Loop
//   // --------------------------

//   const detectPose = useCallback(async () => {

//     if (!detectorRef.current || !videoRef.current) return;

//     const poses =
//       await detectorRef.current.estimatePoses(videoRef.current);

//     const ctx = canvasRef.current.getContext("2d");

//     canvasRef.current.width = videoRef.current.videoWidth;
//     canvasRef.current.height = videoRef.current.videoHeight;

//     ctx.clearRect(
//       0,
//       0,
//       canvasRef.current.width,
//       canvasRef.current.height
//     );

//     ctx.drawImage(
//       videoRef.current,
//       0,
//       0,
//       canvasRef.current.width,
//       canvasRef.current.height
//     );

//     if (poses.length > 0) {

//       const keypoints = poses[0].keypoints;

//       drawSkeleton(ctx, keypoints);

//       processExercise(keypoints);

//     }

//     requestAnimationFrame(detectPose);

//   }, [exercise]);

//   // --------------------------
//   // Initialize Model + Camera
//   // --------------------------

//   useEffect(() => {

//     const init = async () => {

//       await tf.ready();
//       await tf.setBackend("webgl");

//       detectorRef.current =
//         await posedetection.createDetector(
//           posedetection.SupportedModels.MoveNet,
//           {
//             modelType:
//               posedetection.movenet.modelType.SINGLEPOSE_THUNDER
//           }
//         );

//       const stream =
//         await navigator.mediaDevices.getUserMedia({
//           video: { width: 640, height: 480 }
//         });

//       videoRef.current.srcObject = stream;

//       videoRef.current.onloadeddata = () => {

//         detectPose();

//       };

//     };

//     init();

//     return () => {

//       stopTimer();

//     };

//   }, [detectPose]);

//   return (

//     <div className="bg-neutral-950 border border-white/10 p-8 h-full flex flex-col relative font-sans overflow-hidden">

//       <div className="flex justify-between items-start mb-8 border-b border-white/5 pb-6">

//         <div>

//           <h1 className="text-4xl font-black italic uppercase tracking-tighter text-white flex items-center gap-3">

//             <LuCamera className="text-rose-600" />
//             Vision_Tracking

//           </h1>

//         </div>

//         <div className="flex items-center gap-4">

//           <select
//             value={exercise}
//             onChange={(e) => {

//               setExercise(e.target.value);
//               resetWorkout();

//             }}
//             className="bg-neutral-900 border border-white/10 text-white text-xs p-3"
//           >

//             <option value="bicep_curl">
//               Protocol: Bicep Curl
//             </option>

//             <option value="squat">
//               Protocol: Squat
//             </option>

//           </select>

//           <button
//             onClick={resetWorkout}
//             className="bg-white/5 hover:bg-rose-600 p-3 text-white"
//           >

//             <LuRotateCcw />

//           </button>

//         </div>

//       </div>

//       <div className="flex flex-col lg:flex-row gap-8 flex-1">

//         <div className="relative border border-white/5 bg-black aspect-video lg:flex-1">

//           <video
//             ref={videoRef}
//             className="hidden"
//             autoPlay
//             playsInline
//           />

//           <canvas
//             ref={canvasRef}
//             className="w-full h-full"
//           />

//         </div>

//         <div className="w-full lg:w-72 flex flex-col gap-4">

//           <div className="bg-neutral-900 border border-white/5 p-6 flex flex-col items-center">

//             <p className="text-xs text-white/30">
//               Rep Counter
//             </p>

//             <h2 className="text-6xl font-black text-rose-600">

//               {counter}

//             </h2>

//           </div>

//           <div className="bg-neutral-900 border border-white/5 p-6 flex flex-col items-center">

//             <p className="text-xs text-white/30">
//               Set Timer
//             </p>

//             <h2 className="text-3xl text-cyan-400 font-bold">

//               {Math.floor(time / 60)}:
//               {String(time % 60).padStart(2, "0")}

//             </h2>

//             <div className="flex gap-3 mt-4">

//               <button
//                 onClick={startTimer}
//                 className="bg-green-600 px-3 py-2 text-xs font-bold"
//               >
//                 Start
//               </button>

//               <button
//                 onClick={stopTimer}
//                 className="bg-red-600 px-3 py-2 text-xs font-bold"
//               >
//                 Stop
//               </button>

//             </div>

//           </div>

//           <div className="bg-neutral-900 border border-white/5 p-6 flex-1">

//             <div className="flex items-center gap-2 mb-4 text-rose-600">

//               <LuInfo />

//               <p className="text-xs text-white/30">
//                 Vision Feedback
//               </p>

//             </div>

//             <p className="text-lg text-white font-bold">

//               {feedback}

//             </p>

//             <div className="mt-6 pt-6 border-t border-white/10">

//               <p className="text-xs text-white/30 mb-2">

//                 Active Module

//               </p>

//               <div className="flex items-center gap-2">

//                 <LuActivity className="text-rose-600" />

//                 <span className="text-white">

//                   {exercise.replace("_", " ")}

//                 </span>

//               </div>

//             </div>

//           </div>

//         </div>

//       </div>

//     </div>
//   );
// }

import React, { useRef, useEffect, useState, useCallback } from "react";
import * as posedetection from "@tensorflow-models/pose-detection";
import * as tf from "@tensorflow/tfjs";
import "@tensorflow/tfjs-backend-webgl";

import { LuCamera, LuRotateCcw, LuInfo, LuActivity } from "react-icons/lu";

export default function PoseDetectionPage() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const detectorRef = useRef(null);

  const counterRef = useRef(0);
  const stateRef = useRef("idle");

  const timerRef = useRef(null);
  const startTimeRef = useRef(null);

  const [exercise, setExercise] = useState("bicep_curl");
  const [counter, setCounter] = useState(0);
  const [feedback, setFeedback] = useState("Initializing Vision...");
  const [time, setTime] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  const calculateAngle = (a, b, c) => {
    const radians =
      Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x);

    let angle = Math.abs((radians * 180) / Math.PI);
    if (angle > 180) angle = 360 - angle;
    return angle;
  };

  const startTimer = () => {
    if (timerRunning) return;

    // reset state before starting // update on 11/3/26
    stateRef.current = "idle";
    counterRef.current = 0;
    setCounter(0);

    startTimeRef.current = Date.now();

    timerRef.current = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
      setTime(elapsed);
    }, 1000);

    setTimerRunning(true);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    setTimerRunning(false);
    setFeedback("Workout paused"); // update on 11/3/26 for stopping timer feedback
  };

  const resetWorkout = () => {
    counterRef.current = 0;
    setCounter(0);

    stateRef.current = "idle";

    stopTimer();

    setTime(0);
    startTimeRef.current = null;
  };

  const drawSkeleton = (ctx, keypoints) => {
    ctx.strokeStyle = "#e11d48";
    ctx.lineWidth = 3;

    keypoints.forEach((kp) => {
      if (kp.score > 0.4) {
        ctx.beginPath();
        ctx.arc(kp.x, kp.y, 4, 0, 2 * Math.PI);
        ctx.fillStyle = "#fff";
        ctx.fill();
      }
    });
  };

  const processExercise = (keypoints) => {
    // Prevent rep counting if timer hasn't started // update on 11/3/26
    if (!timerRunning) {
      setFeedback("Start the timer to begin counting reps");
      return;
    }
    const kp = {};
    keypoints.forEach((k) => (kp[k.name] = k));

    if (!kp.left_shoulder || !kp.left_elbow || !kp.left_wrist) return;

    const elbowAngle = calculateAngle(
      kp.left_shoulder,
      kp.left_elbow,
      kp.left_wrist,
    );

    if (exercise === "bicep_curl") {
      const elbowTorsoDistance = Math.abs(kp.left_elbow.x - kp.left_hip.x);

      if (elbowTorsoDistance > 80) {
        setFeedback("Keep elbows close to body");
        return;
      }

      if (elbowAngle > 160) {
        stateRef.current = "down";
        setFeedback("Curl Up");
      } else if (stateRef.current === "down" && elbowAngle < 45) {
        stateRef.current = "up";

        counterRef.current += 1;
        setCounter(counterRef.current);

        setFeedback("Good Curl");
      }
    }

    if (exercise === "pushup") {
      const backAngle = calculateAngle(
        kp.left_shoulder,
        kp.left_hip,
        kp.left_ankle,
      );

      if (backAngle < 150) {
        setFeedback("Keep back straight");
        return;
      }

      if (elbowAngle > 165) {
        stateRef.current = "up";
        setFeedback("Lower chest");
      } else if (stateRef.current === "up" && elbowAngle < 90) {
        stateRef.current = "down";
        setFeedback("Push up");
      } else if (stateRef.current === "down" && elbowAngle > 165) {
        stateRef.current = "up";

        counterRef.current += 1;
        setCounter(counterRef.current);

        setFeedback("Good Pushup");
      }
    }

    if (exercise === "shoulder_press") {
      if (elbowAngle < 90) {
        stateRef.current = "down";
        setFeedback("Press Up");
      } else if (stateRef.current === "down" && elbowAngle > 165) {
        stateRef.current = "up";

        counterRef.current += 1;
        setCounter(counterRef.current);

        setFeedback("Full Extension");
      }
    }

    if (exercise === "tricep_extension") {
      if (elbowAngle < 60) {
        stateRef.current = "down";
        setFeedback("Extend Arms");
      } else if (stateRef.current === "down" && elbowAngle > 160) {
        stateRef.current = "up";

        counterRef.current += 1;
        setCounter(counterRef.current);

        setFeedback("Good Extension");
      }
    }

    if (exercise === "squat") {
      const kneeAngle = calculateAngle(
        kp.left_hip,
        kp.left_knee,
        kp.left_ankle,
      );

      if (kneeAngle > 170) {
        stateRef.current = "up";
        setFeedback("Lower Hips");
      } else if (stateRef.current === "up" && kneeAngle < 95) {
        stateRef.current = "down";
        setFeedback("Drive Up");
      } else if (stateRef.current === "down" && kneeAngle > 170) {
        stateRef.current = "up";

        counterRef.current += 1;
        setCounter(counterRef.current);

        setFeedback("Good Squat");
      }
    }

    if (exercise === "lunge") {
      const kneeAngle = calculateAngle(
        kp.left_hip,
        kp.left_knee,
        kp.left_ankle,
      );

      if (kneeAngle > 165) {
        stateRef.current = "up";
        setFeedback("Step Forward");
      } else if (stateRef.current === "up" && kneeAngle < 95) {
        stateRef.current = "down";
        setFeedback("Push Back");
      } else if (stateRef.current === "down" && kneeAngle > 165) {
        stateRef.current = "up";

        counterRef.current += 1;
        setCounter(counterRef.current);

        setFeedback("Good Lunge");
      }
    }
  };

  const detectPose = useCallback(async () => {
    if (!detectorRef.current || !videoRef.current) return;

    const poses = await detectorRef.current.estimatePoses(videoRef.current);

    const ctx = canvasRef.current.getContext("2d");

    canvasRef.current.width = videoRef.current.videoWidth;
    canvasRef.current.height = videoRef.current.videoHeight;

    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

    ctx.drawImage(
      videoRef.current,
      0,
      0,
      canvasRef.current.width,
      canvasRef.current.height,
    );

    if (poses.length > 0) {
      const keypoints = poses[0].keypoints;

      drawSkeleton(ctx, keypoints);

      // processExercise(keypoints);
      if (timerRunning) { // update on 11/3/26 to only process exercise if timer is running
        processExercise(keypoints);
      }
    }

    requestAnimationFrame(detectPose);
  }, [exercise]);

  useEffect(() => {
    const init = async () => {
      await tf.ready();
      await tf.setBackend("webgl");

      detectorRef.current = await posedetection.createDetector(
        posedetection.SupportedModels.MoveNet,
        {
          modelType: posedetection.movenet.modelType.SINGLEPOSE_THUNDER,
        },
      );

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480 },
      });

      videoRef.current.srcObject = stream;

      videoRef.current.onloadeddata = () => {
        detectPose();
      };
    };

    init();

    // return () => {
    //   stopTimer();
    // };
    return () => {
      stopTimer();

      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = videoRef.current.srcObject.getTracks();
        tracks.forEach((track) => track.stop());
      }

      if (detectorRef.current) {
        detectorRef.current.dispose();
      }
    }; //added on 11/3/26 for stop memory leak
  }, [detectPose]);

  return (
    <div className="bg-neutral-950 border border-white/10 p-8 h-full flex flex-col">
      <div className="flex justify-between mb-8">
        <h1 className="text-3xl text-white flex gap-2">
          <LuCamera /> Vision Tracking
        </h1>

        <div className="flex gap-3">
          <select
            value={exercise}
            onChange={(e) => {
              setExercise(e.target.value);
              resetWorkout();
            }}
            className="bg-neutral-900 text-white p-2"
          >
            <option value="bicep_curl">Bicep Curl</option>
            <option value="pushup">Push-up</option>
            <option value="shoulder_press">Shoulder Press</option>
            <option value="tricep_extension">Tricep Extension</option>
            <option value="squat">Squat</option>
            <option value="lunge">Lunge</option>
          </select>

          <button onClick={resetWorkout} className="bg-rose-600 p-2 text-white">
            <LuRotateCcw />
          </button>
        </div>
      </div>

      <div className="flex gap-8 flex-1">
        <div className="flex-1 bg-black">
          <video ref={videoRef} className="hidden" autoPlay playsInline />

          <canvas ref={canvasRef} className="w-full h-full" />
        </div>

        <div className="w-72 flex flex-col gap-4">
          <div className="bg-neutral-900 p-4 text-center">
            <p className="text-white/40">Reps</p>

            <h2 className="text-6xl text-rose-500">{counter}</h2>
          </div>

          <div className="bg-neutral-900 p-4 text-center">
            <p className="text-white/40">Set Timer</p>

            <h2 className="text-3xl text-cyan-400">
              {Math.floor(time / 60)}:{String(time % 60).padStart(2, "0")}
            </h2>

            <div className="flex gap-3 mt-3 justify-center">
              <button
                onClick={startTimer}
                className="bg-green-600 px-3 py-1 text-sm"
              >
                Start
              </button>

              <button
                onClick={stopTimer}
                className="bg-red-600 px-3 py-1 text-sm"
              >
                Stop
              </button>
            </div>
          </div>

          <div className="bg-neutral-900 p-4">
            <p className="text-white/40 mb-2 flex items-center gap-2">
              <LuInfo /> Feedback
            </p>

            <p className="text-white font-bold">{feedback}</p>

            <div className="mt-4 flex gap-2 items-center">
              <LuActivity className="text-rose-600" />

              <span className="text-white">{exercise.replace("_", " ")}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
