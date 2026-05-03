// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { motion, AnimatePresence } from 'framer-motion'; // Animation library
// import Sidebar from '../components/Chat/Sidebar';
// import ChatArea from '../components/Chat/ChatArea';
// import History from '../components/Chat/History';

// const ChatPage = () => {
//   const [activeTab, setActiveTab] = useState('AI Chat');
//   const [messages, setMessages] = useState([]);
//   const [history, setHistory] = useState([]);
//   const [selectedChatId, setSelectedChatId] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const BASE_URL = "http://localhost:8000";
//   const token = localStorage.getItem('token');
  
//   // Njibou l-ism mel localStorage (Default: User)
//   const userName = localStorage.getItem('userName') || 'User';
//   const userInitial = userName.charAt(0).toUpperCase();

//   const fetchHistory = async () => {
//     try {
//       const res = await axios.get(`${BASE_URL}/query/history`, {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//       setHistory(res.data);
//     } catch (err) {
//       console.error("Error fetching history:", err);
//     }
//   };

//   useEffect(() => {
//     if (token) fetchHistory();
//   }, [token]);

//   const handleSelectChat = async (chatId) => {
//     setSelectedChatId(chatId);
//     setActiveTab('AI Chat');
//     setLoading(true);
//     try {
//       const res = await axios.get(`${BASE_URL}/query/history/${chatId}`, {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//       setMessages(res.data.messages || []);
//     } catch (err) {
//       console.error("Error loading chat:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleNewChat = () => {
//     setSelectedChatId(null);
//     setMessages([]);
//     setActiveTab('AI Chat');
//   };

//   const handleSendMessage = async (text, lang = "en") => {
//     if (!text.trim()) return;
//     const userMsg = { sender: 'user', text: text };
//     setMessages(prev => [...prev, userMsg]);

//     try {
//       const res = await axios.post(`${BASE_URL}/query/ask`, {
//         question: text,
//         language: lang,
//         chat_id: selectedChatId
//       }, {
//         headers: { Authorization: `Bearer ${token}` }
//       });

//       const aiMsg = {
//         sender: 'ai',
//         text: res.data.answer,
//         query_id: res.data.query_id,
//         trust_score: res.data.trust_score,
//         models_consensus: res.data.models_consensus 
//       };
      
//       setMessages(prev => [...prev, aiMsg]);

//       if (!selectedChatId && res.data.chat_id) {
//         setSelectedChatId(res.data.chat_id);
//         fetchHistory();
//       }
//     } catch (err) {
//       console.error("Send error:", err);
//     }
//   };

//   const handleFeedback = async (queryId, score, comment = "") => {
//     try {
//       await axios.post(`${BASE_URL}/query/feedback`, {
//         query_id: queryId,
//         rating: score,
//         comment: comment
//       }, {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//     } catch (err) {
//       console.error("Feedback error:", err);
//     }
//   };

//   return (
//     <div className="flex h-screen w-full bg-[#F4F7FF] font-sans overflow-hidden">
//       <Sidebar 
//         setActiveTab={setActiveTab} 
//         activeTab={activeTab} 
//         onNewChat={handleNewChat} 
//       />

//       <main className="flex-1 flex flex-col min-w-0 relative">
//         {/* Animated Header */}
//         <header className="h-20 flex items-center justify-between px-10 bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-20">
//           <motion.h2 
//             initial={{ opacity: 0, x: -20 }}
//             animate={{ opacity: 1, x: 0 }}
//             className="font-black text-slate-800 uppercase tracking-widest text-sm"
//           >
//             {activeTab === 'History' ? 'Conversations History' : 'TrustWorthy AI Chat'}
//           </motion.h2>
          
//           {/* Animated Avatar & Name Section */}
//           <motion.div 
//             initial={{ opacity: 0, scale: 0.8 }}
//             animate={{ opacity: 1, scale: 1 }}
//             whileHover={{ scale: 1.05 }}
//             className="flex items-center gap-4 bg-slate-50 p-1.5 pr-4 rounded-2xl border border-slate-100 shadow-sm"
//           >
//             <div className="relative">
//               <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white flex items-center justify-center font-bold shadow-lg shadow-blue-200">
//                 {userInitial}
//               </div>
//               <span className="absolute bottom-[-2px] right-[-2px] w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
//             </div>
//             <div className="flex flex-col">
//               <span className="text-[12px] font-black text-slate-800 leading-none">{userName}</span>
//               <span className="text-[10px] text-slate-400 font-medium capitalize">{localStorage.getItem('role') || 'Student'}</span>
//             </div>
//           </motion.div>
//         </header>
        
//         {/* Content Area with Transition Animation */}
//         <div className="flex-1 overflow-hidden relative">
//           <AnimatePresence mode="wait">
//             {loading && (
//               <motion.div 
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 exit={{ opacity: 0 }}
//                 className="absolute inset-0 bg-white/60 backdrop-blur-sm z-50 flex items-center justify-center"
//               >
//                 <div className="flex flex-col items-center gap-3">
//                    <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
//                    <span className="text-xs font-bold text-slate-500 tracking-widest uppercase">Syncing...</span>
//                 </div>
//               </motion.div>
//             )}
//           </AnimatePresence>

//           <motion.div
//             key={activeTab}
//             initial={{ opacity: 0, y: 10 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.3 }}
//             className="h-full"
//           >
//             {activeTab === 'History' ? (
//               <History 
//                 discussions={history} 
//                 onSelectChat={handleSelectChat} 
//               />
//             ) : (
//               <ChatArea 
//                 messages={messages} 
//                 onSendMessage={handleSendMessage} 
//                 onFeedback={handleFeedback}
//                 selectedChatId={selectedChatId}
//               />
//             )}
//           </motion.div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default ChatPage;
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Info, Loader2, Sparkles } from 'lucide-react';
import Sidebar from '../components/Chat/Sidebar';
import ChatArea from '../components/Chat/ChatArea';
import History from '../components/Chat/History';

const ChatPage = () => {
  const [activeTab, setActiveTab] = useState('AI Chat');
  const [messages, setMessages] = useState([]);
  const [history, setHistory] = useState([]);
  const [selectedChatId, setSelectedChatId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showTrustInfo, setShowTrustInfo] = useState(false);

  const BASE_URL = "http://localhost:8000";
  const token = localStorage.getItem('token');
  const userName = localStorage.getItem('userName') || 'Roumaissa';
  const userInitial = userName.charAt(0).toUpperCase();

  // --- Functions ---
  const fetchHistory = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/query/history`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setHistory(res.data);
    } catch (err) { console.error("History Error:", err); }
  };

  useEffect(() => { if (token) fetchHistory(); }, [token]);

  const handleSelectChat = async (chatId) => {
    setSelectedChatId(chatId);
    setActiveTab('AI Chat');
    setLoading(true);
    try {
      const res = await axios.get(`${BASE_URL}/query/history/${chatId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessages(res.data.messages || []);
    } catch (err) { console.error("Chat Loading Error:", err); }
    finally { setLoading(false); }
  };

  const handleSendMessage = async (text, lang = "en") => {
    if (!text.trim()) return;
    const userMsg = { sender: 'user', text: text };
    setMessages(prev => [...prev, userMsg]);

    try {
      const res = await axios.post(`${BASE_URL}/query/ask`, {
        question: text, language: lang, chat_id: selectedChatId
      }, { headers: { Authorization: `Bearer ${token}` } });

      const aiMsg = {
        sender: 'ai',
        text: res.data.answer,
        query_id: res.data.query_id,
        trust_score: res.data.trust_score,
        models_consensus: res.data.models_consensus 
      };
      setMessages(prev => [...prev, aiMsg]);
      if (!selectedChatId && res.data.chat_id) {
        setSelectedChatId(res.data.chat_id);
        fetchHistory();
      }
    } catch (err) { console.error("Send Error:", err); }
  };

  return (
    <div className="flex h-screen w-full bg-[#F8FAFF] font-sans overflow-hidden text-slate-900">
      <Sidebar 
        setActiveTab={setActiveTab} 
        activeTab={activeTab} 
        onNewChat={() => { setSelectedChatId(null); setMessages([]); setActiveTab('AI Chat'); }} 
      />

      <main className="flex-1 flex flex-col min-w-0 relative">
        {/* --- Header Pro --- */}
        <header className="h-20 flex items-center justify-between px-10 glass-header sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <motion.div 
              initial={{ rotate: -20, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              className="p-2 bg-blue-50 rounded-lg"
            >
              <ShieldCheck className="text-blue-600 w-5 h-5" />
            </motion.div>
            <h2 className="font-black text-slate-800 uppercase tracking-[0.2em] text-[13px]">
              {activeTab === 'History' ? 'Archive' : 'Trustworthy AI'}
            </h2>
          </div>

          <motion.div 
            whileHover={{ scale: 1.03 }}
            className="flex items-center gap-4 bg-white/80 p-2 pr-5 rounded-2xl border border-slate-100 shadow-sm"
          >
            <div className="relative">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#4f6ef7] to-[#7c94ff] text-white flex items-center justify-center font-bold shadow-lg trust-glow">
                {userInitial}
              </div>
              <motion.span 
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full shadow-md"
              />
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="text-[12px] font-black text-slate-700 leading-tight">{userName}</span>
              <span className="text-[9px] text-blue-500 font-bold uppercase tracking-widest">PFE Student</span>
            </div>
          </motion.div>
        </header>

        {/* --- Main Content with Transitions --- */}
        <div className="flex-1 overflow-hidden relative">
          <AnimatePresence mode="wait">
            {loading && (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="absolute inset-0 bg-white/70 backdrop-blur-md z-40 flex flex-col items-center justify-center"
              >
                <div className="relative">
                  <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
                  <Sparkles className="absolute -top-2 -right-2 text-yellow-400 w-5 h-5 animate-bounce" />
                </div>
                <p className="mt-4 text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Validating Consensus...</p>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="h-full"
          >
            {activeTab === 'History' ? (
              <History discussions={history} onSelectChat={handleSelectChat} />
            ) : (
              <ChatArea 
                messages={messages} 
                onSendMessage={handleSendMessage} 
                onFeedback={(q, s) => console.log("Feedback:", q, s)}
                selectedChatId={selectedChatId}
              />
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default ChatPage;