import React from 'react';
import { Zap, BarChart3, Binary, ArrowRight, ShieldCheck, Globe } from 'lucide-react';

const Landing = ({ onStart, setActivePage }) => {
    return (
        <div className="min-h-screen bg-white text-slate-900 selection:bg-indigo-100 overflow-x-hidden font-['Plus_Jakarta_Sans']">
            {/* Mesh Gradient Background */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-200/40 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-100/40 rounded-full blur-[140px] animate-pulse" style={{ animationDelay: '2s' }}></div>
                <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-violet-100/30 rounded-full blur-[100px]"></div>
            </div>

            {/* Navigation */}
            <nav className="fixed top-0 w-full z-50 transition-all duration-300">
                <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">
                    <div className="flex items-center space-x-3 group cursor-pointer">
                        <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-indigo-200 group-hover:scale-110 transition-transform">
                            <Zap className="text-white" size={24} />
                        </div>
                        <span className="text-2xl font-black tracking-tight text-slate-900 leading-none">
                            ENERGY<span className="text-indigo-600">AI</span>
                        </span>
                    </div>

                    <div className="hidden lg:flex items-center space-x-12 bg-white/50 backdrop-blur-xl px-10 py-4 rounded-full border border-white/50 shadow-xl shadow-slate-200/20">
                        {['Features', 'Grid Tech', 'Accuracy', 'Docs'].map(item => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase().replace(' ', '-')}`}
                                className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 hover:text-indigo-600 transition-colors"
                            >
                                {item}
                            </a>
                        ))}
                    </div>

                    <button
                        onClick={onStart}
                        className="bg-slate-900 text-white px-10 py-4 rounded-2xl text-sm font-black uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-2xl shadow-slate-200 flex items-center space-x-3 group"
                    >
                        <span>Entrance</span>
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="relative pt-48 pb-32 z-10">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="max-w-4xl">
                        <div className="inline-flex items-center space-x-3 bg-white/80 backdrop-blur-lg border border-slate-200/50 px-5 py-2.5 rounded-2xl shadow-xl shadow-slate-200/20 mb-10 animate-in slide-in-from-left duration-700">
                            <span className="flex h-2.5 w-2.5">
                                <span className="animate-ping absolute inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                            </span>
                            <span className="text-[11px] font-black text-slate-600 uppercase tracking-[0.2em]">Next-Gen Forecasting Live</span>
                        </div>

                        <h1 className="text-8xl font-black text-slate-900 leading-[1.05] tracking-tight mb-10 animate-in slide-in-from-bottom duration-1000">
                            The Intelligence Behind <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">Global Smart Grids</span>
                        </h1>

                        <p className="text-2xl text-slate-500 font-medium leading-relaxed mb-14 max-w-2xl animate-in fade-in slide-in-from-bottom duration-1000 delay-200">
                            Harness state-of-the-art AI to anticipate electrical demand with surgical precision.
                            Built for the high-stakes world of modern energy infrastructure.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center space-y-6 sm:space-y-0 sm:space-x-8 animate-in fade-in slide-in-from-bottom duration-1000 delay-500">
                            <button
                                onClick={onStart}
                                className="group relative w-full sm:w-auto px-12 py-6 bg-indigo-600 rounded-3xl overflow-hidden shadow-2xl shadow-indigo-200 transition-all hover:scale-105 active:scale-95"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-500 group-hover:opacity-90 transition-opacity"></div>
                                <span className="relative text-white font-black text-xl flex items-center space-x-3">
                                    <span>Access Dashboard</span>
                                    <ArrowRight size={20} />
                                </span>
                            </button>

                            <button className="w-full sm:w-auto px-12 py-6 bg-white border border-slate-200 rounded-3xl font-black text-xl text-slate-900 shadow-xl shadow-slate-100 hover:bg-slate-50 transition-all">
                                Platform Technicals
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Features View */}
            <section id="features" className="py-32 relative z-10">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="flex items-end justify-between mb-20">
                        <div className="max-w-2xl">
                            <h2 className="text-[12px] font-black text-indigo-600 uppercase tracking-[0.4em] mb-4">Core Infrastructure</h2>
                            <h3 className="text-5xl font-black text-slate-900 tracking-tight leading-tight">
                                Designed for grid operators <br /> who demand absolute clarity.
                            </h3>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            {
                                icon: BarChart3,
                                title: "Pervasive Analytics",
                                desc: "High-frequency surveillance of grid harmonics across Indian load centers.",
                                color: "bg-indigo-600"
                            },
                            {
                                icon: Binary,
                                title: "Neural Synthesis",
                                desc: "XGBoost & Random Forest pipelines distilled for instantaneous inference.",
                                color: "bg-blue-600"
                            },
                            {
                                icon: Globe,
                                title: "Adaptive Edge",
                                desc: "Continuous model retraining against real-time meteorological variables.",
                                color: "bg-slate-900"
                            }
                        ].map((feature, i) => (
                            <div
                                key={i}
                                onClick={() => {
                                    onStart();
                                    if (i === 0) setActivePage('eda');
                                    if (i === 1) setActivePage('forecasting');
                                    if (i === 2) setActivePage('interactive');
                                }}
                                className="group relative bg-white/40 backdrop-blur-xl p-12 rounded-[3.5rem] border border-white/60 shadow-2xl shadow-slate-200/50 hover:bg-white transition-all duration-500 hover:-translate-y-4 cursor-pointer"
                            >
                                <div className={`w-20 h-20 ${feature.color} rounded-3xl flex items-center justify-center mb-10 shadow-2xl shadow-indigo-200/50 group-hover:rotate-6 transition-all duration-500`}>
                                    <feature.icon className="text-white" size={36} />
                                </div>
                                <h3 className="text-3xl font-black text-slate-900 mb-6 tracking-tight">{feature.title}</h3>
                                <p className="text-lg text-slate-500 font-medium leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Grid Tech Section */}
            <section id="grid-tech" className="py-32 relative z-10 bg-slate-50/50">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                        <div className="space-y-10">
                            <div>
                                <h2 className="text-[12px] font-black text-indigo-600 uppercase tracking-[0.4em] mb-4">Grid Architecture</h2>
                                <h3 className="text-5xl font-black text-slate-900 tracking-tight leading-tight">
                                    Sovereign Infrastructure for <br /> Continental Stability.
                                </h3>
                            </div>
                            <p className="text-xl text-slate-500 font-medium leading-relaxed">
                                Our platform integrates directly with SCADA systems and regional load dispatch centers,
                                creating a unified intelligence layer that anticipates volatility before it reaches the consumer.
                            </p>
                            <div className="space-y-6">
                                {[
                                    { title: "Real-time Telemetry Gateway", desc: "Low-latency data ingestion from over 400 grid nodes." },
                                    { title: "Automated Dispatch Logic", desc: "Smart balancing between renewable and thermal sources." }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-start space-x-5">
                                        <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center mt-1">
                                            <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-black text-slate-900 tracking-tight">{item.title}</h4>
                                            <p className="text-slate-500 font-medium">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 bg-indigo-600/10 rounded-[4rem] blur-[80px]"></div>
                            <div className="relative bg-slate-900 p-1 rounded-[3.5rem] shadow-2xl">
                                <div className="bg-slate-800 rounded-[3.3rem] p-10 aspect-square flex flex-col justify-center overflow-hidden">
                                    <div className="space-y-8">
                                        {[80, 60, 90, 70].map((w, i) => (
                                            <div key={i} className="space-y-3">
                                                <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                                                    <span>Node 0{i + 1} Output</span>
                                                    <span>{w}%</span>
                                                </div>
                                                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                                    <div className="h-full bg-indigo-500 rounded-full animate-pulse" style={{ width: `${w}%`, animationDelay: `${i * 0.2}s` }}></div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Accuracy Section */}
            <section id="accuracy" className="py-32 relative z-10 overflow-hidden">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="text-center max-w-3xl mx-auto mb-24">
                        <h2 className="text-[12px] font-black text-indigo-600 uppercase tracking-[0.4em] mb-4">Precision Metrics</h2>
                        <h3 className="text-5xl font-black text-slate-900 tracking-tight leading-tight">
                            Validated Against the Toughest <br /> Grid Conditions.
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { label: "MAPE Score", value: "2.4%", desc: "Mean Absolute Percentage Error across all domains." },
                            { label: "Confidence", value: "94.2%", desc: "Inference reliability in extreme peak intervals." },
                            { label: "Training Set", value: "12M+", desc: "Historical records ingested into the neural matrix." },
                            { label: "Latency", value: "<15ms", desc: "Instantaneous inference across distributed nodes." }
                        ].map((stat, i) => (
                            <div key={i} className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/30 text-center space-y-4">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">{stat.label}</span>
                                <p className="text-5xl font-black text-slate-900 tracking-tighter">{stat.value}</p>
                                <p className="text-sm font-medium text-slate-500 leading-relaxed">{stat.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Docs Section */}
            <section id="docs" className="py-32 relative z-10 bg-slate-950 text-white overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[150px] -mr-64 -mt-64"></div>
                <div className="max-w-7xl mx-auto px-8 relative z-20">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
                        <div className="max-w-xl">
                            <h2 className="text-[12px] font-black text-indigo-400 uppercase tracking-[0.4em] mb-6">Resource Center</h2>
                            <h3 className="text-5xl font-black text-white tracking-tight leading-tight mb-8">
                                Built for developers <br /> and power users.
                            </h3>
                            <p className="text-xl text-slate-400 font-medium leading-relaxed mb-10">
                                Explore our comprehensive technical documentation, API references,
                                and research papers on smart grid stability and neural forecasting.
                            </p>
                            <div className="flex flex-wrap gap-6">
                                <button className="px-10 py-5 bg-indigo-600 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-indigo-500 transition-all shadow-2xl shadow-indigo-600/20">
                                    Technical Whitepaper
                                </button>
                                <button className="px-10 py-5 bg-white/5 border border-white/10 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-white/10 transition-all">
                                    API Explorer
                                </button>
                            </div>
                        </div>
                        <div className="bg-white/5 backdrop-blur-2xl p-8 rounded-[3rem] border border-white/10 w-full lg:w-96">
                            <h4 className="text-lg font-black mb-6">Active Libraries</h4>
                            <div className="space-y-4">
                                {['EnergyForecast-SDK', 'GridSync-Core', 'Telemetry-Tools'].map(lib => (
                                    <div key={lib} className="p-5 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between group cursor-pointer hover:bg-white/10 transition-all">
                                        <span className="font-bold text-slate-300">{lib}</span>
                                        <ArrowRight size={16} className="text-indigo-400 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-24 relative z-10 border-t border-slate-100/50 bg-white/20 backdrop-blur-sm">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="flex flex-col lg:flex-row justify-between items-center space-y-12 lg:space-y-0">
                        <div className="flex items-center space-x-4">
                            <Zap className="text-indigo-600" size={32} />
                            <span className="text-2xl font-black tracking-tighter">ENERGY AI</span>
                        </div>
                        <div className="flex space-x-16 text-xs font-black text-slate-400 uppercase tracking-[0.3em]">
                            {['Integrations', 'Security', 'Engineering', 'Status'].map(link => (
                                <a key={link} href="#" className="hover:text-indigo-600 transition-colors uppercase">{link}</a>
                            ))}
                        </div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">© 2026 Advanced Energy Systems.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
