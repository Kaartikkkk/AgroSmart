import React from 'react';
import { Microscope, Leaf, ShieldCheck, Sparkles } from 'lucide-react';
import DiseaseScanner from './components/DiseaseScanner';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-800 text-white rounded-xl shadow-xs">
              <Leaf size={20} />
            </div>
            <div>
              <span className="font-extrabold text-slate-900 text-base flex items-center gap-1.5">
                Plant Disease AI
                <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-100 text-emerald-800 rounded-full">
                  v2.0
                </span>
              </span>
              <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
                Multimodal Deep Learning Crop Health Diagnostics
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold text-slate-600">
            <span className="hidden md:flex items-center gap-1 text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
              <ShieldCheck size={14} />
              38 Pathologies Supported
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Crop Health Diagnostics</h1>
          <p className="text-xs text-slate-500 mt-1">
            Upload clear leaf photographs to instantly classify crop diseases, inspect Grad-CAM heatmaps, and obtain agronomic treatments.
          </p>
        </div>

        <DiseaseScanner />
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 mt-12 text-center text-xs text-slate-400">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Plant Disease Detection Module — Extracted from AgroSmart</span>
          <span>Powered by TensorFlow / EfficientNetB3 & Grad-CAM</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
