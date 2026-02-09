import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorStateProps {
    message?: string;
    onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ message, onRetry }) => {
    return (
        <div className="fixed inset-0 flex items-center justify-center z-[100] bg-[#0a0a0b]/80 backdrop-blur-sm">
            <div className="glass-panel p-8 rounded-3xl border border-red-500/20 max-w-sm text-center">
                <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <AlertCircle className="w-8 h-8 text-red-500" />
                </div>
                <h2 className="text-xl font-bold text-white mb-2 italic">Data Sync Failure</h2>
                <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                    {message || "We encountered an unexpected error while fetching live intelligence feeds. Please check your connection."}
                </p>

                {onRetry && (
                    <button
                        onClick={onRetry}
                        className="w-full inline-flex items-center justify-center gap-2 bg-accent text-white py-3 px-6 rounded-xl font-bold hover:bg-accent/80 transition-all shadow-lg shadow-accent/20"
                    >
                        <RefreshCw className="w-4 h-4" />
                        <span>Retry Connection</span>
                    </button>
                )}
            </div>
        </div>
    );
};
