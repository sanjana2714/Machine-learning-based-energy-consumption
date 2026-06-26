import React from 'react';
import { LayoutDashboard, LineChart, Cpu, Info } from 'lucide-react';

const Sidebar = ({ activePage, setActivePage, setView }) => {
    const menuItems = [
        { id: 'overview', icon: Info, label: 'Overview' },
        { id: 'eda', icon: LayoutDashboard, label: 'Analytics' },
        { id: 'forecasting', icon: LineChart, label: 'Forecasting' },
        { id: 'interactive', icon: Cpu, label: 'AI Predictor' },
    ];

    return (
        <div className="w-72 glass h-screen sticky top-0 flex flex-col z-50">
            <div
                className="p-8 cursor-pointer group"
                onClick={() => setView('landing')}
            >
                <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200 group-hover:scale-110 transition-transform">
                        <Cpu className="text-white" size={24} />
                    </div>
                    <div>
                        <h1 className="text-lg font-black tracking-tight text-slate-900 leading-none">
                            ENERGY<span className="text-indigo-600">AI</span>
                        </h1>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Smart Analytics</p>
                    </div>
                </div>
            </div>

            <nav className="flex-1 px-4 py-8 space-y-2">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActivePage(item.id)}
                        className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl transition-all duration-300 group ${activePage === item.id
                            ? 'bg-white shadow-xl shadow-indigo-100/50 text-indigo-700 border border-slate-100'
                            : 'text-slate-500 hover:bg-white/50 hover:text-slate-900'
                            }`}
                    >
                        <div className="flex items-center space-x-4">
                            <item.icon size={20} className={`${activePage === item.id ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                            <span className="font-bold text-sm tracking-tight">{item.label}</span>
                        </div>
                        {activePage === item.id && (
                            <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></div>
                        )}
                    </button>
                ))}
            </nav>

            <div className="p-6">
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-3xl border border-slate-700 shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full -mr-12 -mt-12 transition-all group-hover:bg-indigo-500/20"></div>
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-3">Grid Status</p>
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-white tracking-tight">System Live</span>
                        <div className="flex items-center space-x-2">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
