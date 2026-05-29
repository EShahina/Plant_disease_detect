
import React, { useState } from 'react';
import { 
  ShieldCheck, Wind, Thermometer, Droplets, Leaf, 
  ChevronRight, Activity, Sprout, ArrowLeft, 
  Share2, Check, CloudRain, Beaker, Map, X, Info, Zap, Droplet
} from 'lucide-react';
import { PlantAnalysis } from '../types';

interface AnalysisViewProps {
  analysis: PlantAnalysis;
  image: string;
  onReset: () => void;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ analysis, image, onReset }) => {
  const [isSharing, setIsSharing] = useState(false);
  const [shared, setShared] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  const getSeverityColor = (sev: string) => {
    switch (sev.toLowerCase()) {
      case 'low': return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      case 'medium': return 'text-amber-600 bg-amber-50 border-amber-100';
      case 'high': return 'text-orange-600 bg-orange-50 border-orange-100';
      case 'critical': return 'text-red-600 bg-red-50 border-red-100';
      default: return 'text-slate-500 bg-slate-50 border-slate-100';
    }
  };

  const handleShare = async () => {
    if (!navigator.share) return;
    setIsSharing(true);
    try {
      const shareText = `FloraGuard AI Analysis\nSpecies: ${analysis.species}\nStatus: ${analysis.status}\nSeverity: ${analysis.severity}\n\n${analysis.description}`;
      await navigator.share({
        title: `FloraGuard AI - ${analysis.species}`,
        text: shareText,
        url: window.location.href
      });
      setShared(true);
      setTimeout(() => setShared(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-1000">
      {/* Regenerative Guide Modal */}
      {showGuide && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden relative animate-in zoom-in-95 duration-300">
            <button 
              onClick={() => setShowGuide(false)}
              className="absolute top-6 right-6 p-2 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-full transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="bg-emerald-600 p-10 text-white relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 opacity-10">
                <Leaf className="w-48 h-48 rotate-12" />
              </div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
                  <Sprout className="w-6 h-6" />
                </div>
                <span className="text-xs font-black uppercase tracking-[0.2em] opacity-80">Regenerative Protocol</span>
              </div>
              <h3 className="text-3xl font-outfit font-black leading-tight">Smart Irrigation & Recovery Guide</h3>
            </div>

            <div className="p-10 space-y-8 max-h-[60vh] overflow-y-auto">
              <section className="space-y-4">
                <div className="flex items-center space-x-3 text-emerald-700">
                  <Info className="w-5 h-5" />
                  <h4 className="font-bold text-lg">AI Vision Recommendation</h4>
                </div>
                <p className="text-slate-600 leading-relaxed font-medium">
                  "{analysis.regenerativePath}"
                </p>
              </section>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 bg-blue-50 rounded-3xl border border-blue-100">
                  <div className="flex items-center space-x-2 text-blue-700 mb-3">
                    <Droplet className="w-5 h-5" />
                    <h5 className="font-black text-xs uppercase tracking-widest">Hydration Logic</h5>
                  </div>
                  <p className="text-xs text-blue-900/70 leading-relaxed">
                    System calibrated to deliver <strong>pulse-irrigation</strong> at 4:00 AM to minimize fungal spread while maintaining microbial pH.
                  </p>
                </div>
                <div className="p-6 bg-amber-50 rounded-3xl border border-amber-100">
                  <div className="flex items-center space-x-2 text-amber-700 mb-3">
                    <Zap className="w-5 h-5" />
                    <h5 className="font-black text-xs uppercase tracking-widest">Soil Rebirth</h5>
                  </div>
                  <p className="text-xs text-amber-900/70 leading-relaxed">
                    Recommended <strong>bio-char integration</strong> and nitrogen-fixing clover cover to combat current {analysis.status.toLowerCase()} patterns.
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <button 
                  onClick={() => setShowGuide(false)}
                  className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-800 transition-all active:scale-95"
                >
                  Confirm Sync with Sensors
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <button 
          onClick={onReset}
          className="group flex items-center space-x-3 text-emerald-800 font-bold hover:text-emerald-600 transition-all bg-emerald-50/50 px-5 py-2.5 rounded-2xl border border-emerald-100"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>New Diagnosis</span>
        </button>

        <button 
          onClick={handleShare}
          disabled={isSharing}
          className={`flex items-center space-x-2 px-6 py-2.5 rounded-2xl font-bold transition-all shadow-lg active:scale-95 ${
            shared ? 'bg-emerald-100 text-emerald-700' : 'bg-emerald-600 text-white hover:bg-emerald-500'
          }`}
        >
          {shared ? <Check className="w-5 h-5" /> : <Share2 className="w-5 h-5" />}
          <span>{shared ? 'Result Shared!' : 'Share Insight'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Result Column */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Summary Card */}
          <div className="bg-white rounded-[2.5rem] p-10 shadow-xl shadow-emerald-900/5 border border-emerald-50 relative overflow-hidden">
            <div className={`absolute top-8 right-8 px-5 py-2 rounded-2xl text-xs font-black uppercase tracking-widest border ${getSeverityColor(analysis.severity)}`}>
              {analysis.severity} SEVERITY
            </div>

            <div className="flex flex-col md:flex-row gap-10">
              <div className="w-full md:w-64 aspect-square rounded-3xl overflow-hidden flex-shrink-0 shadow-2xl border-4 border-white">
                <img src={image} alt="Diagnosis focus" className="w-full h-full object-cover scale-110" />
              </div>
              
              <div className="flex-1 space-y-6">
                <div>
                  <h2 className="text-4xl font-outfit font-black text-slate-900 tracking-tight leading-none mb-3">
                    {analysis.species}
                  </h2>
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${analysis.status === 'Healthy' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></div>
                    <span className="text-lg font-bold text-slate-600">{analysis.diseaseName || 'Healthy Cultivar'}</span>
                  </div>
                </div>
                
                <p className="text-slate-600 text-lg leading-relaxed">
                  {analysis.description}
                </p>

                <div className="flex items-center gap-6 pt-6 border-t border-slate-100">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Certainty</span>
                    <span className="text-2xl font-black text-emerald-600">{(analysis.confidence * 100).toFixed(0)}%</span>
                  </div>
                  <div className="w-px h-10 bg-slate-100"></div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Bio-Sentinel</span>
                    <span className="text-2xl font-black text-blue-600">{analysis.bioSentinelScore}/100</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Farmer's Context Panels: Weather & Soil */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Weather Interface */}
            <div className="bg-white rounded-[2rem] p-8 shadow-lg border border-slate-100 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl"><CloudRain className="w-6 h-6" /></div>
                  <h4 className="font-black font-outfit text-slate-800">Atmospheric Impact</h4>
                </div>
                <span className="text-xs font-bold text-slate-400 bg-slate-50 px-3 py-1 rounded-lg">LIVE SIM</span>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Temperature</p>
                  <p className="text-xl font-black text-slate-800">{analysis.weatherContext.temp}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Humidity</p>
                  <p className="text-xl font-black text-slate-800">{analysis.weatherContext.humidity}</p>
                </div>
              </div>
              
              <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100">
                <p className="text-sm font-bold text-blue-800">
                  <span className="font-black block text-[10px] uppercase tracking-widest mb-1">Disease Impact:</span>
                  {analysis.weatherContext.impact}
                </p>
              </div>
            </div>

            {/* Soil Interface */}
            <div className="bg-white rounded-[2rem] p-8 shadow-lg border border-slate-100 space-y-6">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-amber-50 text-amber-700 rounded-2xl"><Beaker className="w-6 h-6" /></div>
                <h4 className="font-black font-outfit text-slate-800">Soil Microbiome (Inferred)</h4>
              </div>

              <div className="grid grid-cols-2 gap-3 text-center">
                 <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                   <p className="text-[8px] font-black text-slate-400 uppercase">pH Balance</p>
                   <p className="text-lg font-black text-slate-700">{analysis.soilContext.ph}</p>
                 </div>
                 <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                   <p className="text-[8px] font-black text-slate-400 uppercase">Nitrogen (N)</p>
                   <p className="text-lg font-black text-slate-700">{analysis.soilContext.nitrogen}</p>
                 </div>
                 <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                   <p className="text-[8px] font-black text-slate-400 uppercase">Phos (P)</p>
                   <p className="text-lg font-black text-slate-700">{analysis.soilContext.phosphorus}</p>
                 </div>
                 <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                   <p className="text-[8px] font-black text-slate-400 uppercase">Potas (K)</p>
                   <p className="text-lg font-black text-slate-700">{analysis.soilContext.potassium}</p>
                 </div>
              </div>
              
              <div className="p-4 bg-amber-50/50 rounded-2xl border border-amber-200/50">
                <p className="text-sm font-bold text-amber-900">
                  <span className="font-black block text-[10px] uppercase tracking-widest mb-1">Remediation:</span>
                  {analysis.soilContext.recommendation}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Treatment Sidebar */}
        <div className="lg:col-span-4 space-y-8">
          {/* Smart Treatment Plan */}
          <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute -right-12 -top-12 opacity-10">
              <Sprout className="w-48 h-48 rotate-12" />
            </div>
            
            <h3 className="text-2xl font-outfit font-black mb-8 flex items-center space-x-3">
              <Activity className="text-emerald-400 w-6 h-6" />
              <span>Cure Roadmap</span>
            </h3>

            <div className="space-y-8">
              <section className="relative pl-6 border-l-2 border-rose-500/30">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-rose-500 border-4 border-slate-900"></div>
                <h5 className="text-xs font-black uppercase text-rose-400 mb-3 tracking-widest">Immediate Actions</h5>
                <ul className="space-y-3">
                  {analysis.treatmentPlan.immediate.map((item, idx) => (
                    <li key={idx} className="text-sm font-bold text-slate-300 flex items-start space-x-2">
                      <ChevronRight className="w-4 h-4 mt-0.5 text-slate-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="relative pl-6 border-l-2 border-emerald-500/30">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-emerald-500 border-4 border-slate-900"></div>
                <h5 className="text-xs font-black uppercase text-emerald-400 mb-3 tracking-widest">Smart Prevention</h5>
                <ul className="space-y-3">
                  {analysis.treatmentPlan.preventative.map((item, idx) => (
                    <li key={idx} className="text-sm font-bold text-slate-300 flex items-start space-x-2">
                      <ChevronRight className="w-4 h-4 mt-0.5 text-slate-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="relative pl-6 border-l-2 border-blue-500/30">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 border-4 border-slate-900"></div>
                <h5 className="text-xs font-black uppercase text-blue-400 mb-3 tracking-widest">Recovery Loop</h5>
                <ul className="space-y-3">
                  {analysis.treatmentPlan.recovery.map((item, idx) => (
                    <li key={idx} className="text-sm font-bold text-slate-300 flex items-start space-x-2">
                      <ChevronRight className="w-4 h-4 mt-0.5 text-slate-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>

          {/* Unique Feature: Regenerative Path */}
          <div className="bg-emerald-600 rounded-[2.5rem] p-8 text-white shadow-xl group">
            <div className="flex items-center space-x-3 mb-6">
              <Leaf className="w-8 h-8 group-hover:rotate-12 transition-transform" />
              <h4 className="font-black font-outfit text-2xl">Eco-Pulse Edge</h4>
            </div>
            <div className="bg-white/10 rounded-3xl p-6 border border-white/20 backdrop-blur-md">
              <p className="text-lg italic font-medium leading-relaxed">
                "{analysis.regenerativePath}"
              </p>
            </div>
            <button 
              onClick={() => setShowGuide(true)}
              className="w-full mt-8 py-4 bg-white text-emerald-700 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-emerald-50 transition-all shadow-xl active:scale-95 flex items-center justify-center space-x-2"
            >
              <span>Sync with Smart Irrigation</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisView;
