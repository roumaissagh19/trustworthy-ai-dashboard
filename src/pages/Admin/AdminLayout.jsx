import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';

// زدت Users هنا في الـ import
import { LayoutGrid, Database, Star, LogOut, Users } from 'lucide-react';

const AdminLayout = () => {
  const location = useLocation();
  const navItems = [
    { icon: <LayoutGrid size={20} />, label: 'Dashboard', path: '/admin/stats' },
    { icon: <Database size={20} />, label: 'Domains', path: '/admin/domains' },
    { icon: <Users size={20} />, label: 'Users', path: '/admin/users' }, // هادا هو السطر الجديد
    { icon: <Star size={20} />, label: 'Ratings', path: '/admin/ratings' },
  ];

  return (
    <div className="flex h-screen w-full bg-[#f0f7ff] p-6 gap-6 overflow-hidden text-left">
      {/* Admin Sidebar */}
      <div className="w-24 h-full bg-white/80 backdrop-blur-xl rounded-[2.5rem] flex flex-col items-center py-8 shadow-xl border border-white/20">
        <div className="w-12 h-12 bg-blue-600 rounded-2xl mb-12 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-200">A</div>
        <div className="flex flex-col gap-10 flex-1">
          {navItems.map((item, idx) => (
            <Link 
              key={idx} 
              to={item.path} 
              className={`p-3 rounded-2xl transition-all ${location.pathname === item.path ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:bg-blue-50 hover:text-blue-600'}`}
              title={item.label}
            >
              {item.icon}
            </Link>
          ))}
        </div>
        <Link to="/" className="text-red-400 p-3 hover:bg-red-50 rounded-2xl transition-all"><LogOut size={22} /></Link>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto pr-2">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;