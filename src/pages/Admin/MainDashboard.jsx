import React from 'react';
import { Activity, Database, ShieldCheck, Zap, TrendingUp, Bell } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const MainDashboard = () => {
  // داتا وهمية للـ Chart تاع الـ Trust Score
  const trustData = [
    { name: 'Mon', score: 8.2 },
    { name: 'Tue', score: 8.5 },
    { name: 'Wed', score: 8.1 },
    { name: 'Thu', score: 8.9 },
    { name: 'Fri', score: 9.2 },
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-6 p-2 text-left h-full">
      
      {/* القسم الأيسر: المحتوى الأساسي */}
      <div className="flex-1 space-y-8">
        
        {/* ترحيب و Notification */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Welcome Back, Roumaissa!</h1>
            <p className="text-slate-400 text-sm">System is running smoothly with 99.9% reliability.</p>
          </div>
          <div className="p-3 bg-white rounded-2xl shadow-sm relative cursor-pointer">
            <Bell size={20} className="text-slate-600" />
            <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </div>
        </div>

        {/* الكارد الكبيرة (Hero Card) - كيما اللي فيها الطبيب */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-500 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-xl shadow-blue-100">
          <div className="relative z-10 max-w-md">
            <h2 className="text-xl font-bold mb-2">Towards TrustWorthy AI</h2>
            <p className="text-blue-100 text-sm mb-6">Your Multi-Model Consensus framework is currently validating 3 active LLM requests.</p>
            <button className="bg-white text-blue-600 px-6 py-2 rounded-xl font-bold text-sm hover:bg-blue-50 transition-colors">
              View Live Validation
            </button>
          </div>
          {/* خلفية ديكورية */}
          <div className="absolute right-[-20px] bottom-[-20px] opacity-20">
            <ShieldCheck size={200} />
          </div>
        </div>

        {/* الإحصائيات (Small Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-[2rem] shadow-sm flex items-center gap-4 border border-white">
            <div className="p-3 bg-blue-50 rounded-2xl text-blue-600"><Activity size={24}/></div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase">Active Models</p>
              <p className="text-xl font-bold text-slate-800">12</p>
            </div>
          </div>
          <div className="bg-white p-5 rounded-[2rem] shadow-sm flex items-center gap-4 border border-white">
            <div className="p-3 bg-green-50 rounded-2xl text-green-600"><Zap size={24}/></div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase">Avg Response</p>
              <p className="text-xl font-bold text-slate-800">1.2s</p>
            </div>
          </div>
          <div className="bg-white p-5 rounded-[2rem] shadow-sm flex items-center gap-4 border border-white">
            <div className="p-3 bg-purple-50 rounded-2xl text-purple-600"><Database size={24}/></div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase">Domains</p>
              <p className="text-xl font-bold text-slate-800">08</p>
            </div>
          </div>
        </div>

        {/* مبيان (Chart) - يعطي هيبة للمشروع */}
        <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-white">
          <h3 className="font-bold text-slate-700 mb-6 flex items-center gap-2">
            <TrendingUp size={18} className="text-blue-500" /> System Trust Score Trend
          </h3>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trustData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Tooltip />
                <Area type="monotone" dataKey="score" stroke="#3b82f6" fillOpacity={1} fill="url(#colorScore)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* القسم الأيمن: الأنشطة الأخيرة (Right Sidebar) */}
      <div className="w-full lg:w-72 space-y-6">
        <div className="bg-white/50 backdrop-blur-md rounded-[2.5rem] p-6 h-full border border-white shadow-sm">
          <h3 className="font-bold text-slate-700 mb-6">Recent Alerts</h3>
          <div className="space-y-6">
            {[
              { title: "Conflict Detected", time: "2 min ago", type: "error" },
              { title: "New Model Added", time: "1 hour ago", type: "success" },
              { title: "Database Synced", time: "3 hours ago", type: "info" }
            ].map((item, i) => (
              <div key={i} className="flex gap-3">
                <div className={`w-2 h-2 mt-1.5 rounded-full ${item.type === 'error' ? 'bg-red-500' : 'bg-blue-500'}`}></div>
                <div>
                  <p className="text-xs font-bold text-slate-800">{item.title}</p>
                  <p className="text-[10px] text-slate-400">{item.time}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-blue-50 p-4 rounded-[1.5rem] text-center border border-blue-100">
            <p className="text-[10px] font-bold text-blue-600 uppercase mb-2">PFE Progress</p>
            <div className="text-2xl font-black text-blue-700">75%</div>
            <div className="w-full bg-blue-200 h-1.5 rounded-full mt-2 overflow-hidden">
               <div className="bg-blue-600 h-full w-[75%]"></div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default MainDashboard;