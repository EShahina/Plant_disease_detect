
import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Camera, RefreshCw, Zap, AlertCircle, MapPin, Image as ImageIcon } from 'lucide-react';
import { analyzePlantImage } from '../services/geminiService';
import { PlantAnalysis } from '../types';

interface ScannerProps {
  onAnalysisComplete: (analysis: PlantAnalysis, image: string) => void;
}

const Scanner: React.FC<ScannerProps> = ({ onAnalysisComplete }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [location, setLocation] = useState<{lat: number, lng: number} | undefined>();

  const startCamera = useCallback(async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      
      // Get location for environmental context
      navigator.geolocation.getCurrentPosition(
        (pos) => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => console.warn("Location access denied. Environmental mapping will use visual inference only.")
      );

      setError(null);
    } catch (err) {
      setError("Unable to access camera. Please check permissions.");
    }
  }, []);

  useEffect(() => {
    startCamera();
    return () => {
      stream?.getTracks().forEach(track => track.stop());
    };
  }, []);

  const handleAnalysis = async (imageData: string) => {
    setIsAnalyzing(true);
    setError(null);
    try {
      const result = await analyzePlantImage(imageData, location);
      onAnalysisComplete(result, imageData);
    } catch (err) {
      setError("AI analysis failed. Please ensure the leaf is clearly visible.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const captureAndAnalyze = async () => {
    if (!videoRef.current || !canvasRef.current || isAnalyzing) return;

    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const imageData = canvas.toDataURL('image/jpeg');
      await handleAnalysis(imageData);
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        handleAnalysis(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto rounded-[2.5rem] overflow-hidden shadow-2xl bg-black aspect-[4/5] md:aspect-video border-4 border-emerald-500/20">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        className="w-full h-full object-cover opacity-90"
      />
      <canvas ref={canvasRef} className="hidden" />
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileUpload} 
        accept="image/*" 
        className="hidden" 
      />

      {/* Real-time Scanning UI */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Scanning Beam */}
        {isAnalyzing && (
          <div className="absolute top-0 left-0 w-full h-1 bg-emerald-400/80 shadow-[0_0_15px_rgba(52,211,153,0.8)] animate-[scan_2s_infinite_linear]"></div>
        )}
        
        {/* Frame Corners */}
        <div className="absolute inset-8 border-[1.5px] border-emerald-500/20 rounded-2xl">
          <div className="w-10 h-10 border-t-4 border-l-4 border-emerald-500 absolute top-0 left-0 rounded-tl-xl"></div>
          <div className="w-10 h-10 border-t-4 border-r-4 border-emerald-500 absolute top-0 right-0 rounded-tr-xl"></div>
          <div className="w-10 h-10 border-b-4 border-l-4 border-emerald-500 absolute bottom-0 left-0 rounded-bl-xl"></div>
          <div className="w-10 h-10 border-b-4 border-r-4 border-emerald-500 absolute bottom-0 right-0 rounded-br-xl"></div>
        </div>

        {/* Location Indicator */}
        {location && (
          <div className="absolute top-12 left-12 flex items-center space-x-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] text-emerald-400 border border-emerald-500/30">
            <MapPin className="w-3 h-3" />
            <span>GEO-SYNC ACTIVE</span>
          </div>
        )}

        {isAnalyzing && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-[4px] transition-all">
            <div className="flex flex-col items-center space-y-4">
              <div className="relative">
                <div className="w-20 h-20 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin"></div>
                <Zap className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-emerald-500 w-8 h-8 animate-pulse" />
              </div>
              <div className="text-center">
                <p className="text-white font-bold tracking-widest text-lg font-outfit uppercase">Botanical Synthesis</p>
                <p className="text-emerald-400 text-xs animate-pulse">Running Neural Inference...</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
        <div className="flex justify-between items-center max-w-lg mx-auto gap-4">
          <button 
            onClick={startCamera}
            title="Reset Camera"
            className="p-4 rounded-2xl bg-white/5 backdrop-blur-xl text-white hover:bg-white/20 transition-all border border-white/10 shrink-0"
          >
            <RefreshCw className="w-6 h-6" />
          </button>
          
          <button
            onClick={captureAndAnalyze}
            disabled={isAnalyzing}
            className={`flex-1 group relative flex items-center justify-center space-x-3 px-6 py-5 rounded-3xl font-bold text-white shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all ${
              isAnalyzing ? 'bg-slate-800 scale-95 opacity-50' : 'bg-emerald-600 hover:bg-emerald-500 hover:scale-105 active:scale-95'
            }`}
          >
            <div className="absolute -inset-1 bg-emerald-500 rounded-3xl blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
            <Camera className="w-6 h-6 relative" />
            <span className="relative text-lg tracking-tight uppercase whitespace-nowrap">{isAnalyzing ? 'Analyzing...' : 'Snap Leaf'}</span>
          </button>

          <button 
            onClick={triggerFileSelect}
            disabled={isAnalyzing}
            title="Upload from Gallery"
            className="p-4 rounded-2xl bg-white/5 backdrop-blur-xl text-white hover:bg-white/20 transition-all border border-white/10 shrink-0 flex flex-col items-center"
          >
            <ImageIcon className="w-6 h-6" />
          </button>
        </div>
      </div>

      {error && (
        <div className="absolute top-6 left-6 right-6 bg-red-600/90 backdrop-blur-lg text-white p-4 rounded-2xl flex items-center space-x-3 shadow-2xl border border-red-400/30 animate-in slide-in-from-top-4">
          <AlertCircle className="w-6 h-6 shrink-0" />
          <span className="text-sm font-bold">{error}</span>
        </div>
      )}

      <style>{`
        @keyframes scan {
          0% { top: 10%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 90%; opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default Scanner;
