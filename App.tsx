
import React, { useState, useEffect } from 'react';
import { Camera, LayoutDashboard, Library, Leaf, Settings, Bell, Search, User, Cloud, Map, ChevronRight } from 'lucide-react';
import Scanner from './components/Scanner';
import AnalysisView from './components/AnalysisView';
import Dashboard from './components/Dashboard';
import EnvironmentMonitor from './components/EnvironmentMonitor';
import NotificationCenter from './components/NotificationCenter';
import { AppTab, PlantAnalysis, ScanHistory, FarmerNotification } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.SCANNER);
  const [currentAnalysis, setCurrentAnalysis] = useState<{analysis: PlantAnalysis, image: string} | null>(null);
  const [history, setHistory] = useState<ScanHistory[]>([]);
  const [notifications, setNotifications] = useState<FarmerNotification[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const addNotification = (title: string, message: string, type: FarmerNotification['type']) => {
    const newNotif: FarmerNotification = {
      id: crypto.randomUUID(),
      title,
      message,
      type,
      timestamp: Date.now(),
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const handleAnalysisComplete = (analysis: PlantAnalysis, image: string) => {
    setCurrentAnalysis({ analysis, image });
    setHistory(prev => [{
      id: crypto.randomUUID(),
      timestamp: Date.now(),
      image,
      analysis
    }, ...prev]);

    // Generate smart notifications based on AI results
    if (analysis.status !== 'Healthy') {
      const type = analysis.severity === 'Critical' || analysis.severity === 'High' ? 'critical' : 'warning';
      addNotification(
        `${analysis.status} Detected: ${analysis.species}`,
        `AI found patterns of ${analysis.diseaseName || 'stress'}. Severity: ${analysis.severity}. Check Roadmap.`,
        type
      );
    } else {
      addNotification(
        `Healthy Cultivar Confirmed`,
        `Scan of ${analysis.species} completed. Plant vitals are within optimal range.`,
        'success'
      );
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  return (
    <div className="min-h-screen bg-[#FAFBFC] flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <nav className="hidden md:flex w-24 lg:w-72 bg-white border-r border-slate-100 flex-col py-10 px-6 fixed h-full z-50">
        <div className="flex items-center space-x-4 px-2 mb-16">
          <div className="p-3 bg-emerald-600 rounded-[1.25rem] text-white shadow-lg shadow-emerald-600/20">
            <Leaf className="w-7 h-7" />
          </div>
          <div className="hidden lg:block">
            <h1 className="text-2xl font-outfit font-black text-slate-900 tracking-tight leading-none">FloraGuard</h1>
            <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Bio-AI Engine</span>
          </div>
        </div>

        <div className="space-y-3 flex-1">
          <button 
            onClick={() => { setActiveTab(AppTab.SCANNER); setCurrentAnalysis(null); }}
            className={`w-full flex items-center lg:space-x-4 p-4 rounded-2xl transition-all group ${
              activeTab === AppTab.SCANNER ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-600/30' : 'text-slate-400 hover:bg-slate-50'
            }`}
          >
            <Camera className="w-6 h-6 group-hover:scale-110 transition-transform" />
            <span className="font-bold hidden lg:block">Leaf Scanner</span>
          </button>
          
          <button 
            onClick={() => setActiveTab(AppTab.DASHBOARD)}
            className={`w-full flex items-center lg:space-x-4 p-4 rounded-2xl transition-all group ${
              activeTab === AppTab.DASHBOARD ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-600/30' : 'text-slate-400 hover:bg-slate-50'
            }`}
          >
            <LayoutDashboard className="w-6 h-6 group-hover:scale-110 transition-transform" />
            <span className="font-bold hidden lg:block">Farm Health</span>
          </button>

          <button 
            onClick={() => setActiveTab(AppTab.ENVIRONMENT)}
            className={`w-full flex items-center lg:space-x-4 p-4 rounded-2xl transition-all group ${
              activeTab === AppTab.ENVIRONMENT ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-600/30' : 'text-slate-400 hover:bg-slate-50'
            }`}
          >
            <Cloud className="w-6 h-6 group-hover:scale-110 transition-transform" />
            <span className="font-bold hidden lg:block">Environment</span>
          </button>

          <button 
            onClick={() => setActiveTab(AppTab.ENCYCLOPEDIA)}
            className={`w-full flex items-center lg:space-x-4 p-4 rounded-2xl transition-all group ${
              activeTab === AppTab.ENCYCLOPEDIA ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-600/30' : 'text-slate-400 hover:bg-slate-50'
            }`}
          >
            <Library className="w-6 h-6 group-hover:scale-110 transition-transform" />
            <span className="font-bold hidden lg:block">Botanical Library</span>
          </button>
        </div>

        <div className="space-y-4 pt-8 border-t border-slate-50">
          <div className="p-5 lg:bg-slate-50 rounded-3xl border border-slate-100/50 flex items-center gap-4">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600 shadow-inner font-bold">JD</div>
            <div className="hidden lg:block overflow-hidden">
              <p className="text-xs font-black text-slate-900 truncate">John Doe</p>
              <p className="text-[10px] text-emerald-600 font-bold">Premium Farmer</p>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <main className="flex-1 md:ml-24 lg:ml-72 p-6 md:p-10 pb-32">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h2 className="text-3xl font-outfit font-black text-slate-900 tracking-tight">
              {activeTab === AppTab.SCANNER ? 'Smart Diagnosis' : 
               activeTab === AppTab.DASHBOARD ? 'Farm Insights' : 
               activeTab === AppTab.ENVIRONMENT ? 'Environmental Monitor' : 'Plant Library'}
            </h2>
            <p className="text-slate-500 font-medium">Real-time precision farming assistant</p>
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-80 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
              <input 
                type="text" 
                placeholder="Search patterns..." 
                className="w-full bg-white border border-slate-100 rounded-2xl pl-11 pr-4 py-3 text-sm font-medium focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/50 outline-none transition-all shadow-sm" 
              />
            </div>
            <button 
              onClick={() => setShowNotifications(true)}
              className="relative p-3.5 bg-white border border-slate-100 rounded-2xl text-slate-500 hover:text-emerald-600 transition-all shadow-sm group"
            >
              <Bell className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-black flex items-center justify-center rounded-full border-2 border-white animate-bounce">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>
        </header>

        {activeTab === AppTab.SCANNER && (
          currentAnalysis ? (
            <AnalysisView 
              analysis={currentAnalysis.analysis} 
              image={currentAnalysis.image}
              onReset={() => setCurrentAnalysis(null)} 
            />
          ) : (
            <div className="max-w-5xl mx-auto space-y-10">
              <div className="bg-emerald-900 text-white rounded-[2.5rem] p-12 relative overflow-hidden shadow-2xl">
                <div className="relative z-10 max-w-xl">
                  <div className="flex items-center space-x-2 text-emerald-400 font-black text-xs uppercase tracking-widest mb-4">
                    <Map className="w-4 h-4" />
                    <span>Multi-Layer Precision Scan</span>
                  </div>
                  <h2 className="text-4xl font-outfit font-black mb-6 tracking-tight leading-tight">Identify Diseases, Fix Soil, Optimize Yield.</h2>
                  <p className="text-emerald-100/70 text-lg mb-8">Point your camera at a single leaf. Our AI detects pathogens, estimates soil deficiencies, and checks local weather patterns simultaneously.</p>
                  <div className="inline-flex items-center space-x-6 px-6 py-3 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20">
                     <div className="flex flex-col">
                       <span className="text-[10px] font-black text-emerald-300 uppercase">Detection Speed</span>
                       <span className="text-lg font-black">~1.2s</span>
                     </div>
                     <div className="w-px h-8 bg-white/20"></div>
                     <div className="flex flex-col">
                       <span className="text-[10px] font-black text-emerald-300 uppercase">Confidence</span>
                       <span className="text-lg font-black">98.4%</span>
                     </div>
                  </div>
                </div>
                <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none translate-x-12 translate-y-12 scale-125">
                   <Leaf className="w-96 h-96 rotate-12" />
                </div>
              </div>
              <Scanner onAnalysisComplete={handleAnalysisComplete} />
            </div>
          )
        )}

        {activeTab === AppTab.DASHBOARD && <Dashboard history={history} />}

        {activeTab === AppTab.ENVIRONMENT && (
          <EnvironmentMonitor history={history} onStartScan={() => setActiveTab(AppTab.SCANNER)} />
        )}

        {activeTab === AppTab.ENCYCLOPEDIA && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="bg-white rounded-[2rem] overflow-hidden shadow-md border border-slate-100 group cursor-pointer hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                <div className="h-56 overflow-hidden bg-slate-100 relative">
                  <img src={`https://picsum.photos/seed/${i + 70}/800/600`} alt="Botany" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  <div className="absolute bottom-4 left-6 text-white font-black font-outfit uppercase tracking-widest text-xs">Pest Profile {i}</div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-black text-slate-800 mb-3 font-outfit tracking-tight">Fusarium Wilt: Root Management</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">In-depth guide on identifying fungal structures in early growth phases.</p>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Guide Archive</span>
                    <button className="text-emerald-600 font-black text-xs flex items-center group-hover:gap-2 transition-all">
                      Read Guide <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Notification Center */}
      {showNotifications && (
        <NotificationCenter 
          notifications={notifications}
          onClose={() => setShowNotifications(false)}
          onClearAll={clearNotifications}
          onMarkAsRead={markAsRead}
        />
      )}

      {/* Mobile Tab Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-100 px-8 py-5 flex justify-between items-center z-[100] shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
        <button onClick={() => { setActiveTab(AppTab.SCANNER); setCurrentAnalysis(null); }} className={`p-2 transition-all ${activeTab === AppTab.SCANNER ? 'text-emerald-600' : 'text-slate-300'}`}>
          <Camera className="w-8 h-8" />
        </button>
        <button onClick={() => setActiveTab(AppTab.DASHBOARD)} className={`p-2 transition-all ${activeTab === AppTab.DASHBOARD ? 'text-emerald-600' : 'text-slate-300'}`}>
          <LayoutDashboard className="w-8 h-8" />
        </button>
        <button onClick={() => setActiveTab(AppTab.ENVIRONMENT)} className={`p-2 transition-all ${activeTab === AppTab.ENVIRONMENT ? 'text-emerald-600' : 'text-slate-300'}`}>
          <Cloud className="w-8 h-8" />
        </button>
        <button onClick={() => setActiveTab(AppTab.ENCYCLOPEDIA)} className={`p-2 transition-all ${activeTab === AppTab.ENCYCLOPEDIA ? 'text-emerald-600' : 'text-slate-300'}`}>
          <Library className="w-8 h-8" />
        </button>
      </div>
    </div>
  );
};

export default App;
