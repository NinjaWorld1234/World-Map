import React from 'react';

interface SkeletonProps {
    className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className }) => {
    return (
        <div className={`animate-pulse bg-white/5 rounded ${className}`} />
    );
};

export const AlertsPanelSkeleton: React.FC = () => {
    return (
        <div className="fixed top-24 bottom-24 left-6 w-64 glass-panel rounded-2xl z-40 p-5 overflow-hidden hidden xl:block">
            <div className="flex items-center gap-2 mb-6">
                <Skeleton className="w-5 h-5 rounded-full" />
                <Skeleton className="w-32 h-4" />
            </div>
            <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                    <div key={i} className="p-3 rounded-xl border border-white/5 bg-white/5">
                        <div className="flex justify-between mb-2">
                            <Skeleton className="w-12 h-3" />
                            <Skeleton className="w-10 h-3" />
                        </div>
                        <Skeleton className="w-3/4 h-4 mb-2" />
                        <div className="flex gap-2">
                            <Skeleton className="w-16 h-2" />
                            <Skeleton className="w-16 h-2" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export const FiltersPanelSkeleton: React.FC = () => {
    return (
        <div className="fixed right-6 top-24 bottom-24 w-72 glass-panel rounded-2xl z-40 p-6 overflow-hidden hidden lg:block">
            <Skeleton className="w-24 h-6 mb-8" />
            <div className="space-y-8">
                {[...Array(3)].map((_, i) => (
                    <div key={i}>
                        <Skeleton className="w-20 h-3 mb-4" />
                        <div className="space-y-2">
                            <Skeleton className="w-full h-10 rounded-xl" />
                            <Skeleton className="w-full h-10 rounded-xl" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
