import React, { useState, useRef } from 'react';
import { Upload, Cloud, X, File, Loader2 } from 'lucide-react';
import api from '@/api';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

const FileUpload = ({ onUploadSuccess }) => {
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [open, setOpen] = useState(false);
  const inputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFiles = Array.from(e.dataTransfer.files);
      setFiles((prev) => [...prev, ...droppedFiles]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      const selectedFiles = Array.from(e.target.files);
      setFiles((prev) => [...prev, ...selectedFiles]);
    }
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (files.length === 0) return;

    setUploading(true);
    const formData = new FormData();
    files.forEach((file) => {
      formData.append("files", file); 
    });

    try {
      const res = await api.files.upload(formData);
      if (res.data.success) {
        toast.success("Files uploaded successfully!");
        setFiles([]);
        setOpen(false);
        if (onUploadSuccess) onUploadSuccess();
      } else {
         toast.error(res.data.error || "Upload failed");
      }
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("An error occurred during upload.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2 bg-gray-900 hover:bg-gray-800 text-white">
          <Upload className="w-4 h-4" />
          <span className="hidden sm:inline">Upload Files</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-white/80">
        <DialogHeader>
          <DialogTitle>Upload Files</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
   
          <div
            className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
              dragActive ? "border-amber-500 bg-amber-50" : "border-gray-200 bg-gray-50 hover:bg-gray-100"
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
          >
            <input
              ref={inputRef}
              type="file"
              multiple
              className="hidden"
              onChange={handleChange}
            />
            <div className="flex flex-col items-center gap-2 cursor-pointer">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                <Cloud className={`w-6 h-6 ${dragActive ? "text-amber-500" : "text-gray-400"}`} />
              </div>
              <p className="text-sm font-medium text-gray-700">
                Click to upload or drag and drop
              </p>
              <p className="text-xs text-gray-400">
                Support for multiple files
              </p>
            </div>
          </div>

       
          {files.length > 0 && (
            <div className="space-y-2 max-h-48 overflow-y-auto">
              <p className="text-sm font-medium text-gray-500">Selected Files ({files.length})</p>
              {files.map((file, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded-md border border-gray-100">
                   <div className="flex items-center gap-2 overflow-hidden">
                      <File className="w-4 h-4 text-gray-400 flex-shrink-0" />
                      <span className="text-sm text-gray-700 truncate">{file.name}</span>
                   </div>
                   <button 
                     onClick={() => removeFile(index)} 
                     className="text-gray-400 hover:text-red-500 p-1"
                     disabled={uploading}
                   >
                     <X className="w-4 h-4" />
                   </button>
                </div>
              ))}
            </div>
          )}

     
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setOpen(false)} disabled={uploading}>
              Cancel
            </Button>
            <Button onClick={handleUpload} disabled={files.length === 0 || uploading} className="bg-gray-900 hover:bg-gray-800 text-white">
              {uploading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Uploading...
                </>
              ) : (
                "Upload"
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FileUpload;
