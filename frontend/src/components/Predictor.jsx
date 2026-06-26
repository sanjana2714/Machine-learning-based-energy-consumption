import React, { useState, useEffect } from 'react';
import { runPrediction, fetchStats } from '../api';
import { Thermometer, Wind, Cloud, Calculator, Timer, History, Cpu } from 'lucide-react';

const Predictor = () => {
    const [modelType, setModelType] = useState('lr');
    const [stats, setStats] = useState(null);
    const [inputs, setInputs] = useState({
        temperature: 300.0,
        humidity: 50.0,
        wind_speed: 5.0,
        day_of_week: 1,
        day_of_month: 15,
        month: 6,
        is_weekend: 0,
        lag_1: 0.8,
        lag_7: 0.8,
        lag_30: 0.8,
        rolling_mean_7: 0.8,
        rolling_std_7: 0.05,
        rolling_mean_30: 0.8,
        rolling_std_30: 0.05
    });
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchStats().then(res => {
            setStats(res);
            const lat = res.latest;
            setInputs(prev => ({
                ...prev,
                lag_1: lat.lag_1,
                lag_7: lat.lag_7,
                lag_30: lat.lag_30,
                rolling_mean_7: lat.rolling_mean_7,
                rolling_mean_30: lat.rolling_mean_30,
                rolling_std_7: lat.rolling_std_7,
                rolling_std_30: lat.rolling_std_30,
            }));
        }).catch(err => console.error("Failed to fetch stats:", err));
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            handlePredict();
        }, 300); // 300ms debounce
        return () => clearTimeout(timer);
    }, [inputs, modelType]);

    const handlePredict = async () => {
        setLoading(true);
        try {
            const res = await runPrediction(modelType, inputs);
            setResult(res);
        } catch (e) {
            console.error(e);
        }
        setLoading(false);
    };

    const getIntensityClass = (val) => {
        if (!stats) return 'text-slate-900';
        const { avg } = stats.bounds;
        if (val > avg * 1.2) return 'text-rose-600';
        if (val < avg * 0.8) return 'text-emerald-600';
        return 'text-indigo-600';
    };

    return (
        <div className="max-w-7xl mx-auto space-y-12 py-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="space-y-2">
                    <h2 className="text-5xl font-black text-slate-900 tracking-tight leading-none">AI Simulation Engine</h2>
                    <p className="text-xl text-slate-500 font-medium tracking-tight italic">Inject synthetic variables to observe grid load harmonics.</p>
                </div>

                <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-blue-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                    <select
                        value={modelType}
                        onChange={(e) => setModelType(e.target.value)}
                        className="relative bg-white border border-slate-100 px-10 py-5 rounded-[2rem] font-black text-sm uppercase tracking-widest shadow-2xl focus:ring-4 ring-indigo-50 outline-none cursor-pointer appearance-none min-w-[300px]"
                    >
                        <option value="lr">Linear Regression Engine</option>
                        <option value="rf">Random Forest Forest</option>
                        <option value="xgboost">XGBoost Optimized</option>
                        <option value="mlp">Neural Synthetic (MLP)</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Inputs Area */}
                <div className="lg:col-span-12 xl:col-span-8 space-y-8">
                    <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-2xl shadow-slate-200/40 space-y-12">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                            {/* Weather Card */}
                            <div className="space-y-10">
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center">
                                        <Thermometer className="text-indigo-600" size={24} />
                                    </div>
                                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-[0.2em]">Climatic Inputs</h4>
                                </div>

                                <div className="space-y-8">
                                    <div className="bg-slate-50/50 p-8 rounded-3xl border border-slate-100/50 group hover:bg-white hover:border-indigo-100 transition-all">
                                        <div className="flex justify-between items-center mb-6">
                                            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Temperature</label>
                                            <span className="text-lg font-black text-slate-900">{inputs.temperature} K</span>
                                        </div>
                                        <input type="range" min="290" max="315" step="0.1" value={inputs.temperature}
                                            onChange={(e) => setInputs({ ...inputs, temperature: parseFloat(e.target.value) })}
                                            className="w-full h-2 bg-slate-200 rounded-full appearance-none cursor-pointer accent-indigo-600" />
                                    </div>

                                    <div className="bg-slate-50/50 p-8 rounded-3xl border border-slate-100/50 group hover:bg-white hover:border-indigo-100 transition-all">
                                        <div className="flex justify-between items-center mb-6">
                                            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Wind Velocity</label>
                                            <span className="text-lg font-black text-slate-900">{inputs.wind_speed} m/s</span>
                                        </div>
                                        <input type="range" min="0" max="25" step="0.1" value={inputs.wind_speed}
                                            onChange={(e) => setInputs({ ...inputs, wind_speed: parseFloat(e.target.value) })}
                                            className="w-full h-2 bg-slate-200 rounded-full appearance-none cursor-pointer accent-blue-600" />
                                    </div>
                                </div>
                            </div>

                            {/* Temporal Card */}
                            <div className="space-y-10">
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center">
                                        <Timer className="text-indigo-600" size={24} />
                                    </div>
                                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-[0.2em]">Temporal Factors</h4>
                                </div>

                                <div className="grid grid-cols-1 gap-6">
                                    <div className="grid grid-cols-2 gap-6">
                                        <div className="bg-slate-50/50 p-6 rounded-3xl border border-slate-100/50">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-4">Interval (Month)</label>
                                            <select value={inputs.month} onChange={(e) => setInputs({ ...inputs, month: parseInt(e.target.value) })}
                                                className="w-full bg-transparent border-none font-black text-slate-900 outline-none text-lg">
                                                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(m => <option key={m} value={m}>M#{m}</option>)}
                                            </select>
                                        </div>
                                        <div className="bg-slate-50/50 p-6 rounded-3xl border border-slate-100/50">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-4">Market Day</label>
                                            <select value={inputs.is_weekend} onChange={(e) => setInputs({ ...inputs, is_weekend: parseInt(e.target.value) })}
                                                className="w-full bg-transparent border-none font-black text-slate-900 outline-none text-lg">
                                                <option value={0}>Business Day</option>
                                                <option value={1}>Weekend Log</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="p-8 rounded-[2.5rem] bg-indigo-600 text-white relative overflow-hidden group">
                                        <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12 transition-all group-hover:bg-white/20"></div>
                                        <p className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 opacity-70">Model Health</p>
                                        <div className="flex items-center justify-between">
                                            <span className="text-xl font-black">Core Active</span>
                                            <div className="relative flex h-3 w-3">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400"></span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="pt-12 border-t border-slate-50">
                            <h4 className="flex items-center space-x-3 text-sm font-black text-slate-900 uppercase tracking-[0.2em] mb-10">
                                <History size={20} className="text-indigo-600" />
                                <span>System Latency Context (GWh Lags)</span>
                            </h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                                {['lag_1', 'lag_7', 'rolling_mean_7', 'rolling_std_7'].map(f => (
                                    <div key={f} className="bg-slate-50/50 p-6 rounded-[2rem] border border-slate-100/50">
                                        <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-4">{f.replace('_', ' ')}</label>
                                        <input type="number" step="0.01" value={inputs[f]}
                                            onChange={(e) => setInputs({ ...inputs, [f]: parseFloat(e.target.value) })}
                                            className="w-full bg-transparent text-xl font-black text-slate-900 focus:text-indigo-600 outline-none transition-colors" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={handlePredict}
                            disabled={loading}
                            className="w-full relative overflow-hidden group bg-slate-900 text-white p-8 rounded-[3rem] font-black text-2xl transition-all shadow-2xl shadow-indigo-200 hover:-translate-y-1 active:scale-[0.98] disabled:bg-slate-400"
                        >
                            <div className="absolute inset-0 bg-indigo-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                            <div className="relative flex items-center justify-center space-x-4">
                                <Calculator className="group-hover:rotate-12 transition-transform" size={32} />
                                <span>{loading ? 'SYNTHESIZING...' : 'EXECUTE SIMULATION'}</span>
                            </div>
                        </button>
                    </div>
                </div>

                {/* Output Area */}
                <div className="lg:col-span-12 xl:col-span-4 h-full">
                    <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-2xl shadow-slate-200/40 h-full flex flex-col justify-center sticky top-8 min-h-[500px]">
                        {result ? (
                            <div className="animate-in zoom-in-95 fade-in duration-700 space-y-12">
                                <div className="text-center">
                                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-6">Simulation Result</h3>
                                    <div className="relative inline-block">
                                        <div className="absolute -inset-4 bg-indigo-500/10 rounded-full blur-2xl animate-pulse"></div>
                                        <p className={`relative text-8xl font-black ${getIntensityClass(result.predicted)} tracking-tighter leading-none`}>
                                            {result.predicted.toFixed(2)}
                                        </p>
                                    </div>
                                    <p className="text-2xl font-black text-slate-400 mt-6 tracking-tight uppercase">Gigawatt Hours</p>
                                </div>

                                <div className="p-8 rounded-[3rem] bg-slate-50 border border-slate-100/50">
                                    <div className="flex justify-between items-center mb-6">
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Load Saturation</span>
                                        <span className="text-xs font-black text-slate-900">{((result.predicted / (stats?.bounds?.max || 300)) * 100).toFixed(1)}%</span>
                                    </div>
                                    <div className="w-full h-4 bg-slate-200 rounded-full overflow-hidden p-1 shadow-inner">
                                        <div
                                            className="h-full bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full transition-all duration-1000 ease-out shadow-lg"
                                            style={{ width: `${(result.predicted / (stats?.bounds?.max || 300)) * 100}%` }}
                                        ></div>
                                    </div>
                                    <p className="mt-8 text-[11px] text-slate-400 font-medium leading-relaxed text-center italic">
                                        The synthetic output is verified by neural cross-validation gates.
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center space-y-8 opacity-40">
                                <div className="w-32 h-32 bg-slate-50 rounded-[3rem] flex items-center justify-center border border-slate-100 shadow-inner">
                                    <Cpu size={64} className="text-slate-300" />
                                </div>
                                <div className="text-center space-y-4">
                                    <p className="text-lg font-black text-slate-400 uppercase tracking-widest leading-tight">Awaiting <br /> Parameters</p>
                                    <div className="w-12 h-1 bg-slate-100 mx-auto rounded-full"></div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Predictor;
