import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Shield, Lock, EyeOff, Monitor } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Privacy: React.FC = () => {
    const { t } = useTranslation();
    const points = [
        {
            icon: <EyeOff className="w-5 h-5 text-accent" />,
            title: t('zero_data_title') || "Zero Data Collection",
            description: t('zero_data_desc') || "In its current MVP state, Custodiet does not collect, store, or transmit any personal user information."
        },
        {
            icon: <Lock className="w-5 h-5 text-accent" />,
            title: t('no_tracking_title') || "No Ad Tracking",
            description: t('no_tracking_desc') || "We do not use third-party tracking cookies, advertisement pixels, or analytics engines."
        },
        {
            icon: <Monitor className="w-5 h-5 text-accent" />,
            title: t('local_prefs_title') || "Local Preferences",
            description: t('local_prefs_desc') || "Any UI preferences (such as language or active layers) are stored locally in your browser."
        }
    ];

    return (
        <div className="min-h-screen bg-[#0a0a0b] text-gray-200 font-sans selection:bg-accent/30" dir={t('dir') || 'ltr'}>
            <div className="relative max-w-3xl mx-auto px-6 py-16">
                <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-white transition-colors mb-12 group">
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    <span className="text-sm uppercase tracking-widest font-medium">{t('back_to_terminal')}</span>
                </Link>

                <header className="mb-16">
                    <div className="flex items-center gap-3 mb-4 text-white">
                        <Shield className="w-8 h-8 text-accent" />
                        <h1 className="text-4xl font-bold tracking-tight italic">{t('privacy_protocol')}</h1>
                    </div>
                    <p className="text-gray-400 text-lg leading-relaxed">
                        {t('privacy_tagline') || "Custodiet is designed with a 'Privacy by Default' architecture. We monitor global threats, not you."}
                    </p>
                </header>

                <div className="space-y-6">
                    {points.map((point, i) => (
                        <div key={i} className="glass-panel p-6 rounded-2xl border border-white/5 bg-gradient-to-br from-white/[0.03] to-transparent flex gap-5">
                            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                                {point.icon}
                            </div>
                            <div>
                                <h2 className="text-white font-bold mb-1">{point.title}</h2>
                                <p className="text-sm text-gray-400 leading-relaxed">
                                    {point.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 p-8 rounded-2xl border border-dashed border-white/10 text-center">
                    <p className="text-[11px] text-gray-500 max-w-sm mx-auto leading-relaxed">
                        {t('third_party_notice') || "By using this application, you acknowledge that mapping data is provided via public Third-Party APIs."}
                    </p>
                </div>

                <footer className="mt-24 pt-8 border-t border-white/5 text-[10px] uppercase tracking-[0.2em] text-gray-500 text-center">
                    {t('privacy_footer') || "Privacy Policy v1.0 • Last Updated: February 2026"}
                </footer>
            </div>
        </div>
    );
};

export default Privacy;
