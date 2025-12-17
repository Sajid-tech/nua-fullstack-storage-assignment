import React, { useState } from 'react';
import { 
  HardDrive, 
  Search,
  User as UserIcon,
  LogOut,
  Activity
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import useAuth from '@/hooks/api/use-auth';
import api from '@/api';
import Cookies from 'js-cookie';
import { useNavigate, Link } from 'react-router-dom';

const Navbar = () => {
    const { data: authData } = useAuth();
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const user = authData?.user;

    const handleLogout = async () => {
        try {
            await api.auth.logout();
            Cookies.remove('token');
            navigate('/');
        } catch (e) {
            console.error("Logout failed", e);
            Cookies.remove('token');
            navigate('/');
        }
    };

    return (
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-30 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-6">
               <Link to="/home" className="flex-shrink-0 flex items-center gap-2">
                  <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
                    <HardDrive className="w-5 h-5 text-yellow-400" />
                  </div>
                  <span className="font-bold text-xl tracking-tight text-gray-900">FileStorage</span>
               </Link>

             
               <div className="hidden md:flex items-center gap-4">
                    <Link to="/home" className="text-sm font-medium text-gray-700 hover:text-gray-900">Dashboard</Link>
                    <Link to="/logs" className="text-sm font-medium text-gray-700 hover:text-gray-900 flex items-center gap-1">
                        <Activity className="w-4 h-4" /> Logs
                    </Link>
               </div>
            </div>

            <div className="flex items-center gap-4">
             

             
               <div className="flex items-center gap-3 border-l border-gray-200 pl-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center">
                        <UserIcon className="w-4 h-4 text-amber-700" />
                    </div>
                    <span className="text-sm font-medium hidden sm:block text-gray-700">{user?.username || 'User'}</span>
                  </div>
                  <Button variant="ghost" size="icon" onClick={handleLogout} title="Logout">
                    <LogOut className="w-4 h-4 text-gray-500 hover:text-red-500 transition-colors" />
                  </Button>
               </div>
            </div>
          </div>
        </div>
      </nav>
    );
};

export default Navbar;
