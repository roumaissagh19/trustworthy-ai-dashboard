// import React, { useState } from 'react';
// import { EyeOff, Eye, Loader2 } from 'lucide-react';
// import { Link, useNavigate } from 'react-router-dom';
// import axios from 'axios';

// const Login = () => {
//   const navigate = useNavigate();
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const API_URL = "http://localhost:5000/api/login"; 

//   const handleSignIn = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');

    
//     const isAdmin = (email === 'roma@gmail.com' || email === 'roma@email.com' || email === 'roumaissa') && password === '1234';

//     if (isAdmin) {
//       localStorage.setItem('token', 'admin-token');
//       localStorage.setItem('userName', 'Roumaissa');
//       localStorage.setItem('role', 'admin');
//       navigate('/Admin/AdminRoutes');
//       setLoading(false);
//       return;
//     }

    
//     try {
//       const response = await axios.post(API_URL, { email, password });
//       if (response.data.token) {
//         localStorage.setItem('token', response.data.token);
//         localStorage.setItem('userName', response.data.username || email.split('@')[0]);
//         localStorage.setItem('role', 'user');
//         navigate('/chat');
//       }
//     } catch (err) {
//       setError('Login failed. Check your connection.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="h-screen w-full flex items-center justify-center overflow-hidden relative bg-[#F4F7FF]">
      
       
//       <div className="absolute top-[-10%] left-[-5%] w-[60%] h-[60%] rounded-full bg-[#E8EFFF] blur-[100px] opacity-60"></div>
//       <div className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] rounded-full bg-[#F3EFFF] blur-[100px] opacity-60"></div>
      
      
//       <div className="absolute top-6 left-8 z-10">
//         <Link to="/" className="text-slate-400 text-[12px] flex items-center gap-1 hover:text-blue-500 transition-colors">
//           <span className="text-sm">‹</span> Home page
//         </Link>
//       </div>

       
//       <div className="relative bg-white p-8 rounded-[2.5rem] shadow-[0_15px_40px_rgba(0,0,0,0.03)] w-[90%] max-w-[380px] flex flex-col items-center border border-white/60">
        
         
//         <div className="flex items-center gap-2 mb-5">
//           <div className="w-5 h-5 bg-[#4f6ef7] rounded-md flex items-center justify-center shadow-sm">
//             <div className="w-2.5 h-2.5 border-2 border-white rounded-sm rotate-45"></div>
//           </div>
//           <span className="font-bold tracking-widest text-slate-700 text-[15px]">script</span>
//         </div>

//         <h1 className="text-xl font-bold text-slate-800 mb-1">Welcome Back!</h1>
//         <p className="text-slate-400 text-[11px] mb-6 text-center">We missed you! Please enter your details.</p>

//         {error && <p className="text-red-500 text-[10px] mb-4 bg-red-50/50 p-2 rounded-lg w-full text-center">{error}</p>}

//         <form onSubmit={handleSignIn} className="w-full space-y-4">
//           {/* Email Field */}
//           <div className="space-y-1.5">
//             <label className="text-[10px] font-bold text-slate-600 block ml-1 uppercase tracking-wider">Email</label>
//             <input 
//               required
//               type="email" 
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="w-full px-4 py-2.5 rounded-xl border border-slate-100 bg-[#F9FBFF] focus:bg-white focus:ring-1 focus:ring-blue-300 outline-none transition-all text-xs placeholder:text-slate-300"
//               placeholder="Enter your Email"
//             />
//           </div>

//           {/* Password Field */}
//           <div className="space-y-1.5">
//             <label className="text-[10px] font-bold text-slate-600 block ml-1 uppercase tracking-wider">Password</label>
//             <div className="relative">
//               <input 
//                 required
//                 type={showPassword ? "text" : "password"} 
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="w-full px-4 py-2.5 rounded-xl border border-slate-100 bg-[#F9FBFF] focus:bg-white focus:ring-1 focus:ring-blue-300 outline-none transition-all text-xs placeholder:text-slate-300"
//                 placeholder="Enter Password"
//               />
//               <button 
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-4 top-2.5 text-slate-300 hover:text-blue-500 transition-colors"
//               >
//                 {showPassword ? <Eye size={14} /> : <EyeOff size={14} />}
//               </button>
//             </div>
//           </div>

//           {/* Extra Links */}
//           <div className="flex items-center justify-between px-1">
//             <label className="flex items-center gap-1.5 cursor-pointer group">
//               <input type="checkbox" className="w-3.5 h-3.5 rounded border-slate-200 accent-blue-500" />
//               <span className="text-[10px] text-slate-500 group-hover:text-slate-700">Remember me</span>
//             </label>
//             <button type="button" className="text-[10px] font-bold text-blue-600 hover:text-blue-700">Forgot password?</button>
//           </div>

//           {/* Action Buttons */}
//           <button 
//             disabled={loading}
//             type="submit"
//             className="w-full bg-[#5c7cff] hover:bg-[#4a68e9] text-white font-bold py-3 rounded-xl shadow-md shadow-blue-100 transition-all text-xs flex items-center justify-center gap-2 mt-2"
//           >
//             {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Sign in'}
//           </button>

//           <button 
//             type="button"
//             className="w-full bg-white border border-slate-100 py-2.5 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-50 transition-all shadow-sm"
//           >
//             <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-3.5 h-3.5" alt="Google" />
//             <span className="text-[11px] font-medium text-slate-600">Sign in with google</span>
//           </button>
//         </form>

//         <p className="mt-6 text-[11px] text-slate-400">
//           Don't have an account? 
//           <Link to="/signup" className="font-bold text-blue-600 hover:underline ml-1">Sign up</Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;
import React, { useState } from 'react';
import { EyeOff, Eye, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_URL = "http://localhost:8000/api/login"; 

  const handleSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // --- 1. Admin Logic (For Testing/Development) ---
    const adminEmails = ['roma@gmail.com', 'roma@email.com', 'roumaissa'];
    const isAdmin = adminEmails.includes(email) && password === '1234';

    if (isAdmin) {
      localStorage.setItem('token', 'admin-token');
      localStorage.setItem('userName', 'Roumaissa');
      localStorage.setItem('role', 'admin');
      setLoading(false);
      navigate('/Admin/AdminRoutes');
      return;
    }

    // --- 2. Regular User Logic ---
    try {
      const response = await axios.post(API_URL, { email, password });
      
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        // Sauvegarder l'username kima sḥaqinah f-l-ChatPage
        localStorage.setItem('userName', response.data.username || email.split('@')[0]);
        localStorage.setItem('role', 'user');
        
        navigate('/chat');
      }
    } catch (err) {
      // Njibo l-err message mel backend ida kayn
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen w-full flex items-center justify-center overflow-hidden relative bg-[#F4F7FF]">
      {/* Background circles */}
      <div className="absolute top-[-10%] left-[-5%] w-[60%] h-[60%] rounded-full bg-[#E8EFFF] blur-[100px] opacity-60"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] rounded-full bg-[#F3EFFF] blur-[100px] opacity-60"></div>
      
      <div className="absolute top-6 left-8 z-10">
        <Link to="/" className="text-slate-400 text-[12px] flex items-center gap-1 hover:text-blue-500 transition-colors">
          <span className="text-sm">‹</span> Home page
        </Link>
      </div>

      <div className="relative bg-white p-8 rounded-[2.5rem] shadow-[0_15px_40px_rgba(0,0,0,0.03)] w-[90%] max-w-[380px] flex flex-col items-center border border-white/60">
        
        <div className="flex items-center gap-2 mb-5">
          <div className="w-5 h-5 bg-[#4f6ef7] rounded-md flex items-center justify-center shadow-sm">
            <div className="w-2.5 h-2.5 border-2 border-white rounded-sm rotate-45"></div>
          </div>
          <span className="font-bold tracking-widest text-slate-700 text-[15px]">script</span>
        </div>

        <h1 className="text-xl font-bold text-slate-800 mb-1">Welcome Back!</h1>
        <p className="text-slate-400 text-[11px] mb-6 text-center">We missed you! Please enter your details.</p>

        {error && <p className="text-red-500 text-[10px] mb-4 bg-red-50/50 p-2 rounded-lg w-full text-center border border-red-100">{error}</p>}

        <form onSubmit={handleSignIn} className="w-full space-y-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-600 block ml-1 uppercase tracking-wider">Email</label>
            <input 
              required
              type="text" // Badalt-ha l-text bach 'roumaissa' (admin) t-fout bla error ta3 type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-100 bg-[#F9FBFF] focus:bg-white focus:ring-1 focus:ring-blue-300 outline-none transition-all text-xs"
              placeholder="Enter your Email"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-600 block ml-1 uppercase tracking-wider">Password</label>
            <div className="relative">
              <input 
                required
                type={showPassword ? "text" : "password"} 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-100 bg-[#F9FBFF] focus:bg-white focus:ring-1 focus:ring-blue-300 outline-none transition-all text-xs"
                placeholder="Enter Password"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-2.5 text-slate-300 hover:text-blue-500 transition-colors"
              >
                {showPassword ? <Eye size={14} /> : <EyeOff size={14} />}
              </button>
            </div>
          </div>

          <button 
            disabled={loading}
            type="submit"
            className="w-full bg-[#5c7cff] hover:bg-[#4a68e9] text-white font-bold py-3 rounded-xl shadow-md shadow-blue-100 transition-all text-xs flex items-center justify-center gap-2 active:scale-95"
          >
            {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Sign in'}
          </button>
        </form>

        <p className="mt-6 text-[11px] text-slate-400">
          Don't have an account? 
          <Link to="/signup" className="font-bold text-blue-600 hover:underline ml-1">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;