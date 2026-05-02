import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send } from 'lucide-react';

const ChatArea = ({ messages, onSendMessage }) => {
  const [inputValue, setInputValue] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    if (inputValue.trim() === "") return;
    onSendMessage(inputValue); // نبعثوا الرسالة للـ Parent
    setInputValue("");
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F8FAFC] relative">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`${
                msg.sender === 'user' 
                ? 'bg-[#5c67f2] text-white rounded-tr-none shadow-blue-100' 
                : 'bg-white text-slate-700 rounded-tl-none border border-slate-100'
              } p-4 rounded-2xl shadow-sm max-w-[70%] text-sm transition-all`}>
                {msg.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Input Form - التصميم القديم "شابة ومنظمة" */}
      <div className="p-6 bg-transparent">
        <form onSubmit={handleSend} className="bg-white border border-slate-200 rounded-[2rem] p-4 shadow-xl flex flex-col gap-3">
          <input 
            type="text" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type your message..."
            className="w-full px-2 outline-none text-slate-600 bg-transparent text-sm"
          />
          <div className="flex items-center justify-between border-t border-slate-50 pt-3">
            <div className="flex gap-4 text-slate-400 text-xs font-medium px-2">
              <span className="cursor-pointer hover:text-blue-500 transition-colors tracking-widest uppercase text-[10px] font-bold">
                Towards Trustworthy AI
              </span>
            </div>
            <button type="submit" className="text-[#5c67f2] hover:scale-110 transition-transform p-1">
              <Send size={20} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChatArea;