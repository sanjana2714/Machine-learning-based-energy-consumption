import React, { useEffect, useState } from 'react';
import { fetchHistorical } from '../api';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const Analytics = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeRange, setActiveRange] = useState('1Y');

    const rangeToLimit = {
        '24H': 24,
        '7D': 7,
        '1M': 30,
        '1Y': 365
    };

    useEffect(() => {
        setLoading(true);
        setError(null);
        fetchHistorical(rangeToLimit[activeRange]).then(res => {
            if (res && res.length > 0) {
                setData(res);
            } else {
                setError("No telemetry data received from grid.");
            }
            setLoading(false);
        }).catch(err => {
            console.error("Telemetry Sync Error:", err);
            setError("Failed to synchronize with grid telemetry.");
            setLoading(false);
        });
    }, [activeRange]);

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[500px] space-y-6">
            <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
            <div className="text-center">
                <p className="text-slate-900 font-black uppercase tracking-[0.3em] text-xs">Synchronizing Grid Data</p>
                <p className="text-slate-400 text-[10px] mt-1 font-bold">Establishing connection with regional telemetry gates...</p>
            </div>
        </div>
    );

    if (error) return (
        <div className="flex flex-col items-center justify-center min-h-[500px] py-12 px-6">
            <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-2xl shadow-slate-200/40 text-center space-y-6 max-w-lg animate-in zoom-in duration-500">
                <div className="w-20 h-20 bg-rose-50 rounded-[2.5rem] flex items-center justify-center mx-auto border border-rose-100">
                    <span className="text-rose-500 font-black text-4xl">!</span>
                </div>
                <div className="space-y-2">
                    <h3 className="text-2xl font-black text-slate-900 tracking-tight">Sync Interrupt</h3>
                    <p className="text-slate-500 font-medium">{error}</p>
                </div>
                <button
                    onClick={() => window.location.reload()}
                    className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95"
                >
                    Retry Handshake
                </button>
            </div>
        </div>
    );

    if (!data.length) return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="p-16 text-center bg-white/50 backdrop-blur-md rounded-[4rem] border border-slate-100 shadow-xl max-w-md">
                <p className="text-slate-400 font-black uppercase tracking-widest text-xs mb-4">Telemetry Gap</p>
                <p className="text-slate-500 font-bold italic leading-relaxed">No regional telemetry found for the current observation period. Please verify grid availability.</p>
            </div>
        </div>
    );

    const lineData = {
        labels: data.map(d => d.timestamp),
        datasets: [{
            label: 'Grid Demand',
            data: data.map(d => d.energy_consumption),
            borderColor: '#6366f1',
            borderWidth: 3,
            pointRadius: 0,
            pointHoverRadius: 6,
            pointHoverBackgroundColor: '#6366f1',
            pointHoverBorderColor: '#fff',
            pointHoverBorderWidth: 3,
            backgroundColor: (context) => {
                const ctx = context.chart.ctx;
                const gradient = ctx.createLinearGradient(0, 0, 0, 400);
                gradient.addColorStop(0, 'rgba(99, 102, 241, 0.2)');
                gradient.addColorStop(1, 'rgba(99, 102, 241, 0)');
                return gradient;
            },
            fill: true,
            tension: 0.4,
        }]
    };

    const weatherData = {
        labels: data.map(d => d.timestamp).slice(-15),
        datasets: [
            {
                label: 'Temperature',
                data: data.map(d => d.temperature).slice(-15),
                backgroundColor: '#f97316',
                borderRadius: 12,
                barThickness: 12,
            }
        ]
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: '#0f172a',
                titleFont: { family: 'Outfit', size: 12, weight: 'bold' },
                bodyFont: { family: 'Plus Jakarta Sans', size: 12 },
                padding: 12,
                cornerRadius: 12,
                displayColors: false
            }
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: { font: { family: 'Plus Jakarta Sans', weight: 'bold', size: 10 }, color: '#94a3b8' }
            },
            y: {
                grid: { color: '#f1f5f9', drawBorder: false },
                ticks: { font: { family: 'Plus Jakarta Sans', weight: 'bold', size: 10 }, color: '#94a3b8' }
            }
        }
    };

    return (
        <div className="max-w-6xl mx-auto space-y-10 py-8 animate-in fade-in slide-in-from-bottom-6 duration-1000">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                    <h2 className="text-5xl font-black text-slate-900 tracking-tight">System Analytics</h2>
                    <p className="text-lg text-slate-500 font-medium tracking-tight">Surveillance of Andhra Pradesh regional grid harmonics.</p>
                </div>
                <div className="flex bg-white/50 backdrop-blur-md p-1.5 rounded-2xl border border-slate-100 shadow-sm">
                    {['24H', '7D', '1M', '1Y'].map(t => (
                        <button
                            key={t}
                            onClick={() => setActiveRange(t)}
                            className={`px-5 py-2 rounded-xl text-xs font-black transition-all ${activeRange === t ? 'bg-white shadow-md text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            {t}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/40">
                    <div className="flex items-center justify-between mb-10">
                        <h3 className="text-xl font-black text-slate-900 tracking-tight">Load Trajectory</h3>
                        <div className="flex items-center space-x-2">
                            <div className="w-2.5 h-2.5 bg-indigo-500 rounded-full"></div>
                            <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Energy Consumption (GWh)</span>
                        </div>
                    </div>
                    <div className="h-[400px]">
                        <Line data={lineData} options={chartOptions} />
                    </div>
                </div>

                <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/40 flex flex-col">
                    <h3 className="text-xl font-black text-slate-900 tracking-tight mb-4">Meteorological Sync</h3>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-10">Last 15 Intervals</p>
                    <div className="flex-1 h-[300px]">
                        <Bar data={weatherData} options={chartOptions} />
                    </div>
                    <div className="mt-8 pt-8 border-t border-slate-50">
                        <p className="text-[11px] text-slate-400 font-bold leading-relaxed italic">
                            High correlation observed between thermal variance and peak load oscillations.
                        </p>
                    </div>
                </div>
            </div>

            <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-2xl shadow-slate-200/40">
                <div className="flex items-center justify-between mb-12">
                    <h3 className="text-2xl font-black text-slate-900 tracking-tight">Intelligence Metrics</h3>
                    <button className="text-[11px] font-black text-indigo-600 bg-indigo-50 px-5 py-2.5 rounded-2xl uppercase tracking-[0.2em] border border-indigo-100 shadow-sm hover:scale-105 transition-all">
                        Synthesize Report
                    </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { label: 'Mean Intensity', value: '240.5', unit: 'GWh', delta: '+1.2%', trend: 'up' },
                        { label: 'Saturation Peak', value: '298.2', unit: 'GWh', delta: '-0.8%', trend: 'down' },
                        { label: 'Inference Confidence', value: '94.2', unit: '%', delta: 'STABLE', trend: 'neutral' },
                        { label: 'Offset Capacity', value: '1.2k', unit: 'Tons', delta: '+5.4k', trend: 'up' }
                    ].map((stat, i) => (
                        <div key={i} className="group p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:bg-white hover:border-indigo-100 transition-all duration-500">
                            <span className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] block mb-4">{stat.label}</span>
                            <div className="flex items-baseline space-x-2">
                                <p className="text-4xl font-black text-slate-900 tracking-tighter">{stat.value}</p>
                                <span className="text-sm font-bold text-slate-400">{stat.unit}</span>
                            </div>
                            <div className="mt-6 flex items-center space-x-2">
                                <span className={`text-[10px] font-black px-2.5 py-1 rounded-lg ${stat.trend === 'up' ? 'text-emerald-600 bg-emerald-50' :
                                    stat.trend === 'down' ? 'text-rose-600 bg-rose-50' :
                                        'text-indigo-600 bg-indigo-50'
                                    } uppercase tracking-widest`}>
                                    {stat.delta}
                                </span>
                                <span className="text-[10px] font-bold text-slate-400">vs Prev Period</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Analytics;
