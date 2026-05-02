import React from 'react';
import { MoreHorizontal } from 'lucide-react';

const RightPanel = () => {
  const projects = [
    { title: 'Learning From 100 Years o...', desc: 'For athletes, high altitude pred...' },
    { title: 'Research officiants', desc: 'Maxwell\'s equations—the foun...' },
    { title: 'What does a senior lead de...', desc: 'Physiological respiration involv...' },
  ];

  return (
    <div className="h-full p-6 flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-sm text-slate-800 uppercase tracking-wider">Projects <span className="text-slate-300 ml-1">(7)</span></h3>
        <MoreHorizontal size={18} className="text-slate-400 cursor-pointer" />
      </div>

      <div className="mb-4 p-4 border-2 border-dashed border-slate-100 rounded-2xl flex items-center justify-center text-slate-400 text-sm font-medium cursor-pointer hover:bg-slate-50">
        New Project
      </div>

      <div className="space-y-3">
        {projects.map((project, index) => (
          <div key={index} className="p-4 bg-white border border-slate-100 rounded-2xl hover:border-blue-200 cursor-pointer transition-all shadow-sm">
            <h4 className="font-bold text-xs text-slate-800 mb-1 truncate">{project.title}</h4>
            <p className="text-[10px] text-slate-400 line-clamp-1">{project.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RightPanel;