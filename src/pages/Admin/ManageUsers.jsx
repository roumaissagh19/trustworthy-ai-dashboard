import React, { useState } from 'react';
import { Users, UserPlus, Mail, Shield, Lock, X, Trash2, Edit, UserCheck } from 'lucide-react';

const UserManagement = () => {
  // 1. الداتا تاع المستخدمين
  const [users, setUsers] = useState([
    { id: 1, name: "Roumaissa", email: "roma@email.com", role: "Admin" },
    { id: 2, name: "Fatma Zohra", email: "fatma@pfe.dz", role: "Researcher" },
    { id: 3, name: "Ahmed", email: "ahmed.dev@gmail.com", role: "User" }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // 2. حالة الفورم (Attributes)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "User",
    password: ""
  });

  // 3. إضافة مستخدم جديد
  const handleAddUser = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      const newUser = {
        id: Date.now(),
        ...formData
      };
      setUsers([...users, newUser]);
      setFormData({ name: "", email: "", role: "User", password: "" }); // تفريغ الفورم
      setIsModalOpen(false); // غلق المودال
    }
  };

  return (
    <div className="p-4 text-left min-h-screen">
      {/* Header & Stats */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-slate-800">User Management</h1>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all active:scale-95"
        >
          <UserPlus size={20} /> Add User
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-[2.5rem] border border-white shadow-sm flex items-center gap-4">
          <div className="bg-blue-50 p-4 rounded-2xl text-blue-600"><Users size={28}/></div>
          <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Users</p><p className="text-3xl font-bold text-slate-800">{users.length}</p></div>
        </div>
        <div className="bg-white p-6 rounded-[2.5rem] border border-white shadow-sm flex items-center gap-4">
          <div className="bg-green-50 p-4 rounded-2xl text-green-600"><UserCheck size={28}/></div>
          <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Now</p><p className="text-3xl font-bold text-slate-800">03</p></div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-white overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50/50">
            <tr className="text-slate-400 text-[10px] uppercase font-black tracking-widest">
              <th className="px-8 py-5">User Info</th>
              <th className="px-8 py-5">Role</th>
              <th className="px-8 py-5 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-slate-50/50 transition-all group">
                <td className="px-8 py-5">
                  <p className="font-bold text-slate-700">{u.name}</p>
                  <p className="text-xs text-slate-400">{u.email}</p>
                </td>
                <td className="px-8 py-5">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${u.role === 'Admin' ? 'bg-purple-50 text-purple-600' : 'bg-slate-50 text-slate-600'}`}>
                    {u.role}
                  </span>
                </td>
                <td className="px-8 py-5 text-center">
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

      {/* --- Add User Modal --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/20 backdrop-blur-sm p-4">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl w-full max-w-md border border-white relative animate-in fade-in zoom-in duration-200">
            <button onClick={() => setIsModalOpen(false)} className="absolute right-6 top-6 text-slate-300 hover:text-slate-600"><X size={24}/></button>
            
            <h2 className="text-xl font-bold text-slate-800 mb-6">Register New User</h2>
            
            <form onSubmit={handleAddUser} className="space-y-4">
              {/* Full Name */}
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">Full Name</label>
                <div className="relative">
                  <Users className="absolute left-4 top-4 text-slate-300" size={18} />
                  <input 
                    required
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-slate-50 border-none rounded-2xl pl-12 pr-5 py-4 outline-none focus:ring-2 focus:ring-blue-400 text-slate-700" 
                    placeholder="John Doe" 
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-4 text-slate-300" size={18} />
                  <input 
                    required
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-slate-50 border-none rounded-2xl pl-12 pr-5 py-4 outline-none focus:ring-2 focus:ring-blue-400 text-slate-700" 
                    placeholder="email@example.com" 
                  />
                </div>
              </div>

              {/* Role Selection */}
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">Assign Role</label>
                <div className="relative">
                  <Shield className="absolute left-4 top-4 text-slate-300" size={18} />
                  <select 
                    value={formData.role}
                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                    className="w-full bg-slate-50 border-none rounded-2xl pl-12 pr-5 py-4 outline-none focus:ring-2 focus:ring-blue-400 text-slate-700 appearance-none cursor-pointer"
                  >
                    <option value="User">User</option>
                    <option value="Researcher">Researcher</option>
                    <option value="Admin">Admin</option>
                  </select>
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">Initial Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-4 text-slate-300" size={18} />
                  <input 
                    required
                    type="password" 
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    className="w-full bg-slate-50 border-none rounded-2xl pl-12 pr-5 py-4 outline-none focus:ring-2 focus:ring-blue-400 text-slate-700" 
                    placeholder="••••••••" 
                  />
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all mt-4"
              >
                Create Account
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;