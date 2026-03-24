// import React, { useEffect, useState } from "react";

// const MotivationBanner = () => {
//   const [quote, setQuote] = useState({ q: "", a: "" });

//   useEffect(() => {
//     const quotes = [
//       { q: "The only bad workout is the one that didn't happen.", a: "Unknown" },
//       { q: "You don't have to be extreme, just consistent.", a: "Unknown" },
//       { q: "Progress, not perfection.", a: "Unknown" },
//     ];
//     setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
//   }, []);

//   return (
//     <div className="bg-gradient-to-r from-purple-800/50 to-indigo-800/50 rounded-2xl p-6 border border-purple-700/50 shadow-lg">
//       <p className="text-sm text-gray-300">Daily Motivation</p>
//       <p className="mt-2 text-xl font-semibold text-white">"{quote.q}"</p>
//       <p className="text-right text-sm text-gray-400">— {quote.a}</p>
//     </div>
//   );
// };

// export default MotivationBanner;

import React, { useEffect, useState } from "react";

const MotivationBanner = () => {
  const [quote, setQuote] = useState({ q: "", a: "" });

  useEffect(() => {
    const tacticalDirectives = [
      { q: "ESTABLISH THE BASELINE. CONSISTENCY IS THE ONLY METRIC.", a: "CORE SYSTEM" },
      { q: "FATIGUE IS A DATA POINT. IGNORE THE NOISE.", a: "LAB OVERSEER" },
      { q: "FUEL THE MACHINE. PRECISION IN EVERY MACRO.", a: "NUTRITION LOGIC" },
      { q: "MIND OVER MASS. THE WILL IS THE STRONGEST MUSCLE.", a: "CMD. ALPHA" },
      { q: "RECOVERY IS NOT WEAKNESS. IT IS CALIBRATION.", a: "BIO-SYNC" },
      { q: "EXECUTE THE PROTOCOL WITHOUT HESITATION.", a: "TACTICAL UNIT" },
      { q: "YOUR ONLY COMPETITION IS YESTERDAY'S LOGS.", a: "DATA ARCHIVE" },
      { q: "DISCIPLINE OUTLASTS MOTIVATION. EVERY SINGLE TIME.", a: "SYSTEM ARCHITECT" },
      { q: "ADAPT. OVERCOME. REPEAT. THE ALPHA LOOP.", a: "CENTRAL PROCESSING" },
      { q: "A WEAK CORE IS A SYSTEM FAILURE. STRENGTHEN THE FOUNDATION.", a: "STRUCTURAL ENG" },
      { q: "HYDRATION IS THE OIL OF THE BIOLOGICAL ENGINE.", a: "FUEL CELL" },
      { q: "LIMITS ARE ILLUSIONS CREATED BY AN UNTRAINED MIND.", a: "NEURAL COMMAND" },
      { q: "BEYOND THE COMFORT ZONE LIES THE UPGRADE.", a: "EVOLUTION DEPT" },
      { q: "SWEAT IS THE PHYSICAL MANIFESTATION OF EFFORT.", a: "THERMAL SENSOR" },
      { q: "STAY VIGILANT. STICK TO THE PLAN. REAP THE GAINS.", a: "LOGISTICS DIV" },
      { q: "PAIN IS THE FEEDBACK OF GROWTH. ANALYZE AND PUSH.", a: "SENSORY ARRAY" },
      { q: "THE SYSTEM FLOURISHES UNDER PRESSURE.", a: "STRESS TESTER" },
      { q: "VICTORY IS BOUGHT IN THE EARLY HOURS OF DISCIPLINE.", a: "CHRONOS UNIT" },
      { q: "REPLACE EXCUSES WITH ACTIONABLE DATA.", a: "LOGIC GATE" },
      { q: "THE BODY FOLLOWS WHERE THE MIND DIRECTS.", a: "NEURAL LINK" },
      { q: "SMALL INCREMENTS LEAD TO MASSIVE DISPLACEMENTS.", a: "KINETIC CALC" },
      { q: "DO NOT MISTAKE MOVEMENT FOR PROGRESS. BE INTENTIONAL.", a: "STRATEGY CORE" },
      { q: "YOUR POTENTIAL IS AN UNTAPPED ENERGY SOURCE.", a: "POWER GRID" },
      { q: "COMPLACENCY IS THE ENEMY OF THE ELITE.", a: "CMD. ALPHA" },
      { q: "REST IS A COMPONENT OF THE PROTOCOL. DO NOT SKIP.", a: "BIO-MAINTENANCE" },
      { q: "ELEVATE THE HEART RATE. STRENGTHEN THE ENGINE.", a: "PULSE COMMAND" },
      { q: "CONSISTENCY IS THE ANCHOR IN THE STORM OF CHAOS.", a: "STABILITY MOD" },
      { q: "TRANSFORMATION IS A MARATHON, NOT A SPRINT.", a: "ENDURANCE LAB" },
      { q: "EVERY REP IS A VOTE FOR THE PERSON YOU ARE BECOMING.", a: "IDENTITY CORE" },
      { q: "THE GRIND IS THE LABORATORY OF EXCELLENCE.", a: "ALPHA LABS" },
      { q: "END OF MONTH ASSESSMENT: NO RETREAT. NO SURRENDER.", a: "CMD. ALPHA" }
    ];

    // Daily Seed Logic
    const today = new Date();
    const dateSeed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
    const dailyIndex = dateSeed % tacticalDirectives.length;
    
    setQuote(tacticalDirectives[dailyIndex]);
  }, []);

  return (
    <div className="relative group overflow-hidden bg-neutral-950 border border-white/10 p-6 md:p-8">
      {/* Background CRT Scanline Effect */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(255,255,255,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
      
      {/* Industrial Accent Corner */}
      <div className="absolute top-0 right-0">
        <div className="h-12 w-12 border-t-2 border-r-2 border-rose-600 opacity-50" />
      </div>

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-2 w-2 bg-rose-600 rounded-full animate-ping" />
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-rose-500">
            Incoming Directive // Daily Sync Active
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-black italic uppercase text-white tracking-tighter leading-tight">
              "{quote.q}"
            </h2>
          </div>
          
          <div className="text-right shrink-0">
            <p className="text-[9px] font-black text-white/30 uppercase tracking-widest mb-1">Source Authority</p>
            <p className="text-sm font-bold text-white italic uppercase border-b border-rose-600/50 pb-1">
              — {quote.a}
            </p>
          </div>
        </div>
      </div>

      {/* Aesthetic Grid Border Accent */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  );
};

export default MotivationBanner;