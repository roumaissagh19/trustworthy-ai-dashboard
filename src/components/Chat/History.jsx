import React from 'react';
import { motion } from 'framer-motion';
import { Search, MessageSquare, Clock, ChevronRight, Plus } from 'lucide-react';

const History = ({ discussions = [], onSelectChat }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="p-10 max-w-6xl mx-auto w-full"
    >
      {/* 1. Header Section - مطابق للصورة */}
      <div className="flex items-start justify-between mb-8">
        <div className="space-y-1">
          <h1 className="text-3xl font-black text-[#1e293b] tracking-tight">Chat History</h1>
          <p className="text-slate-400 font-medium">Review and manage your previous AI discussions.</p>
        </div>
        <button className="flex items-center gap-2 bg-[#1d4ed8] text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95">
          <Plus size={20} strokeWidth={3} /> New Conversation
        </button>
      </div>

      {/* 2. Search Bar Section - مطابق للصورة */}
      <div className="relative mb-10">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
        <input 
          type="text" 
          placeholder="Search in history..." 
          className="w-full bg-white border border-slate-100 rounded-2xl py-4 pl-14 pr-6 outline-none text-[15px] text-slate-600 placeholder:text-slate-300 shadow-sm focus:border-blue-200 transition-all"
        />
      </div>

      {/* 3. Conversations List - نفس الـ Cards اللي في الصورة */}
      <div className="space-y-4">
        {discussions.map((chat) => (
          <motion.div 
            key={chat.id}
            onClick={() => onSelectChat(chat.id)}
            whileHover={{ y: -2, shadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)" }}
            className="group flex items-center justify-between p-6 bg-white border border-slate-50 rounded-[2rem] hover:border-blue-100 cursor-pointer transition-all shadow-[0_2px_15px_-3px_rgba(0,0,0,0.02)]"
          >
            <div className="flex items-center gap-5">
              {/* Icon Container */}
              <div className="w-14 h-14 bg-slate-50 rounded-[1.2rem] flex items-center justify-center text-slate-400 group-hover:text-blue-600 group-hover:bg-blue-50 transition-all">
                <MessageSquare size={24} />
              </div>
              
              {/* Content */}
              <div className="space-y-1">
                <h3 className="font-extrabold text-[#334155] text-[17px] group-hover:text-blue-700 transition-colors">
                  {chat.title}
                </h3>
                <div className="flex items-center gap-2 text-[12px] text-slate-400 font-bold uppercase tracking-widest">
                  <Clock size={14} className="text-slate-300" />
                  <span>{chat.date || chat.createdAt}</span>
                </div>
              </div>
            </div>

            {/* Right Arrow */}
            <div className="pr-2">
              <ChevronRight size={22} className="text-slate-200 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
            </div>
          </motion.div>
        ))}

        {/* Empty State - إذا ماكاش محادثات */}
        {discussions.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 opacity-40">
            <MessageSquare size={48} className="text-slate-200 mb-4" />
            <p className="font-bold text-slate-400 uppercase tracking-widest text-sm">No history yet</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default History;