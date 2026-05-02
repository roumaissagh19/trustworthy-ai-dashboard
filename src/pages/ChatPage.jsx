import React, { useState, useEffect } from 'react';  
import axios from 'axios';
import { motion } from 'framer-motion';
import { Bell, ChevronDown } from 'lucide-react';
import Sidebar from '../components/Chat/Sidebar';
import ChatArea from '../components/Chat/ChatArea';
import RightPanel from '../components/Chat/RightPanel';
import History from '../components/Chat/History';

const ChatPage = () => {
  const [activeTab, setActiveTab] = useState('AI Chat');
  const [messages, setMessages] = useState([]); // رسائل المحادثة النشطة
  const [history, setHistory] = useState([]);   // قائمة المحادثات القديمة
  const [selectedChatId, setSelectedChatId] = useState(null);

  const API_URL = "http://localhost:5000/api"; 
  const token = localStorage.getItem('token');
  const userName = localStorage.getItem('userName') || "User";

  // 1. جلب قائمة المحادثات (العناوين والتاريخ فقط)
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get(`${API_URL}/chat/history`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setHistory(res.data);
      } catch (err) { console.error("Error fetching history", err); }
    };
    if (token) fetchHistory();
  }, [token]);

  // 2. دالة الضغط على محادثة قديمة لجلب محتواها كامل
  const handleSelectChat = async (chatId) => {
    setSelectedChatId(chatId);
    setActiveTab('AI Chat'); // نرجعو للمستعرض تاع الشات
    
    try {
      const res = await axios.get(`${API_URL}/chat/messages/${chatId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessages(res.data); // نعرضو الرسائل القديمة في الـ ChatArea
    } catch (err) { console.error("Error loading messages", err); }
  };

  // 3. إرسال رسالة جديدة (تتحفظ في المحادثة الحالية)
  const handleSendMessage = async (text) => {
    try {
      const res = await axios.post(`${API_URL}/chat/send`, 
        { message: text, sessionId: selectedChatId }, // نبعثو الـ ID باش يعرف وين يحفظها
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessages(prev => [...prev, res.data.newMessage]);
    } catch (err) { console.error("Send error", err); }
  };

  return (
    <div className="flex h-screen w-full bg-[#F8F9FB] font-sans">
      <Sidebar setActiveTab={setActiveTab} activeTab={activeTab} />

      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-20 flex items-center justify-between px-10 bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-10">
          <div className="flex flex-col">
            <h2 className="font-black text-slate-800 text-lg tracking-tight">{activeTab}</h2>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">System Active</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 pl-4 border-l border-slate-100 group">
              <div className="flex flex-col items-end">
                <span className="text-sm font-black text-slate-800">{userName}</span>
                <span className="text-[10px] font-bold text-blue-500/80 bg-blue-50 px-2 py-0.5 rounded-full uppercase">Pro Account</span>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-slate-900 to-blue-900 p-[2px] shadow-lg">
                <div className="w-full h-full rounded-[14px] bg-white flex items-center justify-center">
                  <span className="text-slate-900 font-black text-sm">{userName.charAt(0).toUpperCase()}</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-hidden flex">
          {activeTab === 'History' ? (
            <History discussions={history} onSelectChat={handleSelectChat} />
          ) : (
            <>
              <div className="flex-1 overflow-y-auto">
                <ChatArea messages={messages} onSendMessage={handleSendMessage} />
              </div>
              <div className="w-72 h-full border-l border-slate-100 shrink-0 bg-white hidden xl:block">
                <RightPanel />
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default ChatPage;