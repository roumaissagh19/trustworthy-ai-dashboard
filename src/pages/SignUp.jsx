// import React, { useState } from 'react';
// import { EyeOff, Eye, Loader2 } from 'lucide-react';
// import { Link, useNavigate } from 'react-router-dom';
// import axios from 'axios';

// const SignUp = () => {
//   const navigate = useNavigate();
  
   
//   const [formData, setFormData] = useState({
//     username: '',
//     email: '',
//     password: ''
//   });
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

   
//   const API_URL = "hhhh";

   
//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

  
//   const handleSignUp = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');

//     try {
//       const response = await axios.post(API_URL, {
//         username: formData.username,
//         email: formData.email,
//         password: formData.password
//       });

       
//       if (response.status === 201 || response.status === 200) {
//         console.log("Registration successful!");
//         navigate('/');  
//       }
//     } catch (err) {
        
//       setError(err.response?.data?.message || 'Something went wrong. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="h-screen w-full flex items-center justify-center overflow-hidden relative bg-[#eff4ff]">
      
//       <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-200/40 blur-[100px]"></div>
//       <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-200/40 blur-[100px]"></div>

//       <div className="relative bg-white px-10 py-8 rounded-[3.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] w-[90%] max-w-[420px] flex flex-col items-center">
        
        
//         <div className="flex items-center gap-2 mb-4">
//            <div className="w-5 h-5 bg-[#3b82f6] rounded flex items-center justify-center">
//              <div className="w-2.5 h-2.5 border-2 border-white rounded-sm rotate-45"></div>
//            </div>
//           <span className="font-bold tracking-widest text-[#1e293b] text-[15px]">script</span>
//         </div>

//         <h1 className="text-xl font-bold text-[#1e293b] mb-0.5">Create Account</h1>
//         <p className="text-[#94a3b8] text-[12px] mb-6 text-center">Join us today! Please enter your details.</p>

        
//         {error && <p className="text-red-500 text-[10px] mb-4 bg-red-50 p-2 rounded-lg w-full text-center">{error}</p>}

//         <form onSubmit={handleSignUp} className="w-full space-y-3.5">
//           <div className="space-y-1">
//             <label className="text-[11px] font-bold text-[#475569] ml-1 uppercase">Username</label>
//             <input 
//               name="username"
//               required
//               type="text" 
//               value={formData.username}
//               onChange={handleChange}
//               placeholder="Enter your Username"
//               className="w-full px-4 py-2.5 rounded-xl border border-[#f1f5f9] bg-[#f8fafc] focus:bg-white focus:ring-2 focus:ring-blue-50 outline-none transition-all text-xs"
//             />
//           </div>

//           <div className="space-y-1">
//             <label className="text-[11px] font-bold text-[#475569] ml-1 uppercase">Email</label>
//             <input 
//               name="email"
//               required
//               type="email" 
//               value={formData.email}
//               onChange={handleChange}
//               placeholder="Enter your Email"
//               className="w-full px-4 py-2.5 rounded-xl border border-[#f1f5f9] bg-[#f8fafc] focus:bg-white focus:ring-2 focus:ring-blue-50 outline-none transition-all text-xs"
//             />
//           </div>

//           <div className="space-y-1">
//             <label className="text-[11px] font-bold text-[#475569] ml-1 uppercase">Password</label>
//             <div className="relative">
//               <input 
//                 name="password"
//                 required
//                 type={showPassword ? "text" : "password"} 
//                 value={formData.password}
//                 onChange={handleChange}
//                 placeholder="Create a Password"
//                 className="w-full px-4 py-2.5 rounded-xl border border-[#f1f5f9] bg-[#f8fafc] focus:bg-white focus:ring-2 focus:ring-blue-50 outline-none transition-all text-xs"
//               />
//               <div 
//                 className="absolute right-4 top-2.5 cursor-pointer text-[#cbd5e1]"
//                 onClick={() => setShowPassword(!showPassword)}
//               >
//                 {showPassword ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
//               </div>
//             </div>
//           </div>

//           <button 
//             disabled={loading}
//             type="submit"
//             className="w-full bg-[#5c67f2] hover:bg-[#4e58db] text-white font-bold py-3 rounded-xl shadow-md shadow-blue-50 transition-all text-xs mt-2 flex items-center justify-center gap-2"
//           >
//             {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Sign up'}
//           </button>

//           <button 
//             type="button"
//             className="w-full bg-white border border-[#f1f5f9] hover:bg-slate-50 text-[#475569] font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all text-xs shadow-sm"
//           >
//             <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-3.5 h-3.5" alt="Google" />
//             <span>Sign up with google</span>
//           </button>
//         </form>

//         <p className="mt-6 text-[12px] text-[#94a3b8]">
//           Already have an account? 
//           <Link to="/" className="font-bold text-[#5c67f2] hover:underline ml-1">Sign in</Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default SignUp;
import React, { useState } from 'react';
import { EyeOff, Eye, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const SignUp = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Update this with your actual Backend URL
  const API_URL = "http://localhost:8000/auth/signup"; 

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post(API_URL, {
        username: formData.username,
        email: formData.email,
        password: formData.password
      });

      // Check if registration is successful
      if (response.status === 201 || response.status === 200) {
        console.log("Registration successful!");

        /* 
           Logic bach t-khalli l-user y-dkhul b-asmo:
           Sauvegarder l-username f-localStorage bach n-asta3mloha f-l-ChatPage Header.
        */
        localStorage.setItem('userName', formData.username);

        // Ida l-backend y-rajja3 l-token direct f-SignUp
        if (response.data.token) {
          localStorage.setItem('token', response.data.token);
          navigate('/chat'); // Roḥ direct l-l-app
        } else {
          // Ida lazem y-dir login qbel
          navigate('/'); 
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen w-full flex items-center justify-center overflow-hidden relative bg-[#eff4ff]">
      
      {/* Background Decorations */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-200/40 blur-[100px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-200/40 blur-[100px]"></div>

      <div className="relative bg-white px-10 py-8 rounded-[3.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] w-[90%] max-w-[420px] flex flex-col items-center">
        
        {/* Logo Section */}
        <div className="flex items-center gap-2 mb-4">
           <div className="w-5 h-5 bg-[#3b82f6] rounded flex items-center justify-center">
             <div className="w-2.5 h-2.5 border-2 border-white rounded-sm rotate-45"></div>
           </div>
          <span className="font-bold tracking-widest text-[#1e293b] text-[15px]">script</span>
        </div>

        <h1 className="text-xl font-bold text-[#1e293b] mb-0.5">Create Account</h1>
        <p className="text-[#94a3b8] text-[12px] mb-6 text-center">Join us today! Please enter your details.</p>

        {/* Error Message */}
        {error && (
          <div className="text-red-500 text-[10px] mb-4 bg-red-50 p-2 rounded-lg w-full text-center border border-red-100 animate-pulse">
            {error}
          </div>
        )}

        <form onSubmit={handleSignUp} className="w-full space-y-3.5">
          {/* Username Input */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-[#475569] ml-1 uppercase">Username</label>
            <input 
              name="username"
              required
              type="text" 
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter your Username"
              className="w-full px-4 py-2.5 rounded-xl border border-[#f1f5f9] bg-[#f8fafc] focus:bg-white focus:ring-2 focus:ring-blue-50 outline-none transition-all text-xs"
            />
          </div>

          {/* Email Input */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-[#475569] ml-1 uppercase">Email</label>
            <input 
              name="email"
              required
              type="email" 
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your Email"
              className="w-full px-4 py-2.5 rounded-xl border border-[#f1f5f9] bg-[#f8fafc] focus:bg-white focus:ring-2 focus:ring-blue-50 outline-none transition-all text-xs"
            />
          </div>

          {/* Password Input */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-[#475569] ml-1 uppercase">Password</label>
            <div className="relative">
              <input 
                name="password"
                required
                type={showPassword ? "text" : "password"} 
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a Password"
                className="w-full px-4 py-2.5 rounded-xl border border-[#f1f5f9] bg-[#f8fafc] focus:bg-white focus:ring-2 focus:ring-blue-50 outline-none transition-all text-xs"
              />
              <div 
                className="absolute right-4 top-2.5 cursor-pointer text-[#cbd5e1] hover:text-[#3b82f6] transition-colors"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button 
            disabled={loading}
            type="submit"
            className="w-full bg-[#5c67f2] hover:bg-[#4e58db] text-white font-bold py-3 rounded-xl shadow-md shadow-blue-50 transition-all text-xs mt-2 flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-70"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Sign up'}
          </button>

          {/* Social Sign Up (Optional) */}
          <button 
            type="button"
            className="w-full bg-white border border-[#f1f5f9] hover:bg-slate-50 text-[#475569] font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all text-xs shadow-sm"
          >
            <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-3.5 h-3.5" alt="Google" />
            <span>Sign up with Google</span>
          </button>
        </form>

        <p className="mt-6 text-[12px] text-[#94a3b8]">
          Already have an account? 
          <Link to="/" className="font-bold text-[#5c67f2] hover:underline ml-1">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;