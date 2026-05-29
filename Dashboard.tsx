
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';
import { LayoutGrid, AlertTriangle, CheckCircle2, TrendingUp, History, Filter } from 'lucide-react';
import { ScanHistory } from '../types';

interface DashboardProps {
  history: ScanHistory[];
}

const Dashboard: React.FC<DashboardProps> = ({ history }) => {
  const data = [
    { name: 'Mon', healthy: 4000, disease: 2400 },
    { name: 'Tue', healthy: 3000, disease: 1398 },
    { name: 'Wed', healthy: 2000, disease: 9800 },
    { name: 'Thu', healthy: 2780, disease: 3908 },
    { name: 'Fri', healthy: 1890, disease: 4800 },
    { name: 'Sat', healthy: 2390, disease: 3800 },
    { name: 'Sun', healthy: 3490, disease: 4300 },
  ];

  const totalScans = history.length;
  const diseaseRate = history.filter(h => h.analysis.status !== 'Healthy').length;

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Stats Header */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-emerald-100 rounded-2xl text-emerald-600"><LayoutGrid className="w-6 h-6" /></div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Scans</p>
            <p className="text-2xl font-bold text-slate-800">{totalScans}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-amber-100 rounded-2xl text-amber-600"><AlertTriangle className="w-6 h-6" /></div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">At Risk</p>
            <p className="text-2xl font-bold text-slate-800">{diseaseRate}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-blue-100 rounded-2xl text-blue-600"><TrendingUp className="w-6 h-6" /></div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Health Index</p>
            <p className="text-2xl font-bold text-slate-800">84%</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-purple-100 rounded-2xl text-purple-600"><History className="w-6 h-6" /></div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Last Activity</p>
            <p className="text-2xl font-bold text-slate-800">2m ago</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-outfit font-bold text-slate-800">Environmental Stress Tracking</h3>
            <div className="flex space-x-2">
              <button className="px-3 py-1 text-xs font-bold bg-slate-100 text-slate-600 rounded-lg">7D</button>
              <button className="px-3 py-1 text-xs font-bold text-slate-400">30D</button>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorHealthy" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Area type="monotone" dataKey="healthy" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorHealthy)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* History Feed */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-outfit font-bold text-slate-800">Recent Scans</h3>
            <button className="p-2 bg-slate-50 text-slate-400 rounded-xl hover:bg-slate-100"><Filter className="w-4 h-4" /></button>
          </div>
          <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
            {history.length > 0 ? (
              history.map((scan) => (
                <div key={scan.id} className="p-4 rounded-2xl border border-slate-50 hover:bg-slate-50 transition-all flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                    <img src={scan.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h5 className="text-sm font-bold text-slate-800 truncate">{scan.analysis.species}</h5>
                    <p className="text-xs text-slate-400">{new Date(scan.timestamp).toLocaleTimeString()}</p>
                  </div>
                  <div className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase ${
                    scan.analysis.status === 'Healthy' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                  }`}>
                    {scan.analysis.status}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 text-slate-400">
                <LayoutGrid className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>No recent scan activity</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
