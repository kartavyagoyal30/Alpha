// // src/components/modals/UpdateModal.jsx
// import React, { useState } from "react";

// const UpdateModal = ({ onClose }) => {
//   const savedUser = JSON.parse(localStorage.getItem("user")) || {
//     name: "Alex Morgan",
//     email: "alex@example.com",
//   };
//   const [form, setForm] = useState(savedUser);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     localStorage.setItem("user", JSON.stringify(form));
//     alert("Profile updated successfully!");
//     onClose();
//   };

//   return (
//     <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
//       <div className="bg-gray-800 p-6 rounded-xl w-80 border border-gray-700 shadow-lg">
//         <h2 className="text-xl font-semibold mb-4 text-white">Update Profile</h2>
//         <form onSubmit={handleSubmit} className="space-y-3">
//           <input
//             type="text"
//             value={form.name}
//             onChange={(e) => setForm({ ...form, name: e.target.value })}
//             className="w-full p-2 rounded bg-gray-700 text-white"
//             placeholder="Name"
//             required
//           />
//           <input
//             type="email"
//             value={form.email}
//             onChange={(e) => setForm({ ...form, email: e.target.value })}
//             className="w-full p-2 rounded bg-gray-700 text-white"
//             placeholder="Email"
//             required
//           />
//           <button
//             type="submit"
//             className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-500 transition"
//           >
//             Save Changes
//           </button>
//         </form>
//         <button
//           onClick={onClose}
//           className="mt-3 w-full py-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition"
//         >
//           Cancel
//         </button>
//       </div>
//     </div>
//   );
// };

// export default UpdateModal;


import React, { useState, useContext } from "react";
import { UserContext } from "../../context/userContext";
import toast from "react-hot-toast";
import axiosInstance from "../../utils/axiosInstance";
import { LuSave, LuX, LuUser, LuRuler, LuDumbbell, LuGraduationCap } from "react-icons/lu";

const UpdateModal = ({ onClose }) => {
  const { user, updateUser } = useContext(UserContext);
  const [loading, setLoading] = useState(false);

  // Initialize state with current user data
  const [formData, setFormData] = useState({
    name: user?.name || "",
    age: user?.age || 23,
    college: user?.college || "College Student",
    height: user?.height || "",
    weight: user?.weight || "",
    profileImageUrl: user?.profileImageUrl || "",
  });

  const [profileImage, setProfileImage] = useState(user?.profileImageUrl || "");

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
        setFormData({ ...formData, profileImageUrl: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Assuming your backend route is /auth/update-profile
      const response = await axiosInstance.put("/auth/update-profile", formData);
      
      if (response.data) {
        // Update both Context and LocalStorage via the function we synced earlier
        updateUser(response.data.user || response.data);
        toast.success("SYSTEM UPDATED: BIOMETRICS RECALIBRATED");
        onClose();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "UPDATE_FAILED: CONNECTION ERROR");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-lg bg-neutral-900 border border-white/10 relative overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
        
        {/* Header Section */}
        <div className="bg-neutral-800 p-6 border-b border-white/5 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-black italic uppercase text-white tracking-tighter">Recalibrate_Bio_Data</h2>
            <p className="text-[10px] font-bold text-rose-600 uppercase tracking-widest mt-1">Modifying: Unit_23 // Kartavya</p>
          </div>
          <button onClick={onClose} className="text-white/20 hover:text-white transition-colors">
            <LuX size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="flex flex-col items-center gap-4 mb-2">
            <div className="w-24 h-24 rounded-full border-2 border-dashed border-rose-500 flex items-center justify-center overflow-hidden relative group">
              {profileImage ? (
                <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <span className="text-[9px] font-black uppercase text-rose-500/50 text-center tracking-widest px-2">
                  Upload<br/>Image
                </span>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
            </div>
            <label className="text-[9px] font-black uppercase tracking-[0.2em] text-white/40 block">
              Update Visual Identity
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Name Input */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-white/40 uppercase tracking-widest flex items-center gap-2">
                <LuUser size={12} className="text-rose-600" /> Identity_Name
              </label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 p-3 text-sm text-white focus:outline-none focus:border-rose-600 transition-all font-bold italic"
              />
            </div>

            {/* Age Input */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-white/40 uppercase tracking-widest flex items-center gap-2">
                <LuUser size={12} className="text-rose-600" /> Current_Age
              </label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 p-3 text-sm text-white focus:outline-none focus:border-rose-600 transition-all font-bold italic"
              />
            </div>

            {/* Height Input */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-white/40 uppercase tracking-widest flex items-center gap-2">
                <LuRuler size={12} className="text-rose-600" /> Height_CM
              </label>
              <input
                name="height"
                value={formData.height}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 p-3 text-sm text-white focus:outline-none focus:border-rose-600 transition-all font-bold italic"
                placeholder="e.g. 175"
              />
            </div>

            {/* Weight Input */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-white/40 uppercase tracking-widest flex items-center gap-2">
                <LuDumbbell size={12} className="text-rose-600" /> Weight_KG
              </label>
              <input
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 p-3 text-sm text-white focus:outline-none focus:border-rose-600 transition-all font-bold italic"
                placeholder="e.g. 70"
              />
            </div>
          </div>

          {/* Academic Status */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-white/40 uppercase tracking-widest flex items-center gap-2">
              <LuGraduationCap size={12} className="text-rose-600" /> Academic_Affiliation
            </label>
            <input
              name="college"
              value={formData.college}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 p-3 text-sm text-white focus:outline-none focus:border-rose-600 transition-all font-bold italic"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-rose-600 hover:bg-white hover:text-black text-white p-4 font-black uppercase tracking-[0.2em] italic transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            <LuSave size={18} />
            {loading ? "COMMITTING_CHANGES..." : "SAVE_CONFIG_DATA"}
          </button>
        </form>

        {/* Decorative corner */}
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-rose-600 translate-x-2 translate-y-2" />
      </div>
    </div>
  );
};

export default UpdateModal;