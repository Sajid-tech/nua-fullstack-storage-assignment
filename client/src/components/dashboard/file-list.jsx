import React, { useState } from 'react';
import { 
  MoreVertical, 
  File, 
  FileText, 
  Image as ImageIcon, 
  Music, 
  Video, 
  Trash2, 
  Share2, 
  Edit2, 
  Download,
  Folder
} from 'lucide-react';
import moment from 'moment';
import api from '@/api';
import { toast } from 'sonner';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import ShareModal from '../modals/share-modal';

const FileList = ({ files, isLoading, view, onFileAction, searchTerm }) => {
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [selectedFileForShare, setSelectedFileForShare] = useState(null);

  if (isLoading) {
    return (
      <div className="p-8 text-center text-gray-500">
        Loading files...
      </div>
    );
  }

  const filteredFiles = files.filter(file => 
    file.originalName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (filteredFiles.length === 0) {
    return (
      <div className="p-12 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <Folder className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-gray-900">No files found</h3>
        <p className="text-gray-500 mt-1">Upload files to get started</p>
      </div>
    );
  }

  const handleDelete = async (file) => {
    if (confirm(`Are you sure you want to delete "${file.originalName}"?`)) {
      try {
        await api.files.delete(file._id);
        toast.success("File deleted successfully");
        if (onFileAction) onFileAction();
      } catch (error) {
        console.error("Delete error", error);
        toast.error(error.response.data.error || "Failed to delete file");
      }
    }
  };

  const handleShareClick = (file) => {
      setSelectedFileForShare(file);
      setShareModalOpen(true);
  };

  const handleDownload = (file) => {
    
      window.open(file.url, '_blank');
  };

 
  const getFileIcon = (filename) => {
      const ext = filename.split('.').pop().toLowerCase();
      if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(ext)) return <ImageIcon className="w-8 h-8 text-purple-500" />;
      if (['pdf'].includes(ext)) return <FileText className="w-8 h-8 text-red-500" />;
      if (['mp4', 'mov', 'avi'].includes(ext)) return <Video className="w-8 h-8 text-blue-500" />;
      if (['mp3', 'wav'].includes(ext)) return <Music className="w-8 h-8 text-green-500" />;
      return <File className="w-8 h-8 text-gray-400" />;
  };

  return (
    <>
    <div className="p-4">
      {view === 'grid' ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredFiles.map((file) => (
            <div key={file._id} className="group relative bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow flex flex-col items-center text-center">
              
             
              <div className="w-16 h-16 mb-3 flex items-center justify-center bg-gray-50 rounded-lg">
               
                 {['jpg', 'jpeg', 'png', 'webp'].includes(file.originalName.split('.').pop().toLowerCase()) ? (
                     <img src={file.url} alt={file.originalName} className="w-full h-full object-cover rounded-lg" />
                 ) : (
                     getFileIcon(file.originalName)
                 )}
              </div>

        
              <h4 className="text-sm font-medium text-gray-900 truncate w-full mb-1" title={file.originalName}>
                {file.originalName}
              </h4>
              
     
              <p className="text-xs text-gray-500">
                {(file.size / 1024 / 1024).toFixed(2)} MB • {moment(file.createdAt).fromNow()}
              </p>

           
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <FileActionsMenu file={file} onDelete={() => handleDelete(file)} onShare={() => handleShareClick(file)} onDownload={() => handleDownload(file)} />
              </div>

            </div>
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-gray-50 text-gray-900 font-medium border-b border-gray-200">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Size</th>
                <th className="px-4 py-3">Uploaded</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredFiles.map((file) => (
                <tr key={file._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded">
                      
                            {getFileIcon(file.originalName)}
                        </div>
                        <span className="font-medium text-gray-900">{file.originalName}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</td>
                  <td className="px-4 py-3 text-gray-500">{moment(file.createdAt).format('MMM D, YYYY')}</td>
                  <td className="px-4 py-3 text-right">
                    <FileActionsMenu file={file} onDelete={() => handleDelete(file)} onShare={() => handleShareClick(file)} onDownload={() => handleDownload(file)} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>

 
    {selectedFileForShare && (
        <ShareModal 
            isOpen={shareModalOpen} 
            onClose={() => { setShareModalOpen(false); setSelectedFileForShare(null); }} 
            file={selectedFileForShare} 
        />
    )}
    </>
  );
};

const FileActionsMenu = ({ file, onDelete, onShare, onDownload }) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500 focus:outline-none">
          <MoreVertical className="w-4 h-4" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48 bg-white ">
        <DropdownMenuLabel className="truncate max-w-[150px]">{file.originalName}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={onDownload} className="hover:cursor-pointer focus:bg-gray-50 ">
          <Download className="w-4 h-4 mr-2" /> Download
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onShare} className="hover:cursor-pointer focus:bg-gray-50 ">
          <Share2 className="w-4 h-4 mr-2" /> Share
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={onDelete} className="text-red-600 focus:text-red-600 hover:cursor-pointer focus:bg-red-50">
          <Trash2 className="w-4 h-4 mr-2" /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default FileList;
