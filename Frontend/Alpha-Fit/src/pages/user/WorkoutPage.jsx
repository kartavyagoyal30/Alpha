import React, { useState, useEffect } from "react";
import axios from "../../utils/axiosInstance";
import toast from "react-hot-toast";
import exerciseLibrary from "../../data/exerciseLibrary";
import {
  LuDumbbell, LuPlus, LuTrash2, LuCheck, LuChevronDown,
  LuChevronUp, LuZap, LuTarget, LuFlame
} from "react-icons/lu";

const BODY_PARTS = Object.keys(exerciseLibrary);

const DIFFICULTY_COLOR = {
  beginner: "text-green-400 border-green-400/30",
  intermediate: "text-yellow-400 border-yellow-400/30",
  advanced: "text-rose-400 border-rose-400/30",
};

export default function WorkoutPage({ onWorkoutAdded }) {
  const [selectedBodyPart, setSelectedBodyPart] = useState(BODY_PARTS[0]);
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [expandedAlts, setExpandedAlts] = useState({});
  const [sets, setSets] = useState([{ weight: "", reps: "" }]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Reset sets when exercise changes
  useEffect(() => {
    setSets([{ weight: "", reps: "" }]);
    setSuccess(false);
  }, [selectedExercise]);

  // ─── Set Helpers ────────────────────────────────────────
  const addSet = () => setSets((prev) => [...prev, { weight: "", reps: "" }]);

  const removeSet = (i) => setSets((prev) => prev.filter((_, idx) => idx !== i));

  const updateSet = (i, field, val) => {
    setSets((prev) => {
      const next = [...prev];
      next[i] = { ...next[i], [field]: val };
      return next;
    });
  };

  // ─── Computed Stats ──────────────────────────────────────
  const filledSets = sets.filter((s) => s.weight > 0 && s.reps > 0);
  const totalVolume = filledSets.reduce(
    (sum, s) => sum + Number(s.weight) * Number(s.reps),
    0
  );
  const maxWeight = filledSets.length
    ? Math.max(...filledSets.map((s) => Number(s.weight)))
    : 0;

  // ─── Submit ──────────────────────────────────────────────
  const handleSubmit = async () => {
    if (!selectedExercise) return toast.error("Select an exercise first");
    const validSets = sets.filter(
      (s) => s.weight !== "" && s.reps !== "" && Number(s.weight) > 0 && Number(s.reps) > 0
    );
    if (validSets.length === 0) return toast.error("Add at least one valid set");

    try {
      setLoading(true);
      const res = await axios.post("/workout", {
        exercise: selectedExercise.name,
        sets: validSets.map((s) => ({
          weight: Number(s.weight),
          reps: Number(s.reps),
        })),
      });

      const isPR = res.data?.isPR;
      toast.success(
        isPR
          ? `🏆 NEW PR! ${selectedExercise.name} logged!`
          : `✅ ${selectedExercise.name} logged!`
      );
      setSuccess(true);
      setSets([{ weight: "", reps: "" }]);
      if (onWorkoutAdded) onWorkoutAdded();
    } catch (err) {
      toast.error("Failed to log workout");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-neutral-950 p-6 space-y-8 font-sans animate-in fade-in duration-500 min-h-full">

      {/* HEADER */}
      <div className="border-b border-white/5 pb-5">
        <h2 className="text-4xl font-black italic text-white uppercase tracking-tighter flex items-center gap-3">
          <LuDumbbell className="text-rose-600" /> Combat_Routines
        </h2>
        <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mt-1">
          Select a body part → choose an exercise → log your sets
        </p>
      </div>

      {/* BODY PART TABS */}
      <div className="flex flex-wrap gap-2">
        {BODY_PARTS.map((part) => (
          <button
            key={part}
            onClick={() => {
              setSelectedBodyPart(part);
              setSelectedExercise(null);
            }}
            className={`px-5 py-2 text-[10px] font-black uppercase tracking-widest transition-all italic border ${
              selectedBodyPart === part
                ? "bg-rose-600 border-rose-600 text-white shadow-[0_0_15px_rgba(225,29,72,0.3)]"
                : "bg-transparent border-white/10 text-white/40 hover:border-white/20"
            }`}
          >
            {part}
          </button>
        ))}
      </div>

      {/* EXERCISE GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {exerciseLibrary[selectedBodyPart]?.map((exercise) => {
          const isSelected = selectedExercise?.name === exercise.name;
          const altsOpen = expandedAlts[exercise.name];

          return (
            <div
              key={exercise.name}
              onClick={() => setSelectedExercise(isSelected ? null : exercise)}
              className={`p-5 border cursor-pointer transition-all group ${
                isSelected
                  ? "border-rose-600/60 bg-rose-600/5 shadow-[0_0_20px_rgba(225,29,72,0.1)]"
                  : "border-white/5 bg-neutral-900/50 hover:border-white/15"
              }`}
            >
              {/* Title Row */}
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <h3 className={`font-black italic uppercase text-sm tracking-tight ${isSelected ? "text-rose-400" : "text-white"}`}>
                    {exercise.name}
                  </h3>
                  <p className="text-[9px] font-black text-white/30 uppercase tracking-wider mt-0.5">
                    {exercise.muscleGroup}
                  </p>
                </div>
                <span className={`text-[8px] font-black uppercase border px-2 py-0.5 shrink-0 ${DIFFICULTY_COLOR[exercise.difficulty]}`}>
                  {exercise.difficulty}
                </span>
              </div>

              {/* Description */}
              <p className="text-[11px] text-white/30 leading-relaxed mb-3">
                {exercise.description}
              </p>

              {/* Alternatives */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setExpandedAlts((prev) => ({ ...prev, [exercise.name]: !prev[exercise.name] }));
                }}
                className="flex items-center gap-1 text-[9px] font-black text-white/30 uppercase hover:text-white/60 transition-colors"
              >
                <LuTarget size={11} className="text-rose-600" />
                Alternatives ({exercise.alternatives.length})
                {altsOpen ? <LuChevronUp size={11} /> : <LuChevronDown size={11} />}
              </button>

              {altsOpen && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {exercise.alternatives.map((alt) => (
                    <span
                      key={alt}
                      className="text-[9px] font-bold bg-white/5 border border-white/10 px-2 py-0.5 text-white/50 italic"
                    >
                      {alt}
                    </span>
                  ))}
                </div>
              )}

              {/* Selected badge */}
              {isSelected && (
                <div className="mt-3 border-t border-rose-600/20 pt-2 text-[9px] font-black text-rose-500 uppercase tracking-widest flex items-center gap-1">
                  <LuCheck size={11} /> Selected — log your sets below
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* SET LOGGER PANEL */}
      {selectedExercise && (
        <div className="bg-neutral-900 border border-rose-600/30 p-6 space-y-5 animate-in fade-in duration-300">

          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black italic uppercase text-white flex items-center gap-2">
                <LuFlame className="text-rose-600" /> {selectedExercise.name}
              </h3>
              <p className="text-[9px] text-white/30 uppercase font-black tracking-widest mt-0.5">
                {selectedExercise.muscleGroup}
              </p>
            </div>

            {/* Live Stats */}
            <div className="flex gap-6 border-l border-white/5 pl-6">
              <div className="text-center">
                <p className="text-[8px] font-black text-rose-500 uppercase tracking-widest">Volume</p>
                <p className="text-xl font-black italic text-white">{totalVolume}<span className="text-[9px] text-white/20 ml-0.5">kg</span></p>
              </div>
              <div className="text-center">
                <p className="text-[8px] font-black text-white/30 uppercase tracking-widest">Top Set</p>
                <p className="text-xl font-black italic text-white">{maxWeight}<span className="text-[9px] text-white/20 ml-0.5">kg</span></p>
              </div>
              <div className="text-center">
                <p className="text-[8px] font-black text-white/30 uppercase tracking-widest">Sets</p>
                <p className="text-xl font-black italic text-white">{filledSets.length}</p>
              </div>
            </div>
          </div>

          {/* Set rows */}
          <div className="space-y-2">
            <div className="grid grid-cols-12 gap-2 text-[9px] font-black text-white/20 uppercase tracking-widest px-1">
              <span className="col-span-2">Set</span>
              <span className="col-span-4">Weight (kg)</span>
              <span className="col-span-4">Reps</span>
              <span className="col-span-2">Vol</span>
            </div>

            {sets.map((set, i) => {
              const rowVol = set.weight > 0 && set.reps > 0
                ? Number(set.weight) * Number(set.reps)
                : 0;

              return (
                <div key={i} className="grid grid-cols-12 gap-2 items-center group">
                  <div className="col-span-2 text-[10px] font-black text-rose-600 italic">
                    S{i + 1}
                  </div>
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    placeholder="0"
                    value={set.weight}
                    onChange={(e) => updateSet(i, "weight", e.target.value)}
                    className="col-span-4 bg-black border border-white/10 focus:border-rose-600 text-white font-bold p-2 text-sm outline-none transition-colors text-center"
                  />
                  <input
                    type="number"
                    min="0"
                    step="1"
                    placeholder="0"
                    value={set.reps}
                    onChange={(e) => updateSet(i, "reps", e.target.value)}
                    className="col-span-4 bg-black border border-white/10 focus:border-rose-600 text-white font-bold p-2 text-sm outline-none transition-colors text-center"
                  />
                  <div className="col-span-1 text-[10px] font-black text-white/30 text-center">
                    {rowVol > 0 ? rowVol : "—"}
                  </div>
                  {sets.length > 1 ? (
                    <button
                      onClick={() => removeSet(i)}
                      className="col-span-1 text-white/15 hover:text-rose-500 transition-colors flex justify-center"
                    >
                      <LuTrash2 size={14} />
                    </button>
                  ) : <div className="col-span-1" />}
                </div>
              );
            })}
          </div>

          {/* Add Set + Submit */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={addSet}
              className="flex items-center gap-2 px-5 py-3 text-[10px] font-black uppercase tracking-widest border border-white/10 text-white/40 hover:border-white/25 hover:text-white transition-all italic"
            >
              <LuPlus size={14} /> Add Set
            </button>

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-rose-600 hover:bg-rose-500 text-white font-black text-[10px] uppercase tracking-widest transition-all disabled:opacity-50"
            >
              <LuZap size={14} />
              {loading ? "Logging..." : success ? "Logged! Log Again?" : "Log Workout"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}