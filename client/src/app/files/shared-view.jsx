import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '@/api';
import { Download, File, Loader2, AlertTriangle, ShieldCheck, LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import moment from 'moment';

const SharedFileView = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [fileData, setFileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSharedFile = async () => {
      try {
        const res = await api.files.accessLink(token);
        if (res.data.success) {
  
          setFileData(res.data.data);
        } else {
          setError(res.data.message || "Invalid or expired link");
        }
      } catch (err) {
        setError(err.response?.data?.message || "Failed to access file");
      } finally {
        setLoading(false);
      }
    };

    fetchSharedFile();
  }, [token]);

  const handleDownload = () => {
    if (fileData?.url) {
      window.open(fileData.url, '_blank');
    }
  };

  const handleLoginRedirect = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="w-8 h-8 animate-spin text-gray-900" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <Card className="w-full max-w-md border-red-200 shadow-md">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-2">
              <AlertTriangle className="w-6 h-6 text-red-500" />
            </div>
            <CardTitle className="text-red-700">Access Denied</CardTitle>
            <CardDescription>{error}</CardDescription>
          </CardHeader>
          <CardContent className="text-center text-sm text-gray-500">
            The link you are trying to access may have expired or been revoked. Please ask the owner for a new link.
          </CardContent>
          <CardFooter className="flex flex-col gap-3">
            <Button 
              onClick={handleLoginRedirect} 
              className="w-full bg-gray-900 hover:bg-black text-white py-6 text-lg shadow-lg hover:shadow-xl transition-all"
            >
              <LogIn className="w-5 h-5 mr-2" />
              Login to Access
            </Button>
            <p className="text-xs text-gray-400 text-center">
              If you have an account, try logging in to access this file.
            </p>
          </CardFooter>
        </Card>
      </div>
    );
  }


  if (!fileData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <Card className="w-full max-w-md border-yellow-200 shadow-md">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mb-2">
              <AlertTriangle className="w-6 h-6 text-yellow-500" />
            </div>
            <CardTitle className="text-yellow-700">No File Data</CardTitle>
            <CardDescription>Unable to load file information</CardDescription>
          </CardHeader>
          <CardFooter className="flex flex-col gap-3">
            <Button 
              onClick={handleLoginRedirect} 
              className="w-full bg-gray-900 hover:bg-black text-white py-6 text-lg shadow-lg hover:shadow-xl transition-all"
            >
              <LogIn className="w-5 h-5 mr-2" />
              Login to Access
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4 font-sans">
      <Card className="w-full max-w-lg shadow-xl border-t-4 border-t-yellow-400">
        <CardHeader className="text-center pb-2">
          <div className="mx-auto w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-4 shadow-inner">
            <File className="w-8 h-8 text-blue-500" />
          </div>
          <CardTitle className="text-xl text-gray-900">{fileData.originalName}</CardTitle>
          <div className="flex items-center justify-center gap-2 mt-2">
            <ShieldCheck className="w-4 h-4 text-green-500" />
            <span className="text-xs font-medium text-green-600 uppercase tracking-wide">Secure File Share</span>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4 pt-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="bg-gray-50 p-3 rounded-lg text-center">
              <span className="block text-gray-400 text-xs uppercase mb-1">File Size</span>
              <span className="font-semibold text-gray-700">
                {fileData.size >= 1048576 
                  ? `${(fileData.size / 1024 / 1024).toFixed(2)} MB`
                  : `${(fileData.size / 1024).toFixed(2)} KB`
                }
              </span>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg text-center">
              <span className="block text-gray-400 text-xs uppercase mb-1">Uploaded</span>
              <span className="font-semibold text-gray-700">{moment(fileData.createdAt).format('MMM D, YYYY')}</span>
            </div>
          </div>
          {/* Show file type */}
          <div className="bg-gray-50 p-3 rounded-lg text-center">
            <span className="block text-gray-400 text-xs uppercase mb-1">File Type</span>
            <span className="font-semibold text-gray-700 capitalize">
              {fileData.mimetype?.split('/')[1] || 'File'}
            </span>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-3">
          <Button onClick={handleDownload} className="w-full bg-gray-900 hover:bg-black text-white py-6 text-lg shadow-lg hover:shadow-xl transition-all">
            <Download className="w-5 h-5 mr-2" />
            Download File
          </Button>
          <p className="text-xs text-gray-400 text-center">
            This file was shared securely via FTS Storage. 
          </p>
          <p className="text-xs text-gray-400 text-center">
            Link expires: {fileData.links?.[0]?.expiresAt 
              ? moment(fileData.links[0].expiresAt).format('MMM D, YYYY h:mm A')
              : 'Never'
            }
          </p>
        </CardFooter>
      </Card>
    </div>
  );
};

export default SharedFileView;