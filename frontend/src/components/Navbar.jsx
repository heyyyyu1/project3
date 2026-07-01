import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { User, LogOut, Home, FileText, Target, Map, MessageSquare, BarChart } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to={user ? "/dashboard" : "/"} className="flex items-center space-x-2">
            <Target className="h-8 w-8" />
            <span className="font-bold text-xl">SkillGap AI</span>
          </Link>

          {user && (
            <div className="flex items-center space-x-6">
              <Link to="/dashboard" className="flex items-center space-x-1 hover:text-blue-200 transition">
                <Home className="h-5 w-5" />
                <span>Dashboard</span>
              </Link>
              <Link to="/resume" className="flex items-center space-x-1 hover:text-blue-200 transition">
                <FileText className="h-5 w-5" />
                <span>Resume</span>
              </Link>
              <Link to="/analysis" className="flex items-center space-x-1 hover:text-blue-200 transition">
                <BarChart className="h-5 w-5" />
                <span>Analysis</span>
              </Link>
              <Link to="/roadmap" className="flex items-center space-x-1 hover:text-blue-200 transition">
                <Map className="h-5 w-5" />
                <span>Roadmap</span>
              </Link>
              <Link to="/chat" className="flex items-center space-x-1 hover:text-blue-200 transition">
                <MessageSquare className="h-5 w-5" />
                <span>Coach</span>
              </Link>
              <Link to="/profile" className="flex items-center space-x-1 hover:text-blue-200 transition">
                <User className="h-5 w-5" />
                <span>{user.name}</span>
              </Link>
              <button onClick={handleLogout} className="flex items-center space-x-1 hover:text-red-300 transition">
                <LogOut className="h-5 w-5" />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
