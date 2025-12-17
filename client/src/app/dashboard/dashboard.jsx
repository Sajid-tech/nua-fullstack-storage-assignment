import React, { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '@/api';
import useAuth from '@/hooks/api/use-auth';
import { useNavigate } from 'react-router-dom';
import { 
  Loader2, 
  FileText, 
  HardDrive, 
  Share2, 
  LogOut, 
  Search,
  User as UserIcon,
  Plus
} from 'lucide-react';

import { Toaster, toast } from 'sonner';



import FileList from '@/components/dashboard/file-list'; 
import FileUpload from '@/components/dashboard/file-upload';

const Dashboard = () => {
  const { data: authData, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [view, setView] = useState('grid'); 
  const [searchTerm, setSearchTerm] = useState('');

 
  const { data: filesResponse, isLoading: filesLoading, refetch: refetchFiles } = useQuery({
    queryKey: ['files'],
    queryFn: async () => {
      const res = await api.files.list();
      return res.data;
    }
  });

  const files = filesResponse?.data || [];

 
  const stats = useMemo(() => {
    const totalFiles = files.length;
    const totalSize = files.reduce((acc, file) => acc + (file.size || 0), 0);
    const sharedFiles = files.filter(f => f.shared).length;

    
    const formatSize = (bytes) => {
      if (bytes === 0) return '0 B';
      const k = 1024;
      const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    return {
      totalFiles,
      storageUsed: formatSize(totalSize),
      sharedFiles
    };
  }, [files]);



  if (authLoading || filesLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="w-8 h-8 animate-spin text-gray-900" />
      </div>
    );
  }

;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      <Toaster position="top-right" />
      
   

    
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-0">
        
     
        <div className="mb-8">
           <h1 className="text-2xl font-bold text-gray-900">Overview</h1>
           <p className="text-gray-500">Welcome back, here's what's happening with your files.</p>
        </div>

  
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatsCard 
                title="Total Files" 
                value={stats.totalFiles} 
                icon={<FileText className="w-5 h-5" />} 
                color="bg-blue-50 text-blue-600"
            />
             <StatsCard 
                title="Storage Used" 
                value={stats.storageUsed} 
                icon={<HardDrive className="w-5 h-5" />} 
                color="bg-purple-50 text-purple-600"
            />
             <StatsCard 
                title="Shared Files" 
                value={stats.sharedFiles} 
                icon={<Share2 className="w-5 h-5" />} 
                color="bg-amber-50 text-amber-600"
            />
        </div>

      
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden min-h-[500px] flex flex-col">
            <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                    <FileText className="w-5 h-5 text-gray-500" />
                    My Files
                </h2>
                
             
                <FileUpload onUploadSuccess={refetchFiles} />
            </div>
            
            <div className="flex-1 p-0">
                <FileList 
                    files={files} 
                    isLoading={filesLoading} 
                    view={view} 
                    setView={setView}
                    onFileAction={refetchFiles}
                    searchTerm={searchTerm}
                />
            </div>
        </div>

      </main>
    </div>
  );
};

const StatsCard = ({ title, value, icon, color }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 transition-transform hover:scale-[1.01]">
        <div className={`p-3 rounded-lg ${color}`}>
            {icon}
        </div>
        <div>
            <p className="text-sm font-medium text-gray-500">{title}</p>
            <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
        </div>
    </div>
);

export default Dashboard;