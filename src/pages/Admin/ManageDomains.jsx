import React, { useState } from 'react';
import { Database, Plus, FileText, Upload, Trash2, Edit, X, FileJson } from 'lucide-react';

const ManageDomains = () => {
  // 1. الداتا الأساسية (State) باش الجدول يتحدث أوتوماتيكياً
  const [domains, setDomains] = useState([
    { id: 1, name: "Medical AI", datasets: ["patient_data.csv", "X-ray_reports.json"] },
    { id: 2, name: "Legal Analysis", datasets: ["contracts.pdf"] }
  ]);

  // 2. حالات الـ Modals والمدخلات
  const [isDomainModalOpen, setIsDomainModalOpen] = useState(false);
  const [isDatasetModalOpen, setIsDatasetModalOpen] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState(null);
  
  const [newDomainName, setNewDomainName] = useState("");
  const [newDatasetName, setNewDatasetName] = useState("");
  const [fileType, setFileType] = useState("csv");

  // 3. إضافة دومين جديد للجدول
  const handleAddDomain = () => {
    if (newDomainName.trim() !== "") {
      const newEntry = {
        id: Date.now(), // ID فريد باستعمال الوقت
        name: newDomainName,
        datasets: []
      };
      setDomains([...domains, newEntry]);
      setNewDomainName("");
      setIsDomainModalOpen(false);
    }
  };

  // 4. إضافة Dataset لدومين محدد
  const handleAddDataset = () => {
    if (newDatasetName.trim() !== "") {
      const fileName = `${newDatasetName}.${fileType}`;
      setDomains(domains.map(dom => 
        dom.id === selectedDomain.id 
        ? { ...dom, datasets: [...dom.datasets, fileName] } 
        : dom
      ));
      setNewDatasetName("");
      setIsDatasetModalOpen(false);
    }
  };

  return (
    <div className="p-4 text-left min-h-screen bg-slate-50/30">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Manage Domains</h1>
          <p className="text-slate-400 text-sm">Organize your AI data environments</p>
        </div>
        <button 
          onClick={() => setIsDomainModalOpen(true)}
          className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all active:scale-95"
        >
          <Plus size={20} /> New Domain
        </button>
      </div>

      {/* الجدول الرئيسي */}
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-white overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50/50">
            <tr className="text-slate-400 text-[10px] uppercase font-black tracking-widest">
              <th className="px-8 py-5">Domain Name</th>
              <th className="px-8 py-5">Datasets Content</th>
              <th className="px-8 py-5 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {domains.map((dom) => (
              <tr key={dom.id} className="hover:bg-slate-50/50 transition-all group">
                <td className="px-8 py-5 font-bold text-slate-700">{dom.name}</td>
                <td className="px-8 py-5">
                  <div className="flex flex-wrap gap-2 items-center">
                    {dom.datasets.map((ds, i) => (
                      <span key={i} className="bg-blue-50 text-blue-600 text-[10px] px-2 py-1 rounded-lg flex items-center gap-1 border border-blue-100">
                        {ds.endsWith('.json') ? <FileJson size={12}/> : <FileText size={12}/>} {ds}
                      </span>
                    ))}
                    <button 
                      onClick={() => { setSelectedDomain(dom); setIsDatasetModalOpen(true); }}
                      className="text-blue-600 hover:bg-blue-50 p-1 rounded-lg transition-all"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </td>
                <td className="px-8 py-5">
                  <div className="flex justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="text-slate-300 hover:text-blue-600"><Edit size={18}/></button>
                    <button className="text-slate-300 hover:text-red-600"><Trash2 size={18}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- Modal 1: Create New Domain --- */}
      {isDomainModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/20 backdrop-blur-sm p-4">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl w-full max-w-md border border-white relative animate-in fade-in zoom-in duration-200">
            <button onClick={() => setIsDomainModalOpen(false)} className="absolute right-6 top-6 text-slate-300 hover:text-slate-600"><X size={24}/></button>
            <h2 className="text-xl font-bold text-slate-800 mb-6">Create New Domain</h2>
            <div className="space-y-4">
              <input 
                type="text" 
                value={newDomainName}
                onChange={(e) => setNewDomainName(e.target.value)}
                className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-400 text-slate-700" 
                placeholder="e.g. Cybersecurity" 
              />
              <button onClick={handleAddDomain} className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all">Create Domain</button>
            </div>
          </div>
        </div>
      )}

      {/* --- Modal 2: Add Dataset (Clean White & Blue) --- */}
      {isDatasetModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/20 backdrop-blur-sm p-4">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl w-full max-w-md border border-white relative animate-in fade-in zoom-in duration-200">
            <button onClick={() => setIsDatasetModalOpen(false)} className="absolute right-6 top-6 text-slate-300 hover:text-slate-600"><X size={24}/></button>
            <h2 className="text-xl font-bold text-slate-800 mb-2">Upload Dataset</h2>
            <p className="text-[10px] text-blue-600 mb-6 uppercase tracking-widest font-black bg-blue-50 w-fit px-3 py-1 rounded-full">To: {selectedDomain?.name}</p>
            
            <div className="space-y-5">
              <input 
                type="text" 
                value={newDatasetName}
                onChange={(e) => setNewDatasetName(e.target.value)}
                className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-400 text-slate-700" 
                placeholder="Dataset name (e.g. logs_v2)" 
              />
              
              <div className="flex gap-3">
                {['csv', 'json'].map((type) => (
                  <button 
                    key={type}
                    onClick={() => setFileType(type)}
                    className={`flex-1 py-4 rounded-2xl font-bold border-2 transition-all uppercase ${fileType === type ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-100' : 'bg-white border-slate-50 text-slate-400 hover:bg-slate-50'}`}
                  >
                    .{type}
                  </button>
                ))}
              </div>

              <div className="border-2 border-dashed border-slate-100 rounded-[2rem] p-8 flex flex-col items-center gap-3 bg-slate-50/50 hover:bg-blue-50/50 hover:border-blue-200 transition-all cursor-pointer group">
                <div className="bg-white p-3 rounded-xl shadow-sm group-hover:scale-110 transition-transform">
                  <Upload size={24} className="text-blue-500" />
                </div>
                <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider text-center">Select source file to upload</span>
              </div>

              <button onClick={handleAddDataset} className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95">Add to Domain</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageDomains;