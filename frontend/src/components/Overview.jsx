import React, { useEffect, useState } from 'react';
import { ShieldCheck, Zap, Home, Factory } from 'lucide-react';
import { fetchStats } from '../api';

const Overview = ({ setActivePage }) => {
    const [stats, setStats] = useState(null);

    useEffect(() => {
        fetchStats().then(setStats).catch(console.error);
    }, []);
    return (
        <div className="max-w-6xl mx-auto space-y-20 py-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="space-y-6 max-w-3xl">
                <div className="inline-flex items-center space-x-3 bg-indigo-50 border border-indigo-100 px-4 py-2 rounded-2xl">
                    <Zap size={14} className="text-indigo-600 fill-indigo-600" />
                    <span className="text-[11px] font-black text-indigo-600 uppercase tracking-[0.2em]">Operational Overview</span>
                </div>
                <h2 className="text-6xl font-black text-slate-900 tracking-tighter leading-[1.1]">
                    Powering the Future of <span className="text-indigo-600">Smart Grid Intel</span>
                </h2>
                <p className="text-xl text-slate-500 font-medium leading-relaxed">
                    Harnessing high-fidelity machine learning to anticipate energy volatility.
                    Driving the next evolution of grid stability and sustainability across the continent.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {[
                    {
                        icon: Factory,
                        title: "Utility Sector",
                        desc: "Precision dispatch and load balancing for high-capacity operators. Reducing operational variance by up to 14%.",
                        color: "from-indigo-600 to-blue-500",
                        bg: "bg-indigo-50"
                    },
                    {
                        icon: Zap,
                        title: "Renewable Sync",
                        desc: "Seamlessly bridging the gap between intermittent generation and base load requirements with AI forecasting.",
                        color: "from-emerald-600 to-teal-500",
                        bg: "bg-emerald-50"
                    },
                    {
                        icon: Home,
                        title: "Intelligent Build",
                        desc: "Empowering next-gen smart buildings with real-time consumption metrics and predictive cost optimization.",
                        color: "from-amber-600 to-orange-500",
                        bg: "bg-amber-50"
                    },
                    {
                        icon: ShieldCheck,
                        title: "Inherent Stability",
                        desc: "Proactive resilience monitoring to prevent cascading failures during extreme peak duration intervals.",
                        color: "from-blue-600 to-cyan-500",
                        bg: "bg-blue-50"
                    }
                ].map((card, i) => (
                    <div
                        key={i}
                        onClick={() => setActivePage(i === 0 || i === 3 ? 'forecasting' : 'eda')}
                        className="group relative bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/40 hover:shadow-2xl hover:shadow-indigo-200/20 transition-all duration-500 hover:-translate-y-2 cursor-pointer"
                    >
                        <div className={`w-16 h-16 ${card.bg} rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                            <card.icon size={28} className={`text-transparent bg-clip-text bg-gradient-to-br ${card.color}`} style={{ color: 'initial' }} />
                            {/* Falling back to standard icon color if gradient text fails on lucide */}
                            <card.icon size={28} className="text-slate-900 absolute opacity-0 group-hover:opacity-100 transition-opacity" />
                            <card.icon size={28} className="text-indigo-600" />
                        </div>
                        <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">{card.title}</h3>
                        <p className="text-lg text-slate-500 font-medium leading-relaxed">{card.desc}</p>
                    </div>
                ))}
            </div>

            <div className="relative rounded-[4rem] overflow-hidden bg-slate-900 p-16 group">
                {/* Background Decoration */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] -mr-64 -mt-64 transition-all duration-1000 group-hover:bg-indigo-600/30"></div>
                <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-600/10 rounded-full blur-[100px] -ml-32 -mb-32"></div>

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h3 className="text-4xl font-black text-white mb-8 tracking-tight">The Modern Standard <br /> for Energy Synthesis</h3>
                        <p className="text-xl text-slate-400 font-medium leading-relaxed mb-10 max-w-lg">
                            Our transformation logic underscores the potential of machine learning in shaping the sovereign energy systems of tomorrow.
                        </p>
                        <div className="flex flex-wrap gap-6">
                            <div className="px-8 py-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
                                <span className="block text-4xl font-black text-white mb-1">92.4%</span>
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Inference Accuracy</span>
                            </div>
                            <div className="px-8 py-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
                                <span className="block text-4xl font-black text-white mb-1">Real-time</span>
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Processing Latency</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-1 rounded-[3rem] shadow-2xl">
                        <div className="bg-slate-900/40 backdrop-blur-3xl rounded-[2.8rem] p-10 h-full flex flex-col justify-center">
                            <div className="flex items-center space-x-4 mb-8">
                                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                                    <ShieldCheck className="text-white" />
                                </div>
                                <div>
                                    <p className="text-white font-black tracking-tight">System Integrity</p>
                                    <p className="text-xs font-bold text-indigo-300 uppercase tracking-widest">Verified by Core Engine</p>
                                </div>
                            </div>
                            <div className="space-y-6">
                                {[
                                    { label: 'Statistical Confidence', value: '94.2%', width: '94%' },
                                    { label: 'Peak Capacity (GWh)', value: stats?.bounds?.max?.toFixed(1) || '...', width: stats ? '85%' : '20%' },
                                    { label: 'Mean Grid Load (GWh)', value: stats?.bounds?.avg?.toFixed(1) || '...', width: stats ? '65%' : '20%' }
                                ].map((item, i) => (
                                    <div key={i} className="space-y-2">
                                        <div className="flex justify-between items-end">
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.label}</span>
                                            <span className="text-sm font-black text-white">{item.value}</span>
                                        </div>
                                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full bg-indigo-500 rounded-full transition-all duration-1000 ${!stats && i > 0 ? 'animate-pulse' : ''}`}
                                                style={{ width: item.width }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Overview;
