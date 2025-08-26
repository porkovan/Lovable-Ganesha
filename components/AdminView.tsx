import React, { useState, useEffect } from 'react';
import type { TemplateStyle } from '../types';
import { RefreshIcon, TrashIcon } from './icons';

interface LogEntry {
  name: string;
  mobileNumber: string;
  city: string;
  style: TemplateStyle;
  blessing: string;
  imageUrl: string;
  createdAt: string;
}

interface AdminViewProps {
  onBack: () => void;
}

export const AdminView: React.FC<AdminViewProps> = ({ onBack }) => {
  const [logs, setLogs] = useState<LogEntry[]>([]);

  useEffect(() => {
    const storedLogs = JSON.parse(localStorage.getItem('ganeshaAppLogs') || '[]');
    setLogs(storedLogs.sort((a: LogEntry, b: LogEntry) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())); // Show newest first
  }, []);

  const handleClear = () => {
    if (window.confirm('Are you sure you want to delete all analytics data? This cannot be undone.')) {
      localStorage.removeItem('ganeshaAppLogs');
      setLogs([]);
    }
  };
  
  return (
    <div className="bg-white/70 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-lg border border-white/30 space-y-6">
        <div className="flex justify-between items-center pb-4 border-b border-orange-200">
            <h2 className="font-display text-3xl font-bold text-orange-600">Admin Analytics</h2>
            {logs.length > 0 && (
                <button 
                    onClick={handleClear} 
                    className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-red-600 bg-red-100 rounded-full hover:bg-red-200 transition-colors"
                    aria-label="Clear all analytics data"
                >
                    <TrashIcon className="w-4 h-4" />
                    Clear Data
                </button>
            )}
        </div>

        {logs.length === 0 ? (
            <div className="text-center py-12">
                <p className="text-slate-600 text-lg">No usage data has been collected yet.</p>
                <p className="text-sm text-slate-500 mt-2">Generate a greeting card to see the log here.</p>
            </div>
        ) : (
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-orange-200">
                    <thead className="bg-orange-50">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-orange-800 uppercase tracking-wider">Timestamp</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-orange-800 uppercase tracking-wider">Name</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-orange-800 uppercase tracking-wider">Mobile Number</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-orange-800 uppercase tracking-wider">City</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-orange-800 uppercase tracking-wider">Style</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-orange-800 uppercase tracking-wider">Blessing</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-orange-800 uppercase tracking-wider">Image</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-orange-100">
                        {logs.map((log, index) => (
                            <tr key={index}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{new Date(log.createdAt).toLocaleString()}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-800">{log.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{log.mobileNumber}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{log.city}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{log.style}</td>
                                <td className="px-6 py-4 text-sm text-slate-600"><p className="w-48 truncate" title={log.blessing}>{log.blessing}</p></td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                                    <a href={log.imageUrl} target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:underline">
                                        <img src={log.imageUrl} alt={`Generated for ${log.name}`} className="w-12 h-12 rounded-md object-cover"/>
                                    </a>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        )}

    </div>
  );
};