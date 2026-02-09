import React from 'react';

interface StatusBarProps {
    eventCount: number;
    lastUpdate: string;
}

export const StatusBar: React.FC<StatusBarProps> = ({ eventCount, lastUpdate }) => {
    return (
        <footer className="fixed bottom-0 left-0 right-0 h-10 glass-panel z-50 flex items-center justify-between px-6 text-[10px] text-gray-400 border-t border-white/5">
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="uppercase tracking-wider">System Online</span>
                </div>
                <div className="h-3 w-[1px] bg-white/10" />
                <div className="flex items-center gap-4">
                    <span className="uppercase tracking-wider font-medium text-gray-300">
                        Events loaded: <span className="text-accent">{eventCount}</span>
                    </span>
                    <div className="h-3 w-[1px] bg-white/10" />
                    <span className="uppercase tracking-wider font-medium text-gray-300">
                        Last update: <span className="text-accent">{lastUpdate}</span>
                    </span>
                </div>
            </div>

            <div className="flex items-center gap-6 uppercase tracking-wider font-mono">
                <span>UTC: {new Date().toISOString().slice(11, 16)}</span>
                <span className="hidden sm:block opacity-50">Custodiet Network v1.1.0</span>
            </div>
        </footer>
    );
};
