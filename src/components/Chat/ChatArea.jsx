// import React, { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Send } from 'lucide-react';

// const ChatArea = ({ messages, onSendMessage }) => {
//   const [inputValue, setInputValue] = useState("");

//   const handleSend = (e) => {
//     e.preventDefault();
//     if (inputValue.trim() === "") return;
//     onSendMessage(inputValue);  
//     setInputValue("");
//   };

//   return (
//     <div className="flex-1 flex flex-col bg-[#F8FAFC] relative">
//       {/* Messages Area */}
//       <div className="flex-1 overflow-y-auto p-6 space-y-4">
//         <AnimatePresence>
//           {messages.map((msg) => (
//             <motion.div
//               key={msg.id}
//               initial={{ opacity: 0, y: 15, scale: 0.95 }}
//               animate={{ opacity: 1, y: 0, scale: 1 }}
//               className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
//             >
//               <div className={`${
//                 msg.sender === 'user' 
//                 ? 'bg-[#5c67f2] text-white rounded-tr-none shadow-blue-100' 
//                 : 'bg-white text-slate-700 rounded-tl-none border border-slate-100'
//               } p-4 rounded-2xl shadow-sm max-w-[70%] text-sm transition-all`}>
//                 {msg.text}
//               </div>
//             </motion.div>
//           ))}
//         </AnimatePresence>
//       </div>

       
//       <div className="p-6 bg-transparent">
//         <form onSubmit={handleSend} className="bg-white border border-slate-200 rounded-[2rem] p-4 shadow-xl flex flex-col gap-3">
//           <input 
//             type="text" 
//             value={inputValue}
//             onChange={(e) => setInputValue(e.target.value)}
//             placeholder="Type your message..."
//             className="w-full px-2 outline-none text-slate-600 bg-transparent text-sm"
//           />
//           <div className="flex items-center justify-between border-t border-slate-50 pt-3">
//             <div className="flex gap-4 text-slate-400 text-xs font-medium px-2">
//               <span className="cursor-pointer hover:text-blue-500 transition-colors tracking-widest uppercase text-[10px] font-bold">
//                 Towards Trustworthy AI
//               </span>
//             </div>
//             <button type="submit" className="text-[#5c67f2] hover:scale-110 transition-transform p-1">
//               <Send size={20} />
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default ChatArea;
//  import React, { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Send, Globe } from 'lucide-react';

// const ChatArea = () => {
//   // 1. Zdtlek hna message tajribi (Mock) bach tchoufi l-domain w l-rating
//   const [messages, setMessages] = useState([
//     {
//       id: 1,
//       text: "The square root of 144 is 12. Adding 5 gives 17.",
//       sender: 'ai',
//       domain: 'math', // Jaye m-Postman dialek
//     }
//   ]);
//   const [inputValue, setInputValue] = useState("");
//   const [language, setLanguage] = useState("english");

//   const handleSend = (e) => {
//     e.preventDefault();
//     if (inputValue.trim() === "") return;

//     // N-zido message ta3 l-user
//     const userMsg = { id: Date.now(), text: inputValue, sender: 'user' };
//     setMessages([...messages, userMsg]);
//     setInputValue("");

//     // Simulation ta3 backend jawbna (Mock Response)
//     setTimeout(() => {
//       const aiMsg = {
//         id: Date.now() + 1,
//         text: "This is a simulated response for your PFE testing.",
//         sender: 'ai',
//         domain: 'general', // Rah y-afficchi l-domaine hna
//       };
//       setMessages(prev => [...prev, aiMsg]);
//     }, 1000);
//   };

//   return (
//     <div className="flex flex-col bg-[#F8FAFC] h-full overflow-hidden">
      
//       {/* Messages Area - Fixed Height Scroll */}
//       <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
//         <AnimatePresence>
//           {messages.map((msg) => (
//             <motion.div
//               key={msg.id}
//               initial={{ opacity: 0, y: 10 }}
//               animate={{ opacity: 1, y: 0 }}
//               className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
//             >
//               <div className="max-w-[80%] flex flex-col gap-3">
                
//                 {/* Bubble Message Style */}
//                 <div className={`${
//                   msg.sender === 'user' 
//                   ? 'bg-[#5c67f2] text-white rounded-2xl rounded-tr-none shadow-md' 
//                   : 'bg-white text-slate-700 rounded-2xl rounded-tl-none border border-slate-100 shadow-sm'
//                 } p-4 text-sm leading-relaxed`}>
                  
//                   {/* L-domaine yban hna[cite: 1] */}
//                   {msg.sender === 'ai' && msg.domain && (
//                     <div className="flex items-center gap-1.5 mb-2">
//                       <span className="text-[9px] font-black bg-blue-50 text-blue-600 px-2 py-0.5 rounded-md border border-blue-100 uppercase">
//                         Domain: {msg.domain}
//                       </span>
//                     </div>
//                   )}

//                   {msg.text}
//                 </div>

//                 {/* Rating Scale (1 to 10) - User Interaction[cite: 1] */}
//                 {msg.sender === 'ai' && (
//                   <div className="flex flex-col gap-2 px-1">
//                     <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
//                       Rate Accuracy (1-10)
//                     </span>
//                     <div className="flex flex-wrap gap-1">
//                       {[...Array(10)].map((_, i) => (
//                         <button 
//                           key={i+1}
//                           onClick={() => alert(`You rated this: ${i+1}/10`)} // Simulation ta3 feedback[cite: 1]
//                           className="w-7 h-7 rounded-lg border border-slate-100 bg-white text-[10px] font-bold text-slate-500 hover:bg-[#5c67f2] hover:text-white transition-all active:scale-90 shadow-sm"
//                         >
//                           {i + 1}
//                         </button>
//                       ))}
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </motion.div>
//           ))}
//         </AnimatePresence>
//       </div>

//       {/* Input Form - Consistent with image_e116f9.png[cite: 1] */}
//       <div className="p-6 bg-white/50 backdrop-blur-sm">
//         <form onSubmit={handleSend} className="max-w-4xl mx-auto bg-white border border-slate-200 rounded-3xl p-4 shadow-xl flex flex-col gap-3">
//           <input 
//             type="text" 
//             value={inputValue}
//             onChange={(e) => setInputValue(e.target.value)}
//             placeholder="Type your question..."
//             className="w-full px-4 outline-none text-slate-600 bg-transparent text-sm"
//           />
          
//           <div className="flex items-center justify-between border-t border-slate-50 pt-3 px-2">
//             <div className="flex items-center gap-4">
//               <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
//                 <Globe size={12} className="text-blue-500" />
//                 <select 
//                   value={language}
//                   onChange={(e) => setLanguage(e.target.value)}
//                   className="bg-transparent text-[10px] font-black text-slate-500 uppercase outline-none cursor-pointer"
//                 >
//                   <option value="english">English</option>
//                   <option value="arabic">Arabic</option>
//                   <option value="french">French</option>
//                 </select>
//               </div>
//             </div>

//             <button type="submit" className="bg-[#5c67f2] text-white p-2.5 rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
//               <Send size={18} />
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default ChatArea;
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Globe } from 'lucide-react';

const ChatArea = ({ messages, onSendMessage, onRateMessage }) => {
  const [inputValue, setInputValue] = useState("");
  const [language, setLanguage] = useState("english");
  const scrollRef = useRef(null);

  // Auto-scroll l-l-taht koul ma yji message jdid
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (inputValue.trim() === "") return;
    // N-ba3tou l-input m3a l-language l-l-ChatPage bach t-ba3thou l-l-API
    onSendMessage(inputValue, language);
    setInputValue("");
  };

  return (
    <div className="flex flex-col bg-[#F8FAFC] h-full overflow-hidden">
      
      {/* 1. Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-8 scroll-smooth"
      >
        <AnimatePresence>
          {messages.map((msg, index) => (
            <motion.div
              key={msg.query_id || index} // Query ID jaye mel-backend dialek
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className="max-w-[80%] flex flex-col gap-3">
                
                {/* Bubble Message */}
                <div className={`${
                  msg.sender === 'user' 
                  ? 'bg-[#5c67f2] text-white rounded-2xl rounded-tr-none shadow-md' 
                  : 'bg-white text-slate-700 rounded-2xl rounded-tl-none border border-slate-100 shadow-sm'
                } p-4 text-sm leading-relaxed`}>
                  
                  {/* Affichage ta3 l-Domain (Data mel-backend) */}
                  {msg.sender === 'ai' && msg.domain && (
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[9px] font-black bg-blue-50 text-blue-600 px-2 py-0.5 rounded-md border border-blue-100 uppercase tracking-widest">
                        Domain: {msg.domain}
                      </span>
                      {msg.model_used && (
                        <span className="text-[9px] font-bold text-slate-400">via {msg.model_used}</span>
                      )}
                    </div>
                  )}

                  {/* L-jawab l-nihai */}
                  <p>{msg.text || msg.answer}</p>
                </div>

                {/* 2. Rating Scale (1-10) - User Interaction */}
                {msg.sender === 'ai' && (
                  <div className="flex flex-col gap-2 px-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Rate Response</span>
                      {msg.trust_score && (
                        <span className="text-[10px] font-bold text-green-500">Trust: {msg.trust_score * 100}%</span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {[...Array(10)].map((_, i) => (
                        <button 
                          key={i+1}
                          onClick={() => onRateMessage(msg.query_id, i + 1)} // N-ba3tou l-rating l-l-backend
                          className="w-7 h-7 rounded-lg border border-slate-100 bg-white text-[10px] font-bold text-slate-500 hover:bg-[#5c67f2] hover:text-white transition-all shadow-sm"
                        >
                          {i + 1}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* 3. Input Area (Consistent with your design) */}
      <div className="p-6 bg-white/40 backdrop-blur-md border-t border-slate-100">
        <form onSubmit={handleSend} className="max-w-4xl mx-auto bg-white border border-slate-200 rounded-3xl p-4 shadow-xl flex flex-col gap-3">
          <input 
            type="text" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask your trustworthy AI..."
            className="w-full px-4 outline-none text-slate-600 bg-transparent text-sm"
          />
          
          <div className="flex items-center justify-between border-t border-slate-50 pt-3 px-2">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
                <Globe size={12} className="text-blue-500" />
                <select 
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="bg-transparent text-[10px] font-black text-slate-500 uppercase outline-none cursor-pointer"
                >
                  <option value="english">English</option>
                  <option value="arabic">Arabic</option>
                  <option value="french">French</option>
                </select>
              </div>
              <span className="text-[10px] font-bold text-slate-300 uppercase hidden sm:block">PFE: Trustworthy AI</span>
            </div>

            <button type="submit" className="bg-[#5c67f2] text-white p-2.5 rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 active:scale-95">
              <Send size={18} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChatArea;