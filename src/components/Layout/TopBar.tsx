import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { RefreshCw, Search, Shield } from 'lucide-react';

interface TopBarProps {
    onSearch: (query: string) => void;
    lang: string;
    onLangChange: (lang: string) => void;
    onRefresh: () => void;
    isLoading?: boolean;
}

export const TopBar: React.FC<TopBarProps> = ({ onSearch, lang, onLangChange, onRefresh, isLoading }) => {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.dir() === 'rtl';

    const handleLangChange = (newLang: string) => {
        onLangChange(newLang);
        i18n.changeLanguage(newLang);
        document.dir = newLang === 'ar' ? 'rtl' : 'ltr';
    };

    useEffect(() => {
        document.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    }, [i18n.language]);

    return (
        <header className="fixed top-0 left-0 right-0 h-16 glass-panel z-50 flex items-center justify-between px-6">
            <div className={`flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center shadow-lg shadow-accent/20">
                    <Shield className="w-6 h-6 text-white" />
                </div>
                <div className={`hidden sm:block ${isRtl ? 'text-right' : 'text-left'}`}>
                    <h1 className="text-xl font-bold tracking-tight text-white italic">{t('app_name')}</h1>
                    <div className="flex items-center gap-1.5 opacity-80">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                        <p className="text-[10px] text-red-500 font-black uppercase tracking-widest leading-none">Live Intelligence Feed</p>
                    </div>
                </div>
            </div>

            <div className="flex-1 max-w-xl mx-8 relative group">
                <input
                    type="text"
                    placeholder={t('search_placeholder')}
                    onChange={(e) => onSearch(e.target.value)}
                    className={`w-full bg-white/5 border border-white/10 rounded-full py-2 ${isRtl ? 'pr-11 pl-4' : 'pl-11 pr-4'} focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all font-light placeholder:text-gray-500 text-sm`}
                />
                <Search className={`absolute ${isRtl ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-accent transition-colors`} />
            </div>

            <div className={`flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <button
                    onClick={onRefresh}
                    disabled={isLoading}
                    className={`p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-all ${isLoading ? 'opacity-50' : ''}`}
                    title="Refresh Data"
                >
                    <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-accent' : ''}`} />
                </button>

                <div className="flex bg-white/5 rounded-lg p-0.5 border border-white/10">
                    {['ar', 'en', 'de'].map((l) => (
                        <button
                            key={l}
                            onClick={() => handleLangChange(l)}
                            className={`px-3 py-1 rounded text-[10px] uppercase font-bold transition-all ${lang === l ? 'bg-accent text-white shadow-sm' : 'text-gray-500 hover:text-white'}`}
                        >
                            {l}
                        </button>
                    ))}
                </div>

                <div className="h-6 w-[1px] bg-white/10 mx-2 hidden md:block" />

                <nav className={`hidden md:flex items-center gap-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <a href="/sources" className="text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors">Sources</a>
                    <a href="/privacy" className="text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors">Privacy</a>
                </nav>
            </div>
        </header>
    );
};
