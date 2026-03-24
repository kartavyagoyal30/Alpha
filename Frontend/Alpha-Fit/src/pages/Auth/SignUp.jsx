// import React, { useState, useMemo, useContext } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { toast } from "react-hot-toast";
// import axiosInstance from "../../utils/axiosInstance";
// import { UserContext } from "../../context/userContext";

// const PASSWORD_HINT =
//   "At least 8 characters including uppercase, lowercase, number, and special character";

// function strengthScore(pw = "") {
//   let s = 0;
//   if (pw.length >= 8) s++;
//   if (/[A-Z]/.test(pw)) s++;
//   if (/[a-z]/.test(pw)) s++;
//   if (/\d/.test(pw)) s++;
//   if (/[\W_]/.test(pw)) s++;
//   return Math.min(s, 5);
// }

// export default function SignUp() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPw, setShowPw] = useState(false);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const { updateUser } = useContext(UserContext);
//   const navigate = useNavigate();

//   const pwScore = useMemo(() => strengthScore(password), [password]);
//   const pwPercent = (pwScore / 5) * 100;

//   const pwColor =
//     pwPercent < 40
//       ? "bg-red-600"
//       : pwPercent < 60
//       ? "bg-orange-500"
//       : pwPercent < 80
//       ? "bg-cyan-400"
//       : "bg-green-500";

//   const pwLabel =
//     ["CRITICAL", "WEAK", "STABLE", "STRONG", "ELITE"][
//       Math.max(0, pwScore - 1)
//     ] || "CRITICAL";

//   const handleSignUp = async (e) => {
//     e.preventDefault();
//     if (loading) return;

//     if (!name.trim()) return setError("Please enter your name");
//     if (!email.trim()) return setError("Please enter your email");

//     const emailPolicy =
//       /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

//     if (!emailPolicy.test(email))
//       return setError("Please enter a valid email address");

//     if (!password.trim())
//       return setError("Please enter a password");

//     if (password.trim() !== password)
//       return setError("Password cannot start or end with spaces");

//     const policy =
//       /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

//     if (!policy.test(password))
//       return setError(PASSWORD_HINT);

//     setError("");
//     setLoading(true);

//     try {
//       const res = await axiosInstance.post("/auth/signup", {
//         name,
//         email: email.toLowerCase(),
//         password,
//       });

//       if (res.data?.token) {
//         updateUser(res.data); // Context handles token + user storage
//         toast.success("INTEGRATION SUCCESSFUL. WELCOME.");
//         navigate("/user/measurement-form", { replace: true });
//       }
//     } catch (err) {
//       const msg =
//         err.response?.data?.message ||
//         "Signup failed. Please try again.";

//       setError(msg);
//       toast.error(msg);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-black flex items-center justify-center py-12 px-4 relative overflow-hidden font-sans selection:bg-rose-500 selection:text-white">
//       {/* Background Grid & Glows */}
//       <div
//         className="absolute inset-0 opacity-[0.15] pointer-events-none"
//         style={{
//           backgroundImage: `linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)`,
//           backgroundSize: "40px 40px",
//         }}
//       />
//       <div className="absolute -top-24 -right-24 w-96 h-96 bg-rose-600/20 blur-[100px] rounded-full animate-pulse" />
//       <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-cyan-600/10 blur-[100px] rounded-full" />

//       <div className="relative z-10 w-full max-w-xl">
//         <div className="text-center mb-10">
//           <Link
//             to="/"
//             className="inline-flex items-center gap-2 mb-6 group no-underline"
//           >
//             <div className="bg-rose-600 p-2 rounded-lg group-hover:rotate-90 transition-transform duration-500">
//               <div className="w-5 h-5 border-2 border-white rounded-sm rotate-45" />
//             </div>
//             <span className="text-2xl font-black italic tracking-tighter text-white uppercase">
//               AlphaFit
//             </span>
//           </Link>

//           <h1 className="text-4xl font-black text-white uppercase italic tracking-tighter leading-none">
//             Initialize <span className="text-rose-600">Protocol</span>
//           </h1>

//           <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.4em] mt-3 italic">
//             Forge your body. Master your data.
//           </p>
//         </div>

//         <div className="relative group">
//           <div className="absolute -inset-0.5 bg-gradient-to-r from-rose-600 to-cyan-600 rounded-none opacity-10 group-hover:opacity-20 transition duration-500" />

//           <div className="relative bg-neutral-900 border border-white/10 p-8 md:p-12 shadow-2xl">
//             <form onSubmit={handleSignUp} className="space-y-8">
//               <div className="space-y-6">
//                 <div>
//                   <label className="text-[10px] font-black uppercase tracking-[0.2em] text-rose-500 mb-2 block">
//                     Cadet Name
//                   </label>
//                   <input
//                     value={name}
//                     onChange={(e) => setName(e.target.value)}
//                     placeholder="E.G. JOHN DOE"
//                     className="w-full bg-white/5 border-b-2 border-white/10 px-0 py-3 text-white focus:outline-none focus:border-rose-500 transition-all uppercase placeholder:text-white/5 font-bold"
//                   />
//                 </div>

//                 <div>
//                   <label className="text-[10px] font-black uppercase tracking-[0.2em] text-rose-500 mb-2 block">
//                     Digital Identity (Email)
//                   </label>
//                   <input
//                     type="email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     placeholder="CADET@PROTOCOL.COM"
//                     className="w-full bg-white/5 border-b-2 border-white/10 px-0 py-3 text-white focus:outline-none focus:border-rose-500 transition-all uppercase placeholder:text-white/5 font-bold"
//                   />
//                 </div>

//                 <div>
//                   <label className="text-[10px] font-black uppercase tracking-[0.2em] text-rose-500 mb-2 block">
//                     Security Override (Password)
//                   </label>

//                   <div className="relative">
//                     <input
//                       value={password}
//                       onChange={(e) => setPassword(e.target.value)}
//                       placeholder="••••••••"
//                       type={showPw ? "text" : "password"}
//                       autoComplete="new-password"
//                       className="w-full bg-white/5 border-b-2 border-white/10 px-0 py-3 text-white focus:outline-none focus:border-rose-500 transition-all placeholder:text-white/5 font-bold"
//                     />

//                     <button
//                       type="button"
//                       className="absolute inset-y-0 right-0 pr-0 flex items-center text-white/30 hover:text-white transition-colors text-[9px] font-black tracking-widest uppercase"
//                       onClick={() => setShowPw((v) => !v)}
//                     >
//                       {showPw ? "SECURE" : "REVEAL"}
//                     </button>
//                   </div>

//                   {password.length > 0 && (
//                     <div className="mt-4 p-3 bg-black/40 border border-white/5">
//                       <div className="flex justify-between items-center mb-2">
//                         <span className="text-[9px] font-black text-white/40 uppercase">
//                           Power Level
//                         </span>
//                         <span className="text-[9px] font-black uppercase tracking-tighter text-white">
//                           {pwLabel}
//                         </span>
//                       </div>

//                       <div className="h-1 w-full bg-white/5 overflow-hidden flex gap-1">
//                         {[...Array(5)].map((_, i) => (
//                           <div
//                             key={i}
//                             className={`h-full flex-1 transition-all duration-500 ${
//                               i < pwScore ? pwColor : "bg-white/5"
//                             }`}
//                           />
//                         ))}
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {error && (
//                 <div className="bg-red-600/10 border border-red-600/50 p-3 text-red-500 text-[10px] font-black uppercase text-center tracking-widest italic animate-pulse">
//                   [ ALERT: {error} ]
//                 </div>
//               )}

//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full group relative py-4 bg-rose-600 text-white font-black uppercase tracking-[0.2em] italic overflow-hidden transition-all hover:bg-white hover:text-black disabled:opacity-50"
//               >
//                 <span className="relative z-10 uppercase">
//                   {loading ? "VERIFYING..." : "CONFIRM ENLISTMENT"}
//                 </span>
//                 <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// import React, { useState, useContext } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { toast } from "react-hot-toast";
// import axiosInstance, { setToken } from "../../utils/axiosInstance";
// import { UserContext } from "../../context/userContext";

// const PASSWORD_HINT =
//   "At least 8 characters including uppercase, lowercase, number, and special character";

// const EMAIL_REGEX =
//   /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

// const PASSWORD_REGEX =
//   /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

// function strengthScore(pw = "") {
//   let s = 0;
//   if (pw.length >= 8) s++;
//   if (/[A-Z]/.test(pw)) s++;
//   if (/[a-z]/.test(pw)) s++;
//   if (/\d/.test(pw)) s++;
//   if (/[\W_]/.test(pw)) s++;
//   return Math.min(s, 5);
// }

// function validateSignup({ name, email, password }) {
//   if (!name.trim()) return "Please enter your name";
//   if (!email.trim()) return "Please enter your email";
//   if (!EMAIL_REGEX.test(email)) return "Please enter a valid email address";
//   if (!password) return "Please enter a password";
//   if (password.trim() !== password)
//     return "Password cannot start or end with spaces";
//   if (!PASSWORD_REGEX.test(password)) return PASSWORD_HINT;
//   return null;
// }

// export default function SignUp() {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//   });

//   const [showPw, setShowPw] = useState(false);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const { updateUser } = useContext(UserContext);
//   const navigate = useNavigate();

//   const pwScore = strengthScore(form.password);
//   const pwPercent = (pwScore / 5) * 100;

//   const pwColor =
//     pwPercent < 40
//       ? "bg-red-600"
//       : pwPercent < 60
//       ? "bg-orange-500"
//       : pwPercent < 80
//       ? "bg-cyan-400"
//       : "bg-green-500";

//   const pwLabel =
//     ["CRITICAL", "WEAK", "STABLE", "STRONG", "ELITE"][
//       Math.max(0, pwScore - 1)
//     ] || "CRITICAL";

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setForm((prev) => ({
//       ...prev,
//       [name]: name === "email" ? value.toLowerCase() : value,
//     }));
//   };

//   const handleSignUp = async (e) => {
//     e.preventDefault();
//     if (loading) return;

//     const validationError = validateSignup(form);
//     if (validationError) {
//       setError(validationError);
//       return;
//     }

//     setError("");
//     setLoading(true);

//     try {
//       const res = await axiosInstance.post("/auth/signup", form);

//       if (res.data?.token) {
//         setToken(res.data.token);
//         updateUser(res.data.user);

//         toast.success("Integration successful. Welcome.");

//         navigate("/user/measurement-form", { replace: true });
//       }
//     } catch (err) {
//       const message =
//         err.response?.data?.message ||
//         "Signup failed. Please try again.";

//       setError(message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-black flex items-center justify-center py-12 px-4 relative overflow-hidden font-sans selection:bg-rose-500 selection:text-white">
//       <div className="relative z-10 w-full max-w-xl">
//         <div className="text-center mb-10">
//           <Link to="/" className="inline-flex items-center gap-2 mb-6 no-underline">
//             <span className="text-2xl font-black italic tracking-tighter text-white uppercase">
//               AlphaFit
//             </span>
//           </Link>

//           <h1 className="text-4xl font-black text-white uppercase italic tracking-tighter leading-none">
//             Initialize <span className="text-rose-600">Protocol</span>
//           </h1>
//         </div>

//         <form
//           onSubmit={handleSignUp}
//           className="bg-neutral-900 border border-white/10 p-8 space-y-8"
//         >
//           <div className="space-y-6">
//             <div>
//               <label className="text-xs text-rose-500 font-bold uppercase">
//                 Cadet Name
//               </label>
//               <input
//                 name="name"
//                 value={form.name}
//                 onChange={handleChange}
//                 required
//                 className="w-full bg-white/5 border-b-2 border-white/10 py-3 text-white focus:outline-none focus:border-rose-500"
//               />
//             </div>

//             <div>
//               <label className="text-xs text-rose-500 font-bold uppercase">
//                 Email
//               </label>
//               <input
//                 name="email"
//                 type="email"
//                 value={form.email}
//                 onChange={handleChange}
//                 required
//                 className="w-full bg-white/5 border-b-2 border-white/10 py-3 text-white focus:outline-none focus:border-rose-500"
//               />
//             </div>

//             <div>
//               <label className="text-xs text-rose-500 font-bold uppercase">
//                 Password
//               </label>

//               <div className="relative">
//                 <input
//                   name="password"
//                   type={showPw ? "text" : "password"}
//                   value={form.password}
//                   onChange={handleChange}
//                   autoComplete="new-password"
//                   required
//                   className="w-full bg-white/5 border-b-2 border-white/10 py-3 text-white focus:outline-none focus:border-rose-500"
//                 />

//                 <button
//                   type="button"
//                   onClick={() => setShowPw((v) => !v)}
//                   className="absolute right-0 top-0 h-full text-xs text-white/40 hover:text-white"
//                 >
//                   {showPw ? "SECURE" : "REVEAL"}
//                 </button>
//               </div>

//               {form.password && (
//                 <div className="mt-3">
//                   <div className="h-1 bg-white/5 flex gap-1">
//                     {[...Array(5)].map((_, i) => (
//                       <div
//                         key={i}
//                         className={`flex-1 ${
//                           i < pwScore ? pwColor : "bg-white/5"
//                         }`}
//                       />
//                     ))}
//                   </div>
//                   <p className="text-xs mt-1 text-white/50">{pwLabel}</p>
//                 </div>
//               )}
//             </div>
//           </div>

//           {error && (
//             <div className="text-red-500 text-xs text-center">
//               {error}
//             </div>
//           )}

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full py-4 bg-rose-600 text-white font-bold uppercase disabled:opacity-50"
//           >
//             {loading ? "VERIFYING..." : "CONFIRM ENLISTMENT"}
//           </button>

//           <div className="text-center text-xs text-white/40">
//             Existing Cadet?{" "}
//             <Link to="/login" className="text-rose-500">
//               Log In
//             </Link>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

import React, { useState, useMemo, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";
import axiosInstance, { setToken } from "../../utils/axiosInstance";
import { UserContext } from "../../context/userContext";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

const PASSWORD_HINT =
  "At least 8 characters including uppercase, lowercase, number, and special character";

function strengthScore(pw = "") {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/[a-z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[\W_]/.test(pw)) s++;
  return Math.min(s, 5);
}

export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profileImage, setProfileImage] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const context = useContext(UserContext);
  const updateUser = context?.updateUser || (() => {});
  const navigate = useNavigate();

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const pwScore = useMemo(() => strengthScore(password), [password]);
  const pwPercent = (pwScore / 5) * 100;

  const pwColor =
    pwPercent < 40
      ? "bg-red-600"
      : pwPercent < 60
        ? "bg-orange-500"
        : pwPercent < 80
          ? "bg-cyan-400"
          : "bg-green-500";

  const pwLabel =
    ["CRITICAL", "WEAK", "STABLE", "STRONG", "ELITE"][
      Math.max(0, pwScore - 1)
    ] || "CRITICAL";

  const handleSignUp = async (e) => {
    e.preventDefault();
    if (loading) return;
    if (!name.trim()) return setError("Please enter your name");
    if (!email.trim()) return setError("Please enter your email");

    const emailPolicy = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    if (!emailPolicy.test(email))
      return setError("Please enter a valid email address");

    if (!password.trim()) return setError("Please enter a password");
    if (password.trim() !== password)
      return setError("Password cannot start or end with spaces");

    const policy = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    if (!policy.test(password)) return setError(PASSWORD_HINT);

    setError("");
    setLoading(true);

    try {
      // const res = await axios.post("http://localhost:8000/api/auth/signup", {
      const res = await axiosInstance.post("/auth/signup", {
        name,
        email: email.toLowerCase(),
        password,
        profileImageUrl: profileImage,
      });

      if (res.data?.token) {
        localStorage.setItem("token", res.data.token);
        updateUser(res.data.user || res.data);
        toast.success("INTEGRATION SUCCESSFUL. WELCOME.");
        navigate("/user/measurement-form", { replace: true });
      }
    } catch (err) {
      const msg =
        err.response?.data?.message || "Signup failed. Please try again.";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      setLoading(true);
      const decoded = jwtDecode(credentialResponse.credential);

      const res = await axiosInstance.post("/auth/google", {
        name: decoded.name,
        email: decoded.email,
        profileImageUrl: decoded.picture,
      });

      if (res.data?.token) {
        setToken(res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user || res.data));
        updateUser(res.data.user || res.data);

        toast.success("GOOGLE AUTH SUCCESSFUL.");
        if (res.data.isNewUser) {
          navigate("/user/measurement-form", { replace: true });
        } else {
          navigate("/user/dashboard", { replace: true });
        }
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "GOOGLE AUTH FAILED.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center py-12 px-4 relative overflow-hidden font-sans selection:bg-rose-500 selection:text-white">
      {/* Background Grid & Glows */}
      <div
        className="absolute inset-0 opacity-[0.15] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-rose-600/20 blur-[100px] rounded-full animate-pulse" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-cyan-600/10 blur-[100px] rounded-full" />

      <div className="relative z-10 w-full max-w-xl">
        <div className="text-center mb-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 mb-6 group no-underline"
          >
            <div className="bg-rose-600 p-2 rounded-lg group-hover:rotate-90 transition-transform duration-500">
              <div className="w-5 h-5 border-2 border-white rounded-sm rotate-45" />
            </div>
            <span className="text-2xl font-black italic tracking-tighter text-white uppercase">
              AlphaFit
            </span>
          </Link>
          <h1 className="text-4xl font-black text-white uppercase italic tracking-tighter leading-none">
            Initialize <span className="text-rose-600">Protocol</span>
          </h1>
          <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.4em] mt-3 italic">
            Forge your body. Master your data.
          </p>
        </div>

        <div className="relative group">
          <div className="absolute -inset-0.5 bg-linear-to-r from-rose-600 to-cyan-600 rounded-none opacity-10 group-hover:opacity-20 transition duration-500" />

          <div className="relative bg-neutral-900 border border-white/10 p-8 md:p-12 shadow-2xl">
            {/* Industrial corner accents */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-rose-600 -translate-x-1 -translate-y-1" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-rose-600 translate-x-1 translate-y-1" />

            <form onSubmit={handleSignUp} className="space-y-8">
              <div className="space-y-6">
                {/* Profile Image (Optional) */}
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
                    Visual Identity (Optional)
                  </label>
                </div>

                {/* Cadet Name */}
                <div className="relative">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-rose-500 mb-2 block">
                    Cadet Name
                  </label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="E.G. JOHN DOE"
                    className="w-full bg-white/5 border-b-2 border-white/10 px-0 py-3 text-white focus:outline-none focus:border-rose-500 transition-all uppercase placeholder:text-white/5 font-bold"
                  />
                </div>

                {/* Identity */}
                <div className="relative">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-rose-500 mb-2 block">
                    Digital Identity (Email)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="CADET@PROTOCOL.COM"
                    className="w-full bg-white/5 border-b-2 border-white/10 px-0 py-3 text-white focus:outline-none focus:border-rose-500 transition-all uppercase placeholder:text-white/5 font-bold"
                  />
                </div>

                {/* Password / Security Override */}
                <div className="relative">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-rose-500 mb-2 block">
                    Security Override (Password)
                  </label>
                  <div className="relative">
                    <input
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      type={showPw ? "text" : "password"}
                      autoComplete="new-password"
                      className="w-full bg-white/5 border-b-2 border-white/10 px-0 py-3 text-white focus:outline-none focus:border-rose-500 transition-all placeholder:text-white/5 font-bold"
                    />
                    {/* Text-based toggle matched to Login page */}
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 pr-0 flex items-center text-white/30 hover:text-white transition-colors text-[9px] font-black tracking-widest uppercase"
                      onClick={() => setShowPw((v) => !v)}
                    >
                      {showPw ? "SECURE" : "REVEAL"}
                    </button>
                  </div>

                  {/* Power Gauge */}
                  {password.length > 0 && (
                    <div className="mt-4 p-3 bg-black/40 border border-white/5">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[9px] font-black text-white/40 uppercase">
                          Power Level
                        </span>
                        <span
                          className={`text-[9px] font-black uppercase tracking-tighter ${
                            pwScore === 5
                              ? "text-green-500"
                              : pwScore === 4
                                ? "text-cyan-400"
                                : pwScore === 3
                                  ? "text-orange-500"
                                  : "text-red-600"
                          }`}
                        >
                          {pwLabel}
                        </span>
                      </div>
                      <div className="h-1 w-full bg-white/5 overflow-hidden flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <div
                            key={i}
                            className={`h-full flex-1 transition-all duration-500 ${i < pwScore ? pwColor : "bg-white/5"}`}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {error && (
                <div className="bg-red-600/10 border border-red-600/50 p-3 text-red-500 text-[10px] font-black uppercase text-center tracking-widest italic animate-pulse">
                  [ ALERT: {error} ]
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full group relative py-4 bg-rose-600 text-white font-black uppercase tracking-[0.2em] italic overflow-hidden transition-all hover:bg-white hover:text-black disabled:opacity-50"
              >
                <span className="relative z-10 uppercase">
                  {loading ? "VERIFYING..." : "CONFIRM ENLISTMENT"}
                </span>
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>

              {/* Divider */}
              <div className="my-6 text-center text-white/30 text-[10px] font-bold uppercase tracking-widest">
                OR INITIALIZE VIA
              </div>

              {/* Google Login Button */}
              <div className="flex justify-center">
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={() => toast.error("GOOGLE AUTH FAILED")}
                />
              </div>

              <div className="text-center mt-6">
                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest italic">
                  Existing Cadet?{" "}
                  <Link
                    to="/login"
                    className="text-rose-500 hover:text-white transition-colors border-b border-rose-500/30 ml-2 no-underline"
                  >
                    Log In Here
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>

        <p className="mt-8 text-center text-[9px] text-white/20 font-bold uppercase tracking-[0.3em] leading-relaxed italic">
          By engaging the system, you accept the <br />
          <a href="#" className="text-white/40 hover:text-white underline">
            Neural Terms of Service
          </a>{" "}
          &{" "}
          <a href="#" className="text-white/40 hover:text-white underline">
            Privacy Encryption
          </a>
        </p>
      </div>
    </div>
  );
}

// import React, { useState, useMemo, useContext } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
// import toast from "react-hot-toast";
// import { UserContext } from "../../context/userContext";

// // Keep your constants
// const PASSWORD_HINT = "At least 8 characters including uppercase, lowercase, number, and special character";

// function strengthScore(pw = "") {
//   let s = 0;
//   if (pw.length >= 8) s++;
//   if (/[A-Z]/.test(pw)) s++;
//   if (/[a-z]/.test(pw)) s++;
//   if (/\d/.test(pw)) s++;
//   if (/[\W_]/.test(pw)) s++;
//   return Math.min(s, 5);
// }

// export default function SignUp() {
//   const [profilePic, setProfilePic] = useState(null);
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPw, setShowPw] = useState(false);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const context = useContext(UserContext);
//   const updateUser = context?.updateUser || (() => {});
//   const navigate = useNavigate();

//   const pwScore = useMemo(() => strengthScore(password), [password]);
//   const pwPercent = (pwScore / 5) * 100;

//   // High-performance color palette
//   const pwColor =
//     pwPercent < 40 ? "bg-red-600" :
//     pwPercent < 60 ? "bg-orange-500" :
//     pwPercent < 80 ? "bg-cyan-400" : "bg-green-500";

//   const pwLabel = ["CRITICAL", "WEAK", "STABLE", "STRONG", "ELITE"][Math.max(0, pwScore - 1)] || "CRITICAL";

//   const handleSignUp = async (e) => {
//     e.preventDefault();
//     if (loading) return;
//     if (!name.trim()) return setError("Please enter your name");
//     if (!email.trim()) return setError("Please enter your email");

//     const emailPolicy = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
//     if (!emailPolicy.test(email)) return setError("Please enter a valid email address");

//     if (!password.trim()) return setError("Please enter a password");
//     if (password.trim() !== password) return setError("Password cannot start or end with spaces");

//     const policy = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
//     if (!policy.test(password)) return setError(PASSWORD_HINT);

//     setError("");
//     setLoading(true);

//     try {
//       const res = await axios.post("http://localhost:8000/api/auth/signup", {
//         name,
//         email: email.toLowerCase(),
//         password,
//       });

//       if (res.data?.token) {
//         localStorage.setItem("token", res.data.token);
//         updateUser(res.data.user || {
//           _id: res.data._id,
//           name: res.data.name,
//           email: res.data.email,
//           profileImageUrl: res.data.profileImageUrl || null,
//           token: res.data.token,
//         });
//         toast.success("INTEGRATION SUCCESSFUL. WELCOME TO ALPHAFIT.");
//         navigate("/user/measurement-form", { replace: true });
//       }
//     } catch (err) {
//       const msg = err.response?.data?.message || "Signup failed. Please try again.";
//       setError(msg);
//       toast.error(msg);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-black flex items-center justify-center py-12 px-4 relative overflow-hidden font-sans">
//       {/* Background UI elements */}
//       <div className="absolute inset-0 opacity-20 pointer-events-none"
//            style={{ backgroundImage: `radial-gradient(#ffffff 0.5px, transparent 0.5px)`, backgroundSize: '30px 30px' }} />
//       <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-600/10 blur-[120px] rounded-full" />
//       <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-600/10 blur-[120px] rounded-full" />

//       <div className="relative z-10 w-full max-w-xl">
//         <div className="text-center mb-10">
//           <Link to="/" className="inline-flex items-center gap-2 mb-6 group">
//             <div className="bg-rose-600 p-2 rounded-lg">
//                <div className="w-5 h-5 border-2 border-white rounded-sm rotate-45" />
//             </div>
//             <span className="text-2xl font-black italic tracking-tighter text-white uppercase">AlphaFit</span>
//           </Link>
//           <h1 className="text-4xl font-black text-white uppercase italic tracking-tighter">Initialize Protocol</h1>
//           <p className="text-white/40 text-xs font-bold uppercase tracking-widest mt-2">Forge your body. Master your data.</p>
//         </div>

//         <div className="bg-neutral-900/50 backdrop-blur-2xl border border-white/10 p-8 md:p-12 shadow-2xl relative">
//           {/* Industrial corner accents */}
//           <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-rose-600" />
//           <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-rose-600" />

//           <form onSubmit={handleSignUp} className="space-y-8">
//             <div className="space-y-6">
//               {/* Name Input */}
//               <div className="group relative">
//                 <label className="text-[10px] font-black uppercase tracking-[0.2em] text-rose-500 mb-2 block">Cadet Name</label>
//                 <input
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   placeholder="E.G. JOHN DOE"
//                   className="w-full bg-white/5 border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-rose-500 transition-colors uppercase placeholder:text-white/10 font-bold"
//                 />
//               </div>

//               {/* Email Input */}
//               <div className="group relative">
//                 <label className="text-[10px] font-black uppercase tracking-[0.2em] text-rose-500 mb-2 block">Digital Identity (Email)</label>
//                 <input
//                   type="email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   placeholder="CADET@PROTOCOL.COM"
//                   className="w-full bg-white/5 border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-rose-500 transition-colors uppercase placeholder:text-white/10 font-bold"
//                 />
//               </div>

//               {/* Password Input */}
//               <div className="group relative">
//                 <label className="text-[10px] font-black uppercase tracking-[0.2em] text-rose-500 mb-2 block">Security Override (Password)</label>
//                 <div className="relative">
//                   <input
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     placeholder="••••••••"
//                     type={showPw ? "text" : "password"}
//                     autoComplete="new-password"
//                     className="w-full bg-white/5 border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-rose-500 transition-colors placeholder:text-white/10 font-bold"
//                   />
//                   <button
//                     type="button"
//                     className="absolute right-0 top-3 text-white/30 hover:text-white"
//                     onClick={() => setShowPw((v) => !v)}
//                   >
//                     {showPw ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
//                   </button>
//                 </div>

//                 {/* Password Strength Gauge */}
//                 {password.length > 0 && (
//                   <div className="mt-4 p-3 bg-black/40 border border-white/5">
//                     <div className="flex justify-between items-center mb-2">
//                       <span className="text-[9px] font-black text-white/40 uppercase">Strength Level</span>
//                       <span className={`text-[9px] font-black uppercase tracking-tighter ${pwColor.replace('bg-', 'text-')}`}>
//                         {pwLabel}
//                       </span>
//                     </div>
//                     <div className="h-1 w-full bg-white/5 overflow-hidden flex gap-1">
//                        {[...Array(5)].map((_, i) => (
//                          <div
//                            key={i}
//                            className={`h-full flex-1 transition-all duration-500 ${i < pwScore ? pwColor : 'bg-white/5'}`}
//                          />
//                        ))}
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </div>

//             {error && (
//               <div className="bg-red-600/10 border border-red-600/50 p-3 text-red-500 text-[10px] font-black uppercase text-center tracking-widest">
//                 {error}
//               </div>
//             )}

//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full group relative py-4 bg-rose-600 text-white font-black uppercase tracking-[0.2em] italic overflow-hidden transition-all hover:bg-white hover:text-black disabled:opacity-50 disabled:grayscale"
//             >
//               <span className="relative z-10">{loading ? "INITIALIZING..." : "CONFIRM ENLISTMENT"}</span>
//               <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
//             </button>

//             <div className="text-center">
//               <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">
//                 Existing Cadet?{" "}
//                 <Link to="/login" className="text-rose-500 hover:text-white transition-colors border-b border-rose-500/30">
//                   Log In Here
//                 </Link>
//               </p>
//             </div>
//           </form>
//         </div>

//         <p className="mt-8 text-center text-[9px] text-white/20 font-bold uppercase tracking-[0.3em] leading-relaxed">
//           By engaging the system, you accept the <br />
//           <a href="#" className="text-white/40 hover:text-white underline">Neural Terms of Service</a> & <a href="#" className="text-white/40 hover:text-white underline">Privacy Encryption</a>
//         </p>
//       </div>
//     </div>
//   );
// }

// import React, { useState, useMemo, useContext } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
// import ProfilePhotoSelector from "../../components/inputs/ProfilePhotoSelector";
// import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
// import toast from "react-hot-toast";
// import { UserContext } from "../../context/userContext";
// import uploadImage from "../../utils/UploadImage";

// // ---- Constants ----
// const PASSWORD_HINT =
//   "At least 8 characters including uppercase, lowercase, number, and special character";

// function strengthScore(pw = "") {
//   let s = 0;
//   if (pw.length >= 8) s++;
//   if (/[A-Z]/.test(pw)) s++;
//   if (/[a-z]/.test(pw)) s++;
//   if (/\d/.test(pw)) s++;
//   if (/[\W_]/.test(pw)) s++;
//   return Math.min(s, 5);
// }

// // Local style injector for animated background blobs
// function BackgroundStyles() {
//   return (
//     <style>{`
//       @keyframes blob {
//         0% { transform: translate(0px, 0px) scale(1); }
//         33% { transform: translate(30px, -50px) scale(1.1); }
//         66% { transform: translate(-20px, 20px) scale(0.9); }
//         100% { transform: translate(0px, 0px) scale(1); }
//       }
//       .animate-blob { animation: blob 8s infinite; }
//       .animation-delay-2000 { animation-delay: 2s; }
//       .animation-delay-4000 { animation-delay: 4s; }
//     `}</style>
//   );
// }

// export default function SignUp() {
//   const [profilePic, setProfilePic] = useState(null);
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPw, setShowPw] = useState(false);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const context = useContext(UserContext);
//   const updateUser = context?.updateUser || (() => {}); // fallback
//   const navigate = useNavigate();

//   const pwScore = useMemo(() => strengthScore(password), [password]);
//   const pwPercent = (pwScore / 5) * 100;
//   const pwColor =
//     pwPercent < 40
//       ? "bg-red-500"
//       : pwPercent < 60
//       ? "bg-orange-400"
//       : pwPercent < 80
//       ? "bg-yellow-400"
//       : "bg-green-500";
//   const pwLabel =
//     ["Very Weak", "Weak", "Fair", "Good", "Strong"][Math.max(0, pwScore - 1)] ||
//     "Very Weak";

//   const handleSignUp = async (e) => {
//     e.preventDefault();
//     if (loading) return;

//     if (!name.trim()) return setError("Please enter your name");
//     if (!email.trim()) return setError("Please enter your email");

//     // ✅ Email format validation
//     const emailPolicy = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
//     if (!emailPolicy.test(email)) {
//       return setError("Please enter a valid email address");
//     }

//     if (!password.trim()) return setError("Please enter a password");
//     if (password.trim() !== password) return setError("Password cannot start or end with spaces");

//     const policy = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
//     if (!policy.test(password)) return setError(PASSWORD_HINT);

//     setError("");
//     setLoading(true);

//     try {
//       //upload image logic
//       // let profileImageUrl = "";
//       // if (profilePic) {
//       //   const uploadRes = await uploadImage(profilePic);
//       //   profileImageUrl = uploadRes?.imageUrl || "";
//       // }

//       // ✅ Connect to your backend
//       const res = await axios.post("http://localhost:8000/api/auth/signup", {
//         name,
//         email: email.toLowerCase(),
//         password,
//         // profileImageUrl,
//       });

//       if (res.data?.token) {
//         localStorage.setItem("token", res.data.token);

//         updateUser(
//           res.data.user || {
//             _id: res.data._id,
//             name: res.data.name,
//             email: res.data.email,
//             profileImageUrl: res.data.profileImageUrl || null,
//             token: res.data.token,
//           }
//         );

//         toast.success("Welcome to Alpha Fit! Account created successfully.");
//         navigate("/user/measurement-form", { replace: true });
//       }
//     } catch (err) {
//       const msg =
//         err.response?.data?.message || "Signup failed. Please try again.";
//       setError(msg);
//       toast.error(msg);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <BackgroundStyles />
//       <div className="relative min-h-screen bg-gradient-to-br from-red-50 via-gray-50 to-cyan-100 flex items-center justify-center py-12 px-4 overflow-hidden">
//         {/* Subtle animated blobs for depth */}
//         <div className="absolute top-0 -left-12 w-80 h-80 bg-red-200 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-blob"></div>
//         <div className="absolute top-0 -right-12 w-80 h-80 bg-cyan-200 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-blob animation-delay-2000"></div>
//         <div className="absolute -bottom-16 left-20 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-blob animation-delay-4000"></div>

//         <div className="relative z-10 w-full max-w-2xl mx-auto">
//           <div className="text-center mb-8">
//             <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
//               Create your <span className="text-red-500">Alpha Fit</span>{" "}
//               Account
//             </h1>
//             <p className="mt-2 text-gray-600">
//               Your fitness journey starts here 💪
//             </p>
//           </div>

//           {/* Card */}
//            <div className="w-full mx-auto p-8 rounded-2xl shadow-xl bg-white/70 backdrop-blur-xl">
//              <form onSubmit={handleSignUp} className="space-y-6">
//                {/* Avatar Selector */}
//                {/* <div className="flex flex-col items-center space-y-2">
//                  <ProfilePhotoSelector
//                   image={profilePic}
//                   setImage={setProfilePic}
//                 />
//                 <p className="text-xs text-gray-500">
//                   Add a profile photo (optional). Max 5MB.
//                 </p>
//               </div> */}

//               {/* Inputs */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-medium text-gray-700">
//                 {/* Full name */}
//                 <div className="relative rounded-lg border border-gray-300 px-4 py-3 bg-white/80 focus-within:ring-2 focus-within:ring-red-500 focus-within:border-transparent transition-shadow">
//                   <span className="absolute -top-2 left-3 bg-white px-1 text-xs font-semibold text-gray-700">
//                     Full name
//                   </span>
//                   <input
//                     value={name}
//                     onChange={(e) => setName(e.target.value)}
//                     placeholder="John Doe"
//                     className="w-full border-none bg-transparent focus:outline-none focus:ring-0"
//                   />
//                 </div>

//                 {/* Email address */}
//                 <div className="relative rounded-lg border border-gray-300 px-4 py-3 bg-white/80 focus-within:ring-2 focus-within:ring-red-500 focus-within:border-transparent transition-shadow">
//                   <span className="absolute -top-2 left-3 bg-white px-1 text-xs font-semibold text-gray-700">
//                     Email address
//                   </span>
//                   <input
//                     type="email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     placeholder="john@example.com"
//                     className="w-full border-none bg-transparent focus:outline-none focus:ring-0"
//                   />                </div>
//               </div>

//               {/* Password Input */}
//               <div className="relative rounded-lg border border-gray-300 px-4 py-3 bg-white/80 focus-within:ring-2 focus-within:ring-red-500 focus-within:border-transparent transition-shadow">
//                 <span className="absolute -top-2 left-3 bg-white px-1 text-xs font-semibold text-gray-700">
//                   Password
//                 </span>

//                 <div className="relative">
//                   <input
//                     className="w-full rounded-lg border border-transparent px-0 py-2 pr-10 focus:outline-none focus:ring-0 focus:border-transparent"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     placeholder="Enter your password"
//                     type={showPw ? "text" : "password"}
//                     autoComplete="new-password"
//                     required
//                   />
//                   <button
//                     type="button"
//                     className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700"
//                     onClick={() => setShowPw((v) => !v)}
//                     aria-label={showPw ? "Hide password" : "Show password"}
//                   >
//                     {showPw ? (
//                       <EyeSlashIcon className="h-5 w-5" />
//                     ) : (
//                       <EyeIcon className="h-5 w-5" />
//                     )}
//                   </button>
//                 </div>

//                 {/* Password Strength */}
//                 {password.length > 0 && (
//                   <div className="mt-3">
//                     <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
//                       <div
//                         className={`h-full rounded-full transition-all duration-300 ${pwColor}`}
//                         style={{ width: `${pwPercent}%` }}
//                       />
//                     </div>
//                     <div className="flex justify-between items-center mt-1">
//                       <p className="text-xs text-gray-500">{PASSWORD_HINT}</p>
//                       <p className="text-xs font-semibold text-gray-600">
//                         {pwLabel}
//                       </p>
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {error && (
//                 <p className="text-sm text-red-600 text-center">{error}</p>
//               )}

//               <div className="flex justify-center">
//                 <button
//                   type="submit"
//                   disabled={loading}
//                   className="w-full md:w-auto px-6 py-3 text-white font-bold rounded-full bg-red-500 hover:bg-red-600 focus:ring-2 focus:ring-offset-2 focus:ring-red-500 shadow-lg transition-all duration-300 transform hover:scale-105 disabled:bg-red-300 disabled:cursor-not-allowed disabled:scale-100"
//                 >
//                   {loading ? "Creating Account..." : "Create Account"}
//                 </button>
//               </div>

//               <p className="text-sm text-gray-700 text-center">
//                 Already have an account?{" "}
//                 <Link
//                   to="/login"
//                   className="font-medium text-red-500 hover:text-red-600 underline"
//                 >
//                   Log in
//                 </Link>
//               </p>
//             </form>

//             <div className="mt-6 text-center text-xs text-gray-500">
//               By creating an account, you agree to the <br />
//               <a href="#" className="underline hover:text-gray-700">
//                 Terms of Service
//               </a>{" "}
//               and{" "}
//               <a href="#" className="underline hover:text-gray-700">
//                 Privacy Policy
//               </a>
//               .
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }
