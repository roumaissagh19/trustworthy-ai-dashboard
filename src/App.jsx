import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AdminRoutes from './pages/Admin/AdminRoutes'; // L-ficher l-wahid
import Login from './pages/Login';
import Signup from './pages/Signup'
import ChatPage from './pages/ChatPage';

function App() {
  return (
    
      
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/chat" element={<ChatPage />} />
        
        {/* N-3aytou l-kolsh ta3 l-Admin hna */}
        <Route path="/admin/*" element={<AdminRoutes />} />
      </Routes>
    </Router>
   
  );
}

export default App;