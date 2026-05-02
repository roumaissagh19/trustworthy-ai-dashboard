import React from 'react';
import { BarChart3, TrendingUp, Award, Zap } from 'lucide-react';

const TrustScores = () => {
  const modelStats = [
    { name: "Llama 3 (8B)", domain: "Technical", score: 9.2, trend: "+2.5%" },
    { name: "GPT-4o", domain: "Medical", score: 9.6, trend: "+0.8%" },
    { name: "Gemini Pro", domain: "General", score: 8.9, trend: "-1.2%" },
  ];

  return (
    <div className="flex-1 p-8 bg-[#F0F5FF] overflow-y-auto text-left">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-3">
          <BarChart3 className="text-blue-600" /> Trust Analytics Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Models Ranking */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <TrendingUp size={14} className="text-blue-500" /> Model Performance / Domain
            </h3>
            <div className="space-y-4">
              {modelStats.map((m, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-blue-100 transition-all">
                  <div>
                    <p className="font-bold text-slate-800 text-sm">{m.name}</p>
                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">{m.domain}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-blue-600 font-black text-lg">{m.score}</p>
                    <p className={`text-[9px] font-bold ${m.trend.startsWith('+') ? 'text-green-500' : 'text-red-400'}`}>
                      {m.trend} from last test
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* User Contributions */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <Award size={14} className="text-yellow-500" /> Top Evaluators (Users)
            </h3>
            <div className="space-y-4">
              {[
                { user: "Roumaissa_PFE", reviews: 142, level: "Expert" },
                { user: "Student_Dev", reviews: 89, level: "Senior" },
                { user: "AI_Tester_01", reviews: 45, level: "Active" },
              ].map((u, i) => (
                <div key={i} className="flex items-center gap-4 p-4 border border-slate-100 rounded-2xl">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-400 text-xs">
                    {u.user[0]}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-700">{u.user}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-slate-400">{u.reviews} evaluations</span>
                      <span className="text-[9px] bg-yellow-50 text-yellow-600 px-2 py-0.5 rounded-md font-bold uppercase">{u.level}</span>
                    </div>
                  </div>
                  <Zap size={14} className="text-yellow-400" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustScores;