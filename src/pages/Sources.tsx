import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ShieldCheck, Database, Zap, Globe, Shield, Activity, AlertTriangle, Bug, HeartPulse, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';

const Sources: React.FC = () => {
    const { t } = useTranslation();
    const categories = [
        {
            title: t('monitoring_title') || "Global Event Monitoring",
            icon: <Globe className="w-5 h-5 text-blue-500" />,
            sources: [
                { name: "ACLED", desc: t('acled_desc') || "Armed Conflict Location & Event Data Project", type: t('open') || "Open", status: t('active') || "Active" },
                { name: "GDELT Project", desc: t('gdelt_desc') || "Global monitoring via news analysis", type: t('open') || "Open", status: t('active') || "Active" },
                { name: "CrisisWatch", desc: t('crisis_desc') || "International Crisis Group alerts", type: t('open') || "Open", status: t('active') || "Active" },
                { name: "Recorded Future", desc: t('rf_desc') || "Real-time geopolitical/risk intel", type: t('paid') || "Paid", status: t('partner_status') || "Integrated (Partner)" },
            ]
        },
        {
            title: t('geopolitical_title') || "Geopolitical & Protests",
            icon: <Shield className="w-5 h-5 text-orange-500" />,
            sources: [
                { name: "ACLED", desc: t('acled_protest_desc') || "Political violence and protest coverage", type: t('open') || "Open", status: t('active') || "Active" },
                { name: "GTTAC / GRID", desc: t('gttac_desc') || "Terrorism and trends analysis", type: t('open') || "Open", status: t('active') || "Active" },
                { name: "Flashpoint", desc: t('flashpoint_desc') || "Social movement and protest tracking", type: t('paid') || "Paid", status: t('enterprise') || "Enterprise" },
            ]
        },
        {
            title: t('natural_disasters_title') || "Natural Disasters",
            icon: <AlertTriangle className="w-5 h-5 text-yellow-500" />,
            sources: [
                { name: "USGS", desc: t('usgs_desc') || "Earthquake, Volcano, Tsunami events", type: t('open') || "Open", status: t('active') || "Active" },
                { name: "NASA Worldview", desc: t('nasa_desc') || "Satellite disaster monitoring", type: t('open') || "Open", status: t('active') || "Active" },
                { name: "NOAA", desc: t('noaa_desc') || "Hurricanes and severe weather alerts", type: t('open') || "Open", status: t('active') || "Active" },
            ]
        },
        {
            title: t('cyber_threats_title') || "Cyber Threats",
            icon: <Bug className="w-5 h-5 text-purple-500" />,
            sources: [
                { name: "AlienVault OTX", desc: t('otx_desc') || "Open Threat Exchange - IOC sharing", type: t('open') || "Open", status: t('active') || "Active" },
                { name: "MISP", desc: t('misp_desc') || "Open source malware sharing", type: t('open') || "Open", status: t('active') || "Active" },
                { name: "Shodan", desc: t('shodan_desc') || "Exposed assets search", type: t('open_paid') || "Open/Paid", status: t('integrated') || "Integrated" },
            ]
        },
        {
            title: t('public_health_title') || "Public Health",
            icon: <HeartPulse className="w-5 h-5 text-green-500" />,
            sources: [
                { name: "WHO", desc: t('who_desc') || "World Health Organization alerts", type: t('open') || "Open", status: t('active') || "Active" },
                { name: "ProMED / HealthMap", desc: t('healthmap_desc') || "Disease tracking via open sources", type: t('open') || "Open", status: t('active') || "Active" },
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-[#0a0a0b] text-gray-200 font-sans selection:bg-accent/30" dir={t('dir') || 'ltr'}>
            <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
            </div>

            <div className="relative max-w-5xl mx-auto px-6 py-16">
                <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-white transition-colors mb-12 group">
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    <span className="text-sm uppercase tracking-[0.3em] font-black">{t('back_to_terminal')}</span>
                </Link>

                <header className="mb-16">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-accent/10 rounded-2xl border border-accent/20">
                            <Database className="w-8 h-8 text-accent" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-black tracking-tighter text-white italic uppercase">{t('data_inventory')}</h1>
                            <p className="text-gray-500 text-xs font-bold uppercase tracking-[0.2em]">{t('fusion_tagline')}</p>
                        </div>
                    </div>
                    <p className="text-gray-400 text-lg leading-relaxed max-w-3xl">
                        {t('sources_intro') || "Custodiet fuses data from global open-source providers and premium partners to generate a comprehensive 360° threat landscape."}
                    </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
                    {categories.map((cat, idx) => (
                        <div key={idx} className="glass-panel rounded-3xl border border-white/5 overflow-hidden flex flex-col">
                            <div className="px-6 py-5 bg-white/5 border-b border-white/10 flex items-center justify-between">
                                <h3 className="text-sm font-black uppercase tracking-widest text-white flex items-center gap-3">
                                    {cat.icon}
                                    {cat.title}
                                </h3>
                                <Activity className="w-4 h-4 text-gray-600" />
                            </div>
                            <div className="p-6 space-y-4 flex-1">
                                {cat.sources.map((src, sIdx) => (
                                    <div key={sIdx} className="flex items-start justify-between group">
                                        <div className={t('dir') === 'rtl' ? 'text-right' : 'text-left'}>
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="text-sm font-bold text-white group-hover:text-accent transition-colors">{src.name}</span>
                                                <span className={`text-[8px] font-black px-1.5 py-0.5 rounded ${src.type.includes('Open') ? 'bg-blue-500/10 text-blue-500' : 'bg-orange-500/10 text-orange-500'}`}>
                                                    {src.type}
                                                </span>
                                            </div>
                                            <p className="text-[11px] text-gray-500 font-medium">{src.desc}</p>
                                        </div>
                                        <div className="text-[8px] font-black text-gray-600 uppercase tracking-tighter">{src.status}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}

                    <div className="glass-panel rounded-3xl border-2 border-dashed border-white/5 flex items-center justify-center p-8 bg-white/[0.02]">
                        <div className="text-center">
                            <Zap className="w-8 h-8 text-yellow-500 mx-auto mb-4 opacity-50" />
                            <h4 className="text-sm font-bold text-gray-400 mb-2">{t('request_source_title') || "Request Custom Source"}</h4>
                            <p className="text-[10px] text-gray-600 max-w-[200px] uppercase tracking-widest font-black">{t('request_source_desc') || "Integration API for private feeds available for enterprise partners."}</p>
                        </div>
                    </div>
                </div>

                <section className="mt-32">
                    <div className="flex items-center gap-3 mb-12">
                        <Flame className="w-6 h-6 text-red-500" />
                        <h2 className="text-2xl font-black italic uppercase tracking-tight">{t('threat_logic_title') || "Threat Severity Logic"}</h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {[
                            { title: t('geological') || 'Geological', mag: 'Richter', color: 'bg-orange-500' },
                            { title: t('conflict') || 'Conflict', mag: 'Fatality Index', color: 'bg-red-500' },
                            { title: t('cyber') || 'Cyber', mag: 'CVSS Score', color: 'bg-purple-500' },
                        ].map((metric, mIdx) => (
                            <div key={mIdx} className="glass-panel p-6 rounded-3xl border border-white/5">
                                <h3 className="text-xs font-black uppercase text-gray-400 mb-6 tracking-widest">{metric.title} {t('metrics') || "Metrics"}</h3>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-end">
                                        <span className="text-[10px] text-gray-600 font-bold uppercase">{t('critical') || "Critical"}</span>
                                        <span className="text-xs font-black text-white">90-100%</span>
                                    </div>
                                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                        <div className={`h-full ${metric.color} w-[95%] animate-pulse`} />
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span className="text-[10px] text-gray-600 font-bold uppercase">{t('moderate') || "Moderate"}</span>
                                        <span className="text-xs font-black text-white">40-60%</span>
                                    </div>
                                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                        <div className={`h-full ${metric.color} opacity-40 w-[55%]`} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <footer className="mt-32 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-gray-600 font-black">
                    <div className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-accent" />
                        <span>{t('app_name')} {t('version_info') || "Global Intelligence Terminal v1.2.0"}</span>
                    </div>
                    <div>&copy; 2026 {t('network_info') || "Distributed Neural Intel Network"}</div>
                </footer>
            </div>
        </div>
    );
};

export default Sources;
