import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '@/api';
import moment from 'moment';
import { Loader2, Activity, FileText, Upload, Trash2, Share2, Link } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const AuditLogs = () => {
    const { data: logsResponse, isLoading } = useQuery({
        queryKey: ['logs'],
        queryFn: async () => {
            const res = await api.logs.list();
            return res.data; 
        }
    });

    const logs = logsResponse?.data || [];

    const getActionIcon = (action) => {
        switch (action.toUpperCase()) {
            case 'UPLOAD': return <Upload className="w-4 h-4 text-blue-500" />;
            case 'DELETE': return <Trash2 className="w-4 h-4 text-red-500" />;
            case 'SHARE': return <Share2 className="w-4 h-4 text-amber-500" />;
            case 'LINK_CREATE': return <Link className="w-4 h-4 text-green-500" />;
            default: return <Activity className="w-4 h-4 text-gray-500" />;
        }
    };


    const extractFilename = (details) => {
        if (!details) return '-';
        

        if (details.startsWith('Uploaded')) {
            return details.replace('Uploaded ', '');
        }
        
     
        if (details.startsWith('Deleted')) {
            return details.replace('Deleted ', '');
        }
        
     
        if (details.startsWith('Shared with')) {
          
            return details;
        }
        
   
        if (details.startsWith('Generated link')) {
            return details;
        }
        
        return details;
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="w-8 h-8 animate-spin text-gray-900" />
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                    <Activity className="w-6 h-6 text-yellow-500" />
                    Audit Logs
                </h1>
                <p className="text-gray-500">Track all file activities and security events.</p>
            </div>

            <Card className="border-gray-200 shadow-sm">
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-left text-sm whitespace-nowrap">
                            <thead className="bg-gray-50 text-gray-900 font-medium border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-4">Action</th>
                                    <th className="px-6 py-4">File Name / Details</th>
                                    <th className="px-6 py-4">IP Address</th>
                                    <th className="px-6 py-4">Timestamp</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {logs.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                                            No activity logs found.
                                        </td>
                                    </tr>
                                ) : (
                                    logs.map((log) => (
                                        <tr key={log._id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                                                        {getActionIcon(log.action)}
                                                    </div>
                                                    <span className="font-medium text-gray-700 capitalize">{log.action.replace('_', ' ').toLowerCase()}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-gray-600">
                                                <div className="flex items-center gap-2">
                                                    <FileText className="w-4 h-4 text-gray-400" />
                                                    {extractFilename(log.details)}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-gray-500 font-mono text-xs">
                                                {log.ipAddress}
                                            </td>
                                            <td className="px-6 py-4 text-gray-500">
                                                {moment(log.createdAt).format('MMM D, YYYY h:mm A')}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default AuditLogs;