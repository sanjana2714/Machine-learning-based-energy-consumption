import React, { useEffect, useState } from 'react';
import { fetchForecast } from '../api';
import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';
import { ChevronRight, Cpu } from 'lucide-react';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const Forecasting = ({ setActivePage }) => {
    const [modelType, setModelType] = useState('lr');
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    const models = [
        { id: 'lr', name: 'Linear Regression', accuracy: '92.4', color: 'bg-indigo-600' },
        { id: 'rf', name: 'Random Forest', accuracy: '90.7', color: 'bg-blue-600' },
        { id: 'xgboost', name: 'XGBoost', accuracy: '89.0', color: 'bg-indigo-400' },
        { id: 'mlp', name: 'Neural Network', accuracy: '91.4', color: 'bg-slate-900' }
    ];

    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        setError(null);
        fetchForecast(modelType)
            .then(res => {
                if (res && res.length > 0) {
                    setData(res);
                } else {
                    setError("No data received from engine.");
                }
                setLoading(false);
            })
            .catch(err => {
                console.error("Inference Error:", err);
                setError("Failed to connect to simulation engine.");
                setLoading(false);
            });
    }, [modelType]);

    const chartData = {
        labels: data.map(d => d.timestamp),
        datasets: [
            {
                label: 'Telemetry (Actual)',
                data: data.map(d => d.energy_consumption),
                borderColor: '#cbd5e1',
                borderWidth: 2,
                pointRadius: 0,
                borderDash: [6, 4],
                tension: 0.3,
            },
            {
                label: 'Inference (Predicted)',
                data: data.map(d => d.predicted),
                borderColor: '#6366f1',
                borderWidth: 3,
                pointRadius: 0,
                backgroundColor: (context) => {
                    const ctx = context.chart.ctx;
                    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
                    gradient.addColorStop(0, 'rgba(99, 102, 241, 0.15)');
                    gradient.addColorStop(1, 'rgba(99, 102, 241, 0)');
                    return gradient;
                },
                fill: true,
                tension: 0.3,
            }
        ]
    };

    return (
        <div className="max-w-6xl mx-auto space-y-12 py-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="space-y-3">
                <h2 className="text-5xl font-black text-slate-900 tracking-tight">Predictive Modelling</h2>
                <p className="text-xl text-slate-500 font-medium tracking-tight">Validation of deep learning synthesis against regional grid telemetry.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {models.map(m => (
                    <button
                        key={m.id}
                        onClick={() => setModelType(m.id)}
                        className={`group relative p-8 rounded-[3rem] border transition-all duration-500 flex flex-col items-start ${modelType === m.id
                            ? 'bg-white border-indigo-100 shadow-2xl shadow-indigo-200/50 scale-[1.02]'
                            : 'bg-white/50 border-slate-100 hover:border-slate-200 shadow-sm hover:scale-[1.02]'
                            }`}
                    >
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 ${modelType === m.id ? m.color + ' shadow-lg ' + m.color + '/40' : 'bg-slate-100'}`}>
                            <Cpu className={modelType === m.id ? 'text-white' : 'text-slate-400'} size={24} />
                        </div>
                        <span className={`text-[10px] font-black uppercase tracking-[0.2em] mb-1 ${modelType === m.id ? 'text-indigo-600' : 'text-slate-400'}`}>{m.accuracy}% Precision</span>
                        <span className="text-lg font-black text-slate-900 tracking-tight leading-none mt-1">{m.name}</span>
                        {modelType === m.id && (
                            <div className="absolute top-6 right-8">
                                <span className="flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-indigo-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                                </span>
                            </div>
                        )}
                    </button>
                ))}
            </div>

            <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-2xl shadow-slate-200/40">
                <div className="flex items-center justify-between mb-12">
                    <h3 className="text-2xl font-black text-slate-900 tracking-tight">Inference Mapping</h3>
                    <div className="flex items-center space-x-8 bg-slate-50 px-8 py-3 rounded-2xl border border-slate-100">
                        <div className="flex items-center space-x-3">
                            <div className="w-3 h-0.5 bg-slate-300 border-t-2 border-dashed border-slate-400"></div>
                            <span className="text-[11px] font-black text-slate-500 uppercase tracking-widest">Ground Truth</span>
                        </div>
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-1 bg-indigo-500 rounded-full"></div>
                            <span className="text-[11px] font-black text-slate-500 uppercase tracking-widest">Model Synthesis</span>
                        </div>
                    </div>
                </div>

                <div className="h-[500px] flex flex-col items-center justify-center">
                    {loading ? (
                        <div className="space-y-4 flex flex-col items-center">
                            <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Synthesizing Validation Matrix...</p>
                        </div>
                    ) : error ? (
                        <div className="bg-rose-50 p-8 rounded-[2.5rem] border border-rose-100 text-center space-y-4 max-w-md">
                            <div className="w-12 h-12 bg-rose-100 rounded-2xl flex items-center justify-center mx-auto">
                                <span className="text-rose-600 font-black text-xl">!</span>
                            </div>
                            <p className="text-rose-900 font-black tracking-tight">{error}</p>
                            <button
                                onClick={() => setModelType(modelType)}
                                className="text-[10px] font-black uppercase tracking-widest text-rose-500 hover:text-rose-600 transition-colors"
                            >
                                Retry Connection
                            </button>
                        </div>
                    ) : (
                        <Line data={chartData} options={{
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                                legend: { display: false },
                                tooltip: {
                                    backgroundColor: '#0f172a',
                                    padding: 16,
                                    titleFont: { family: 'Outfit', size: 14, weight: 'bold' },
                                    cornerRadius: 16,
                                    displayColors: false
                                }
                            },
                            scales: {
                                x: { grid: { display: false }, ticks: { font: { family: 'Plus Jakarta Sans', weight: 'bold', size: 10 }, color: '#94a3b8' } },
                                y: { grid: { color: '#f1f5f9', drawBorder: false }, ticks: { font: { family: 'Plus Jakarta Sans', weight: 'bold', size: 10 }, color: '#94a3b8' } }
                            }
                        }} />
                    )}
                </div>
            </div>

            <div className="relative overflow-hidden rounded-[3.5rem] bg-slate-900 p-12 group transition-all duration-700 hover:shadow-2xl hover:shadow-indigo-500/20">
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-600/20 rounded-full blur-[100px] -mr-48 -mt-48"></div>
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
                    <div className="max-w-xl">
                        <h4 className="text-3xl font-black text-white tracking-tight mb-4">Run Live Simulation</h4>
                        <p className="text-lg text-slate-400 font-medium">
                            Inject synthetic weather parameters into the {models.find(m => m.id === modelType).name} engine to observe real-time load oscillations.
                        </p>
                    </div>
                    <button
                        onClick={() => setActivePage('interactive')}
                        className="group bg-indigo-600 hover:bg-indigo-500 px-12 py-6 rounded-[2rem] text-white font-black text-xl transition-all shadow-2xl shadow-indigo-500/40 flex items-center space-x-4 active:scale-95"
                    >
                        <span>Start Estimator</span>
                        <ChevronRight size={24} className="group-hover:translate-x-2 transition-transform" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Forecasting;
