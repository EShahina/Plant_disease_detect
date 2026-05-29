import React from 'react';
import { 
  Cloud, Droplets, Thermometer, Beaker, MapPin, 
  AlertCircle, Zap, ArrowRight, Wind, Sun 
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, Legend 
} from 'recharts';
import { ScanHistory } from '../types';

interface EnvironmentMonitorProps {
  history: ScanHistory[];
  onStartScan: () => void;
}

const EnvironmentMonitor: React.FC<EnvironmentMonitorProps> = ({ history, onStartScan }) => {
  const latestScan = history.length > 0 ? history[0] : null;

  if (!latestScan) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-6 bg-white rounded-[3rem] border-2 border-dashed border-slate-200 text-center space-y-6">
        <div className="p-6 bg-emerald-50 rounded-full text-emerald-600 animate-pulse">
          <MapPin className="w-12 h-12" />
        </div>
        <div className="max-w-md">
          <h3 className="text-2xl font-black font-outfit text-slate-900">Environmental Data Unavailable</h3>
          <p className="text-slate-500 mt-2">To generate a localized weather and soil microbiome profile, please perform an AI scan of your crops.</p>
        </div>
        <button 
          onClick={onStartScan}
          className="px-8 py-4 bg-emerald-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-600/20 active:scale-95 flex items-center space-x-2"
        >
          <span>Initial Sync Scan</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  const { weatherContext, soilContext, environmentalFactors } = latestScan.analysis;

  // Helper to map nutrient strings to numbers for visualization
  const mapNutrientToValue = (val: string) => {
    const v = val.toLowerCase();
    if (v.includes('low') || v.includes('deficient')) return 25;
    if (v.includes('moderate') || v.includes('medium') || v.includes('average')) return 50;
    if (v.includes('high') || v.includes('excessive')) return 90;
    if (v.includes('optimal') || v.includes('good')) return 75;
    return 40; 
  };

  // Prepare chart data from history (limit to last 10, chronological order)
  const chartData = [...history]
    .slice(0, 10)
    .reverse()
    .map(scan => ({
      time: new Date(scan.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      Nitrogen: mapNutrientToValue(scan.analysis.soilContext.nitrogen),
      Phosphorus: mapNutrientToValue(scan.analysis.soilContext.phosphorus),
      Potassium: mapNutrientToValue(scan.analysis.soilContext.potassium),
      raw: {
        N: scan.analysis.soilContext.nitrogen,
        P: scan.analysis.soilContext.phosphorus,
        K: scan.analysis.soilContext.potassium
      }
    }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-slate-100 shadow-xl rounded-2xl">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 border-b pb-1">{label}</p>
          <div className="space-y-1.5">
            {payload.map((entry: any, index: number) => (
              <div key={index} className="flex items-center justify-between space-x-4">
                <span className="text-xs font-bold text-slate-600" style={{ color: entry.color }}>{entry.name}:</span>
                <span className="text-xs font-black text-slate-900">{entry.payload.raw[entry.name === 'Nitrogen' ? 'N' : entry.name === 'Phosphorus' ? 'P' : 'K']}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Top Banner: Local Outlook */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-20">
          <Cloud className="w-48 h-48 -mr-12 -mt-12" />
        </div>
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <div className="inline-flex items-center space-x-2 bg-white/20 px-4 py-1.5 rounded-full backdrop-blur-md border border-white/10">
              <Sun className="w-4 h-4 text-amber-300" />
              <span className="text-xs font-black uppercase tracking-widest">{weatherContext.condition}</span>
            </div>
            <h2 className="text-5xl font-outfit font-black tracking-tighter">{weatherContext.temp}</h2>
            <p className="text-blue-100 text-lg font-medium max-w-sm">
              Current atmospheric impact: <span className="text-white font-bold">{weatherContext.impact}</span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/10">
              <Droplets className="w-6 h-6 text-blue-300 mb-2" />
              <p className="text-[10px] font-black text-blue-200 uppercase tracking-widest">Humidity</p>
              <p className="text-2xl font-black">{weatherContext.humidity}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/10">
              <Wind className="w-6 h-6 text-indigo-300 mb-2" />
              <p className="text-[10px] font-black text-indigo-200 uppercase tracking-widest">Risk Factor</p>
              <p className="text-2xl font-black">{environmentalFactors.spreadRisk.split(' ')[0]}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Soil Dashboard with Line Chart */}
        <div className="lg:col-span-8 bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-4 bg-amber-50 text-amber-700 rounded-2xl shadow-inner"><Beaker className="w-8 h-8" /></div>
              <div>
                <h3 className="text-2xl font-black font-outfit text-slate-900">Soil Nutrient Trends</h3>
                <p className="text-slate-400 text-sm font-medium">Inferred Concentration (N-P-K) over recent scans</p>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-black text-slate-400 uppercase mb-1">Current pH</span>
              <span className="text-2xl font-black text-emerald-600">{soilContext.ph}</span>
            </div>
          </div>

          <div className="h-[350px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="time" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }} 
                />
                <YAxis 
                  domain={[0, 100]} 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 10 }} 
                  hide={true}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  verticalAlign="top" 
                  align="right" 
                  iconType="circle"
                  wrapperStyle={{ paddingBottom: '20px', fontSize: '12px', fontWeight: '800' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="Nitrogen" 
                  stroke="#f59e0b" 
                  strokeWidth={4} 
                  dot={{ fill: '#f59e0b', r: 4, strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                  animationDuration={1500}
                />
                <Line 
                  type="monotone" 
                  dataKey="Phosphorus" 
                  stroke="#10b981" 
                  strokeWidth={4} 
                  dot={{ fill: '#10b981', r: 4, strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                  animationDuration={1500}
                />
                <Line 
                  type="monotone" 
                  dataKey="Potassium" 
                  stroke="#f43f5e" 
                  strokeWidth={4} 
                  dot={{ fill: '#f43f5e', r: 4, strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                  animationDuration={1500}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="p-8 bg-amber-50 rounded-[2rem] border border-amber-100/50 flex items-start space-x-4">
            <AlertCircle className="w-6 h-6 text-amber-600 shrink-0 mt-1" />
            <div className="space-y-2">
              <h5 className="font-black text-amber-900 uppercase text-[10px] tracking-[0.2em]">Remediation Strategy</h5>
              <p className="text-amber-800/80 leading-relaxed font-medium">
                {soilContext.recommendation}
              </p>
            </div>
          </div>
        </div>

        {/* Dynamic Risk Factors */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl space-y-6">
            <div className="flex items-center space-x-3">
              <Zap className="w-6 h-6 text-emerald-400" />
              <h4 className="text-xl font-black font-outfit">Vitals Tracking</h4>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/10">
                <span className="text-slate-400 font-bold">Soil Moisture</span>
                <span className="text-emerald-400 font-black">{environmentalFactors.moisture}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/10">
                <span className="text-slate-400 font-bold">Thermal Index</span>
                <span className="text-amber-400 font-black">{environmentalFactors.temperatureRisk}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/10">
                <span className="text-slate-400 font-bold">Pathogen Risk</span>
                <span className="text-rose-400 font-black">{environmentalFactors.spreadRisk}</span>
              </div>
            </div>

            <button 
              onClick={onStartScan}
              className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 rounded-2xl font-black text-sm uppercase tracking-widest transition-all shadow-lg shadow-emerald-600/20 active:scale-95"
            >
              Update Telemetry
            </button>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50">
            <div className="flex items-center space-x-3 mb-4">
              <Thermometer className="w-5 h-5 text-indigo-500" />
              <h4 className="font-black font-outfit text-slate-800">Visual Samples</h4>
            </div>
            <p className="text-slate-500 text-sm mb-6 leading-relaxed font-medium">
              Nutrient maps are correlated with visual leaf spectral data.
            </p>
            <div className="flex -space-x-3">
              {history.slice(0, 5).map((scan, i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 overflow-hidden shadow-sm">
                  <img src={scan.image} className="w-full h-full object-cover" />
                </div>
              ))}
              {history.length > 5 && (
                <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-50 flex items-center justify-center text-[10px] font-black text-slate-400 shadow-sm">
                  +{history.length - 5}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnvironmentMonitor;