import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, LayoutGrid, FileText, Users, History as HistoryIcon, 
  Settings, LogOut, ChevronLeft, ChevronRight, Search 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Sidebar = ({ setActiveTab, activeTab }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => navigate('/');

  const menuItems = [
    { icon: <MessageSquare size={20} />, label: 'AI Chat' },
    { icon: <LayoutGrid size={20} />, label: 'Projects' },
    { icon: <FileText size={20} />, label: 'Templates' },
    { icon: <FileText size={20} />, label: 'Documents' },
    { icon: <Users size={20} />, label: 'Community' },
    { icon: <HistoryIcon size={20} />, label: 'History' },
  ];

  // إعدادات الأنيميشن للحاويات
  const containerVariants = {
    expanded: { width: 280, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } },
    collapsed: { width: 88, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } }
  };

  return (
    <motion.div 
      initial={false}
      animate={isCollapsed ? "collapsed" : "expanded"}
      variants={containerVariants}
      className="h-full flex flex-col p-4 bg-white border-r border-slate-100 relative shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-20"
    >
      
      {/* Toggle Button - محسن بظلال وتأثير حركي */}
      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3.5 top-12 bg-white border border-slate-100 rounded-full p-1.5 shadow-xl hover:text-blue-600 transition-colors z-50 text-slate-400"
      >
        {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </motion.button>

      {/* Logo Section */}
      <div className={`flex items-center gap-3 mb-10 px-2 ${isCollapsed ? 'justify-center' : ''}`}>
        <motion.div 
          layout
          className="w-10 h-10 bg-gradient-to-tr from-slate-900 to-slate-700 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-slate-200"
        >
          <div className="w-5 h-5 border-2 border-white rounded-sm rotate-45" />
        </motion.div>
        <AnimatePresence>
          {!isCollapsed && (
            <motion.span 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="font-black text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-500"
            >
              Script
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Search Bar - يختفي بسلاسة */}
      <div className="px-2 mb-6">
        <motion.div 
          layout
          className={`relative flex items-center ${isCollapsed ? 'justify-center' : 'bg-slate-50 rounded-2xl border border-transparent focus-within:border-blue-100 focus-within:bg-white focus-within:shadow-sm transition-all'}`}
        >
          <Search className={`text-slate-400 ${isCollapsed ? '' : 'absolute left-4'}`} size={18} />
          {!isCollapsed && (
            <input 
              type="text" 
              placeholder="Quick search..." 
              className="w-full pl-11 pr-4 py-3 bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          )}
        </motion.div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 space-y-2 px-1">
        {menuItems.map((item) => {
          const isActive = activeTab === item.label;
          return (
            <motion.div
              key={item.label}
              onClick={() => setActiveTab(item.label)}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              className={`relative flex items-center gap-4 p-3.5 rounded-2xl cursor-pointer group transition-all
                ${isActive ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50/80'}
                ${isCollapsed ? 'justify-center' : ''}`}
            >
              {/* Active Indicator Background */}
              {isActive && (
                <motion.div 
                  layoutId="activePill"
                  className="absolute inset-0 bg-blue-50/60 rounded-2xl -z-10 border border-blue-100/50"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}

              <motion.div 
                animate={isActive ? { scale: 1.1, rotate: [0, -10, 10, 0] } : {}}
                className={`flex-shrink-0 ${isActive ? 'text-blue-600' : 'group-hover:text-blue-500'}`}
              >
                {item.icon}
              </motion.div>

              {!isCollapsed && (
                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-[14px] font-semibold whitespace-nowrap"
                >
                  {item.label}
                </motion.span>
              )}

              {/* Tooltip for Collapsed Mode */}
              {isCollapsed && (
                <div className="absolute left-16 invisible group-hover:visible opacity-0 group-hover:opacity-100 bg-slate-900 text-white text-xs py-1.5 px-3 rounded-lg whitespace-nowrap transition-all z-[100]">
                  {item.label}
                </div>
              )}
            </motion.div>
          );
        })}
      </nav>

      {/* Footer / Profile Section */}
      <div className="mt-auto pt-6 border-t border-slate-50">
        <motion.button 
          whileHover={{ x: 4 }}
          onClick={handleLogout}
          className={`w-full flex items-center gap-4 p-3.5 text-slate-400 hover:text-red-500 hover:bg-red-50/50 rounded-2xl transition-all mb-4 ${isCollapsed ? 'justify-center' : ''}`}
        >
          <LogOut size={20} />
          {!isCollapsed && <span className="text-sm font-bold">Sign Out</span>}
        </motion.button>

         
      </div>
    </motion.div>
  );
};

export default Sidebar;