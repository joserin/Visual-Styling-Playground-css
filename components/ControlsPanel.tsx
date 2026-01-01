
import React, { useCallback, useState, useRef } from 'react';
import { 
  useSelectedLocation, 
  useElementStyles, 
  useUpdateStyles, 
  useCss, 
  useSetCss,
} from '../store';
import { generateUpdatedCSS } from '../utils/helpers';
import { Settings2 } from 'lucide-react';
import { TypographySection } from './controls/TypographySection';
import { ColorAppearanceSection } from './controls/ColorAppearanceSection';
import { LayoutSection } from './controls/LayoutSection';
import { EffectsSection } from './controls/EffectsSection';
import { UserInterfaceSection } from './controls/UserInterfaceSection';
import { ListsTablesSection } from './controls/ListsTablesSection';
import { SvgStylingSection } from './controls/SvgStylingSection';

const ControlsPanel: React.FC = () => {
  const selectedLocation = useSelectedLocation();
  const styles = useElementStyles();
  const updateStyles = useUpdateStyles();
  const css = useCss();
  const setCss = useSetCss();
  const [activeTab, setActiveTab] = useState('typo');
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const handleStyleChange = useCallback((property: string, value: string) => {
    if (!selectedLocation) return;

    // Determinar el selector actual
    let selector = selectedLocation.id ? `#${selectedLocation.id}` : 
      selectedLocation.className ? `.${selectedLocation.className.trim().split(/\s+/).join('.')}` : 
      selectedLocation.tag;

    // ACTUALIZACIÓN INMEDIATA (UI y Canvas)
    updateStyles({ [property]: value }, selector);

    // ACTUALIZACIÓN DEL EDITOR (Con Debounce)
    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      const newCss = generateUpdatedCSS(css, selector, { [property]: value });
      // Solo actualizamos el CSS global si es diferente al actual
      if (newCss !== css) {
        setCss(newCss);
      }
    }, 100);
  }, [selectedLocation, styles, css, updateStyles, setCss]);

  if (!selectedLocation) {
    return (
      <div className="flex flex-col h-full w-full bg-slate-900 border border-slate-700 overflow-hidden">
        <div className="flex items-center px-4 py-2 bg-slate-800 border-b border-slate-700">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Property Aside</span>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-500">
          <Settings2 size={48} className="mb-4 opacity-20" />
          <p className="text-sm">Select an element in the canvas to see its properties</p>
        </div>
      </div>
    );
  }
  
  const ui = { // Valores por defecto del navegador
    ...styles      // Valores modificados por el usuario
  };

  return (
    <div className="flex flex-col h-full w-full bg-slate-900 border border-slate-700 overflow-hidden">
      <section className="flex flex-col items-center px-4 py-2 bg-slate-800 border-b border-slate-700">
        <header className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Properties: <strong>{selectedLocation.tag}</strong>
        </header>
        <div className="flex flex-wrap bg-slate-800 border-b border-slate-700 overflow-x-auto no-scrollbar">
          {[
            { id: 'typo', label: 'Text' },
            { id: 'color', label: 'Appearance' },
            { id: 'layout', label: 'Layout' },
            { id: 'effect', label: 'Effects' },
            { id: 'user-interface', label: 'User Interface' },
            { id: 'lists-tables', label: 'Lists & Tables' },
            { id: 'svg', label: 'SVG' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-[10px] font-bold uppercase whitespace-nowrap ${
                activeTab === tab.id ? 'text-blue-400 border-b-2 border-blue-400' : 'text-slate-500'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>
      <section className="flex-1 overflow-y-auto p-2 space-y-6">
        
        <div className="flex-1 overflow-y-auto">
          {activeTab === 'typo' && (
            <TypographySection styles={ui} onStyleChange={handleStyleChange} />
          )}
          {activeTab === 'color' && (
            <ColorAppearanceSection styles={ui} onStyleChange={handleStyleChange} />
          )}
          {activeTab === 'layout' && (
            <LayoutSection styles={ui} onStyleChange={handleStyleChange} />
          )}
          {activeTab === 'effect' && (
            <EffectsSection styles={ui} onStyleChange={handleStyleChange} />
          )}
          {activeTab === 'user-interface' && (
            <UserInterfaceSection styles={ui} onStyleChange={handleStyleChange} />
          )}
          {activeTab === 'lists-tables' && (
            <ListsTablesSection styles={ui} onStyleChange={handleStyleChange} />
          )}
          {activeTab === 'svg' && (
            <SvgStylingSection styles={ui} onStyleChange={handleStyleChange} />
          )}
        </div>

      </section>
    </div>
  );
};



export default ControlsPanel;
