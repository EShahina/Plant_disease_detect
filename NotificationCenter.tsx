
import React from 'react';
import { X, Bell, Trash2, CheckCircle2, AlertTriangle, Info, Zap, Clock } from 'lucide-react';
import { FarmerNotification } from '../types';

interface NotificationCenterProps {
  notifications: FarmerNotification[];
  onClose: () => void;
  onClearAll: () => void;
  onMarkAsRead: (id: string) => void;
}

const NotificationCenter: React.FC<NotificationCenterProps> = ({ 
  notifications, 
  onClose, 
  onClearAll, 
  onMarkAsRead 
}) => {
  const getIcon = (type: FarmerNotification['type']) => {
    switch (type) {
      case 'critical': return <Zap className="w-5 h-5 text-red-500" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-amber-500" />;
      case 'success': return <CheckCircle2 className="w-5 h-5 text-emerald-500" />;
      default: return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  const getBg = (type: FarmerNotification['type']) => {
    switch (type) {
      case 'critical': return 'bg-red-50 border-red-100';
      case 'warning': return 'bg-amber-50 border-amber-100';
      case 'success': return 'bg-emerald-50 border-emerald-100';
      default: return 'bg-blue-50 border-blue-100';
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex justify-end">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-500 ease-out">
        <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-white">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-emerald-600 rounded-2xl text-white shadow-lg shadow-emerald-600/20">
              <Bell className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-outfit font-black text-slate-900">Farmer Alerts</h3>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Real-time Bio-Intelligence</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {notifications.length > 0 ? (
            notifications.map((notif) => (
              <div 
                key={notif.id}
                onClick={() => onMarkAsRead(notif.id)}
                className={`p-5 rounded-[2rem] border transition-all cursor-pointer group hover:shadow-lg ${getBg(notif.type)} ${notif.read ? 'opacity-60 grayscale-[0.3]' : 'shadow-md scale-100'}`}
              >
                <div className="flex items-start space-x-4">
                  <div className="shrink-0 mt-1">{getIcon(notif.type)}</div>
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-center">
                      <h4 className="font-black text-slate-900 text-sm font-outfit">{notif.title}</h4>
                      {!notif.read && <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed font-medium">
                      {notif.message}
                    </p>
                    <div className="flex items-center space-x-2 pt-2 text-[10px] font-black text-slate-400 uppercase tracking-tighter">
                      <Clock className="w-3 h-3" />
                      <span>{new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-40">
              <div className="p-6 bg-slate-50 rounded-full">
                <Bell className="w-12 h-12 text-slate-300" />
              </div>
              <div>
                <p className="font-black text-slate-900 uppercase text-xs tracking-widest">Clear Skies</p>
                <p className="text-sm font-medium text-slate-500">No active threats detected currently.</p>
              </div>
            </div>
          )}
        </div>

        <div className="p-8 border-t border-slate-100 bg-slate-50/50">
          <button 
            onClick={onClearAll}
            className="w-full py-4 flex items-center justify-center space-x-2 text-slate-400 hover:text-red-500 font-black text-xs uppercase tracking-[0.2em] transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear Archive</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotificationCenter;
