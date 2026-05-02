import React, { useState } from 'react';
import { Search, Database, ExternalLink } from 'lucide-react';

const DatasetsExplorer = () => {
  const [searchTerm, setSearchTerm] = useState("");
  
  // Hada example ta3 data (m-ba3d tjibihom m-l-database)
  const datasets = [
    { domain: "Medical", question: "What are the symptoms of flu?", answer: "Fever, cough, tiredness...", confidence: "94%" },
    { domain: "Technical", question: "Explain Byzantine Fault Tolerance.", answer: "It is a condition of a computer system...", confidence: "91%" },
    { domain: "General", question: "What is the capital of Algeria?", answer: "Algiers", confidence: "99%" },
  ];

  return (
    <div className="flex-1 p-8 bg-[#F0F5FF] overflow-y-auto text-left">
      <div className="max-w-5xl mx-auto">
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-slate-800 mb-2 flex items-center gap-3">
            <Database className="text-blue-600" /> Datasets Explorer
          </h1>
          <p className="text-slate-500 text-sm">Search and explore verified question-answer pairs from various domains.</p>
        </header>

        {/* Search Bar */}
        <div className="relative mb-8">
          <Search className="absolute left-4 top-3.5 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search questions or domains..."
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm focus:ring-2 focus:ring-blue-400 outline-none transition-all"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Table Results */}
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-100 font-bold text-slate-700">
              <tr>
                <th className="p-5">Domain</th>
                <th className="p-5">Question</th>
                <th className="p-5">Trust Score</th>
                <th className="p-5">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {datasets.map((item, idx) => (
                <tr key={idx} className="hover:bg-blue-50/50 transition-colors">
                  <td className="p-5">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-[10px] font-black uppercase tracking-wider">
                      {item.domain}
                    </span>
                  </td>
                  <td className="p-5 text-slate-600 font-medium">{item.question}</td>
                  <td className="p-5 text-green-600 font-bold">{item.confidence}</td>
                  <td className="p-5"><ExternalLink size={16} className="text-slate-400 cursor-pointer hover:text-blue-600" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DatasetsExplorer;