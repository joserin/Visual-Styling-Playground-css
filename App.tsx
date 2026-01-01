
import React, { useState } from 'react';
import EditorPanel from './components/EditorPanel';
import CanvasPanel from './components/CanvasPanel';
import ControlsPanel from './components/ControlsPanel';
import { useHtml, useSetHtml, useCss, useSelectedLocation, useSetCss } from './store';

const App: React.FC = () => {
  const html = useHtml();
  const setHtml = useSetHtml();
  const css = useCss();
  const setCss = useSetCss();
  const selectedLocation = useSelectedLocation();

  const [activeTab, setActiveTab] = useState<'html' | 'css'>('html');

  return (
    <div className="flex flex-col h-screen w-screen bg-slate-950 font-sans">
      {/* Header bar */}
      <header className="h-12 bg-slate-900 border-b border-slate-800 flex items-center px-6 shrink-0">
        <h1 className="text-white font-bold tracking-tight text-sm">
          VISUAL <span className="text-blue-500">STYLING</span> PLAYGROUND
        </h1>
        <div className="ml-auto flex items-center gap-4 text-[10px] text-slate-500">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            REAL-TIME SYNC ACTIVE
          </div>
          <div className="px-2 py-1 bg-slate-800 rounded">v1.0.0</div>
        </div>
      </header>

      {/* Main Grid Layout (Four Quadrants) */}
      <main className="flex-1 grid grid-cols-[500px_1fr_350px] gap-1 p-1 overflow-hidden">

        <div className="flex flex-col bg-slate-900 rounded-sm overflow-hidden border border-slate-800">

          {/* Tabs Navigation */}
          <div className="flex bg-slate-950 p-1 gap-1">
            <button 
              onClick={() => setActiveTab('html')}
              className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-wider transition-all ${activeTab === 'html' ? 'bg-slate-800 text-blue-400 border-b-2 border-blue-500' : 'text-slate-500 hover:text-slate-300'}`}
            >
              Markup (HTML)
            </button>
            <button 
              onClick={() => setActiveTab('css')}
              className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-wider transition-all ${activeTab === 'css' ? 'bg-slate-800 text-blue-400 border-b-2 border-blue-500' : 'text-slate-500 hover:text-slate-300'}`}
            >
              Styles (CSS)
            </button>
          </div>

          <div className="flex-1 relative">
            {activeTab === 'html' ? (
              <EditorPanel 
                title="Markup Board (HTML)" 
                language="html" 
                value={html}
                onChange={(val) => setHtml(val || '')}
                highlightLine={selectedLocation?.line}
              />
            ) : (
              <EditorPanel 
                title="CSS Output" 
                language="css" 
                value={css}
                onChange={(val) => setCss(val || '')}
                readOnly={false}
              />
            )}
          </div>
        </div>

        {/* COLUMNA 2: Canvas + IA Slot */}
        <div className="flex flex-col gap-1 overflow-hidden">
          <div className="flex-1 bg-slate-900 rounded-sm border border-slate-800 overflow-hidden">
            <CanvasPanel />
          </div>
          
          {/* IA ACTION ROW (Espacio reservado para el futuro) */}
          <div className="h-24 bg-slate-900 border border-slate-800 rounded-sm p-4 flex items-center justify-center border-dashed">
            <div className="text-center">
              <p className="text-[10px] text-blue-400 font-mono mb-2">✨ AI STYLING ENGINE SLOT</p>
              <input 
                type="text" 
                placeholder="Describe un estilo (ej: 'botón moderno de cristal')..." 
                className="bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs w-80 outline-none focus:border-blue-500 transition-colors"
                disabled
              />
            </div>
          </div>
        </div>
        
        {/* COLUMNA 3: Property Panel */}
        <div className="h-full w-full overflow-hidden bg-slate-900 border border-slate-800 rounded-sm">
          <ControlsPanel />
        </div>

      </main>

      {/* Footer bar */}
      <footer className="h-6 bg-slate-900 border-t border-slate-800 flex items-center px-6 shrink-0 text-[10px] text-slate-600">
        <div className="flex gap-4">
          <span>Zustand Powered Orchestration</span>
          <span>•</span>
          <span>Monaco Engine v0.45</span>
          <span>•</span>
          <span>Bidirectional AST Manipulation Emulated</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
