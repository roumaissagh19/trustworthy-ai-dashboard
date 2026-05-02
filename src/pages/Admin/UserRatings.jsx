import React from 'react';
import { motion } from 'framer-motion';
import { Star, MessageSquare, ThumbsUp, UserCheck, TrendingUp } from 'lucide-react';

const UserRatings = () => {
  // داتا وهمية (تقدرين تربطيها مع الـ Backend لاحقاً)
  const ratingsData = [
    { id: 1, user: "Ahmed_DZ", model: "Llama 3", score: 9.5, comment: "Consensus logic is very fast!", date: "2026-04-20" },
    { id: 2, user: "Sara_Tech", model: "GPT-4o", score: 4.2, comment: "Found some hallucinations in medical domain.", date: "2026-04-22" },
    { id: 3, user: "Dev_Roumaissa", model: "Gemini Pro", score: 8.8, comment: "Trustworthy responses and clear validation.", date: "2026-04-25" },
  ];

  const topModels = [
    { name: "Llama 3", avg: 9.2, usage: "45%" },
    { name: "Gemini Pro", avg: 8.5, usage: "30%" },
    { name: "GPT-4o", avg: 7.0, usage: "25%" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }}
      className="text-left flex flex-col gap-8 pb-10"
    >
      {/* Header */}
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">User Feedback & Ratings</h1>
          <p className="text-slate-400">Monitoring Trustworthy AI performance from user perspective</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-2">
          <UserCheck className="text-green-500" size={18} />
          <span className="text-sm font-bold text-slate-600">Active Evaluators: 124</span>
        </div>
      </header>

      {/* Quick Insights - Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {topModels.map((m, i) => (
          <div key={i} className="bg-white p-6 rounded-[2rem] shadow-sm border border-white/50 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
              <TrendingUp size={40} className="text-blue-600" />
            </div>
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">{m.name}</p>
            <div className="flex items-end gap-2">
              <p className="text-3xl font-bold text-slate-800">{m.avg}</p>
              <p className="text-sm text-blue-600 font-bold mb-1">Avg Score</p>
            </div>
            <div className="mt-4 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div className="bg-blue-600 h-full" style={{ width: m.usage }}></div>
            </div>
            <p className="text-[10px] text-slate-400 mt-2">Usage frequency: {m.usage}</p>
          </div>
        ))}
      </div>

      {/* Ratings Table */}
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-white/50 overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex justify-between items-center">
          <h3 className="font-bold text-slate-700 flex items-center gap-2">
            <MessageSquare size={18} className="text-blue-500" /> Recent Comments
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50/50">
              <tr>
                <th className="p-4 text-xs font-bold text-slate-400 uppercase">User</th>
                <th className="p-4 text-xs font-bold text-slate-400 uppercase">Target Model</th>
                <th className="p-4 text-xs font-bold text-slate-400 uppercase">Trust Score</th>
                <th className="p-4 text-xs font-bold text-slate-400 uppercase">Comment</th>
                <th className="p-4 text-xs font-bold text-slate-400 uppercase">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {ratingsData.map((row) => (
                <tr key={row.id} className="hover:bg-blue-50/30 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold">
                        {row.user[0]}
                      </div>
                      <span className="text-sm font-medium text-slate-700">{row.user}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="px-3 py-1 bg-slate-100 rounded-lg text-xs font-bold text-slate-600">
                      {row.model}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1">
                      <Star size={14} className="fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-bold text-slate-800">{row.score}</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-slate-500 max-w-xs truncate font-italic">
                    "{row.comment}"
                  </td>
                  <td className="p-4 text-xs text-slate-400 font-medium">
                    {row.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default UserRatings;