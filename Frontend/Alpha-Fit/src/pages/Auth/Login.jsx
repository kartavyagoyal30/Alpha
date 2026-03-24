import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import { GoogleLogin } from "@react-oauth/google";
import {jwtDecode} from "jwt-decode";
import { UserContext } from "../../context/userContext";
import { validateEmail } from "../../utils/helper";
import { setToken } from "../../utils/axiosInstance";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const { updateUser } = useContext(UserContext);
  const navigate = useNavigate();

  // ================= NORMAL LOGIN =================
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      toast.error("INVALID IDENTITY. PLEASE CHECK EMAIL FORMAT.");
      return;
    }
    if (!password) {
      toast.error("ACCESS DENIED. PASSWORD REQUIRED.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:8000/api/auth/login",
        {
          email,
          password,
        }
      );

      const { token, user } = response.data;

      if (token) {
        // localStorage.setItem("token", token);
        setToken(token); // Use the setToken function to store the token
        localStorage.setItem("user", JSON.stringify(user));
        updateUser(user);

        toast.success("BIOMETRIC MATCH. ACCESS GRANTED.");
        navigate("/user/dashboard");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "AUTHENTICATION FAILED.");
    } finally {
      setLoading(false);
    }
  };

  // ================= GOOGLE LOGIN =================
  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      setLoading(true);
      const decoded = jwtDecode(credentialResponse.credential);

      const response = await axios.post(
        "http://localhost:8000/api/auth/google",
        {
          name: decoded.name,
          email: decoded.email,
          profileImageUrl: decoded.picture,
        }
      );

      const { token, user } = response.data;

      if (token) {
        setToken(token);
        localStorage.setItem("user", JSON.stringify(user));
        updateUser(user);

        toast.success("GOOGLE AUTH SUCCESSFUL.");
        if (response.data.isNewUser) {
          navigate("/user/measurement-form", { replace: true });
        } else {
          navigate("/user/dashboard", { replace: true });
        }
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "GOOGLE AUTH FAILED.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden font-sans">
      <div
        className="absolute inset-0 opacity-[0.15] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 mb-6 group no-underline"
          >
            <span className="text-2xl font-black italic tracking-tighter text-white uppercase">
              AlphaFit
            </span>
          </Link>

          <h1 className="text-4xl font-black text-white uppercase italic">
            Welcome <span className="text-rose-600">Back</span>
          </h1>
        </div>

        <div className="bg-neutral-900 border border-white/10 p-8 shadow-2xl">
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Email */}
            <input
              type="email"
              className="w-full bg-white/5 border-b border-white/20 px-3 py-3 text-white focus:outline-none focus:border-rose-500"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            {/* Password */}
            <div className="relative">
              <input
                type={showPw ? "text" : "password"}
                className="w-full bg-white/5 border-b border-white/20 px-3 py-3 text-white focus:outline-none focus:border-rose-500"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="absolute right-3 top-3 text-white/40"
                onClick={() => setShowPw((v) => !v)}
              >
                {showPw ? "Hide" : "Show"}
              </button>
            </div>

            {/* Normal Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-rose-600 text-white font-bold uppercase hover:bg-white hover:text-black transition-all disabled:opacity-50"
            >
              {loading ? "VERIFYING..." : "AUTHORIZE ACCESS"}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 text-center text-white/30 text-sm uppercase">
            OR
          </div>

          {/* Google Login Button */}
          <div className="flex justify-center">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() => toast.error("GOOGLE AUTH FAILED")}
            />
          </div>

          {/* Signup Link */}
          <div className="mt-6 text-center">
            <p className="text-white/40 text-sm">
              New Recruit?{" "}
              <Link
                className="text-rose-500 hover:text-white"
                to="/signup"
              >
                Register
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

// import React, { useState, useContext } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import toast from "react-hot-toast";
// import axios from "axios";
// import { UserContext } from "../../context/userContext";
// import { validateEmail } from "../../utils/helper";

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPw, setShowPw] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const { updateUser } = useContext(UserContext);
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     if (!validateEmail(email)) {
//       toast.error("INVALID IDENTITY. PLEASE CHECK EMAIL FORMAT.");
//       return;
//     }
//     if (!password) {
//       toast.error("ACCESS DENIED. PASSWORD REQUIRED.");
//       return;
//     }

//     try {
//       setLoading(true);
//       const response = await axios.post(
//         "http://localhost:8000/api/auth/login",
//         {
//           email,
//           password,
//         },
//       );

//       // 1. Destructure both token AND the user data from your response
//       const { token, user } = response.data;

//       if (token) {
//         // 2. Commit Token to persistent memory
//         localStorage.setItem("token", token);

//         // 3. Commit User Object to persistent memory (must be stringified)
//         // This is what the Sidebar needs to stop showing "CADET UNKNOWN"
//         localStorage.setItem("user", JSON.stringify(user));

//         // 4. Update React Context for immediate state change
//         updateUser(user);

//         toast.success("BIOMETRIC MATCH. ACCESS GRANTED.");
//         navigate("/user/dashboard");
//       }
//     } catch (error) {
//       toast.error(error?.response?.data?.message || "AUTHENTICATION FAILED.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden font-sans">
//       {/* System Background Elements */}
//       <div
//         className="absolute inset-0 opacity-[0.15] pointer-events-none"
//         style={{
//           backgroundImage: `linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)`,
//           backgroundSize: "40px 40px",
//         }}
//       />
//       <div className="absolute -top-24 -right-24 w-96 h-96 bg-rose-600/20 blur-[100px] rounded-full animate-pulse" />
//       <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-cyan-600/10 blur-[100px] rounded-full" />

//       <div className="w-full max-w-md relative z-10">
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
//           <h1 className="text-5xl font-black text-white uppercase italic tracking-tighter leading-none">
//             Welcome <span className="text-rose-600">Back</span>
//           </h1>
//           <p className="mt-3 text-[10px] font-bold text-white/40 uppercase tracking-[0.4em]">
//             Re-establishing Neural Link...
//           </p>
//         </div>

//         <div className="relative group">
//           {/* Industrial Frame */}
//           <div className="absolute -inset-0.5 bg-gradient-to-r from-rose-600 to-cyan-600 rounded-none opacity-20 group-hover:opacity-40 transition duration-500" />

//           <div className="relative bg-neutral-900 border border-white/10 p-8 sm:p-10 shadow-2xl">
//             {/* Corner Markers */}
//             <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-rose-600 -translate-x-1 -translate-y-1" />
//             <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-rose-600 translate-x-1 translate-y-1" />

//             <form onSubmit={handleLogin} className="space-y-8">
//               {/* Identity Input */}
//               <div className="relative">
//                 <label className="text-[10px] font-black uppercase tracking-[0.2em] text-rose-500 mb-2 block">
//                   Identity (Email)
//                 </label>
//                 <input
//                   type="email"
//                   className="w-full bg-white/5 border-b-2 border-white/10 px-0 py-3 text-white focus:outline-none focus:border-rose-500 transition-all uppercase font-bold placeholder:text-white/5"
//                   placeholder="CADET@PROTOCOL.COM"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   required
//                 />
//               </div>

//               {/* Security Key Input */}
//               <div className="relative">
//                 <label className="text-[10px] font-black uppercase tracking-[0.2em] text-rose-500 mb-2 block">
//                   Security Key (Password)
//                 </label>
//                 <div className="relative">
//                   <input
//                     type={showPw ? "text" : "password"}
//                     className="w-full bg-white/5 border-b-2 border-white/10 px-0 py-3 text-white focus:outline-none focus:border-rose-500 transition-all font-bold placeholder:text-white/5"
//                     placeholder="••••••••"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     required
//                   />
//                   <button
//                     type="button"
//                     className="absolute inset-y-0 right-0 pr-3 flex items-center text-white/30 hover:text-white transition-colors"
//                     onClick={() => setShowPw((v) => !v)}
//                   >
//                     {showPw ? "SECURE" : "REVEAL"}
//                   </button>
//                 </div>
//               </div>

//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full group relative overflow-hidden py-4 bg-rose-600 text-white font-black uppercase tracking-[0.2em] italic transition-all hover:bg-white hover:text-black disabled:opacity-50"
//               >
//                 <span className="relative z-10">
//                   {loading ? "VERIFYING..." : "AUTHORIZE ACCESS"}
//                 </span>
//                 <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
//               </button>

//               <div className="pt-4 text-center">
//                 <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">
//                   New Recruit?{" "}
//                   <Link
//                     className="text-rose-500 hover:text-white transition-colors border-b border-rose-500/30 ml-2"
//                     to="/signup"
//                   >
//                     Register Protocol
//                   </Link>
//                 </p>
//               </div>
//             </form>
//           </div>
//         </div>

//         <div className="mt-10 flex justify-center gap-8 opacity-20 hover:opacity-100 transition-opacity duration-700">
//           <div className="h-[1px] w-12 bg-white/50 self-center" />
//           <span className="text-[9px] font-black uppercase tracking-[0.5em] text-white">
//             Security Encrypted
//           </span>
//           <div className="h-[1px] w-12 bg-white/50 self-center" />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;

// import React, { useState, useContext } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import toast from "react-hot-toast";
// import axiosInstance from "../../utils/axiosInstance";
// import axios from "axios";
// import { API_PATHS } from "../../utils/apiPaths";
// import { UserContext } from "../../context/userContext";
// import { validateEmail } from "../../utils/helper";

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPw, setShowPw] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const { updateUser } = useContext(UserContext);
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     if (!validateEmail(email)) {
//       toast.error("Please enter a valid email address");
//       return;
//     }
//     if (!password) {
//       toast.error("Please enter your password");
//       return;
//     }

//     try {
//       setLoading(true);
//       const response = await axios.post("http://localhost:8000/api/auth/login", {
//         email,
//         password,
//       });
//       const { token } = response.data;

//       if (token) {
//         localStorage.setItem("token", token);
//         updateUser(response.data);
//         toast.success("Login successful!");
//         navigate("/user/dashboard");
//       }
//     } catch (error) {
//       toast.error(error?.response?.data?.message || "Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-100 via-white to-cyan-100 p-4 animate-gradient-xy">
//       <style>
//         {`
//           @keyframes gradient-xy {
//             0%, 100% { background-size: 400% 400%; background-position: 0% 50%; }
//             50% { background-size: 400% 400%; background-position: 100% 50%; }
//           }
//           .animate-gradient-xy { animation: gradient-xy 15s ease infinite; }
//           .form-container { animation: fadeIn 1s ease-out; }
//           @keyframes fadeIn {
//             from { opacity: 0; transform: translateY(20px); }
//             to { opacity: 1; transform: translateY(0); }
//           }
//         `}
//       </style>
//       <div className="w-full max-w-md form-container">
//         <div className="text-center mb-8">
//           <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
//             Welcome Back
//           </h1>
//           <p className="mt-3 text-base text-gray-600">
//             Login to continue your fitness journey
//           </p>
//         </div>

//         <div className="rounded-2xl bg-white/60 backdrop-blur-xl shadow-2xl ring-1 ring-black/5 p-6 sm:p-8">
//           <form onSubmit={handleLogin} className="space-y-6">

//             {/* Floating Label Email Input */}
//             <div className="relative">
//               <input
//                 id="email"
//                 type="email"
//                 className="block px-3.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-white/80 rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-rose-500 peer"
//                 placeholder=" "
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//               />
//               <label
//                 htmlFor="email"
//                 className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-rose-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 start-3"
//               >
//                 Email Address
//               </label>
//             </div>

//             {/* Floating Label Password Input */}
//             <div className="relative">
//               <input
//                 id="password"
//                 type={showPw ? "text" : "password"}
//                 className="block px-3.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-white/80 rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-rose-500 peer"
//                 placeholder=" "
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//               />
//               <label
//                 htmlFor="password"
//                 className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-rose-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 start-3"
//               >
//                 Password
//               </label>
//               <button
//                   type="button"
//                   className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700 transition-colors"
//                   onClick={() => setShowPw((v) => !v)}
//                   aria-label={showPw ? "Hide password" : "Show password"}
//                 >
//                   {showPw ? "🙈" : "👁️"}
//                 </button>
//             </div>

//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full px-6 py-3.5 text-white font-bold rounded-full bg-gradient-to-r from-red-500 to-rose-600 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               {loading ? "Logging in..." : "Login"}
//             </button>

//             <p className="text-sm text-slate-800 text-center">
//               Don't have an account?{" "}
//               <Link
//                 className="font-medium text-red-600 hover:text-red-700 hover:underline"
//                 to="/signup"
//               >
//                 Sign Up
//               </Link>
//             </p>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;
