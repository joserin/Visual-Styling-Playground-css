
import { create } from 'zustand';
import { StoreState, ElementLocation, StylingProperties } from './types';
import { parseCSSToObject } from './utils/helpers';

export const usePlaygroundStore = create<StoreState>((set) => ({

  html: `<!-- Create your structure here -->
  <div class="container">
    <h1>Hello Visual Playground</h1>
    <p>Click on elements in the canvas to style them.</p>
    <button class="btn">Click Me</button>
  </div>`,
  css: `/* Generated Styles */
  .container {
    padding: 2rem;
    background-color: #ffffff;
    border-radius: 8px;
    color: #1e293b;
  }

  h1 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
  }

  .btn {
    padding: 0.5rem 1rem;
    background-color: #3b82f6;
    color: white;
    border-radius: 4px;
    border: none;
    cursor: pointer;
  }`,

  selectedLocation: null,
  elementStyles: {},
  baseValues: {},
  stylesHistory: {},
  
  setHtml: (html) => set({ html }),
  setCss: (css) => set({ css }),

  setSelectedLocation: (selectedLocation) => set((state) => {
    if (!selectedLocation) return { selectedLocation: null, elementStyles: {} };

    const selector = selectedLocation.id ? `#${selectedLocation.id}` : 
      selectedLocation.className ? `.${selectedLocation.className.trim().split(/\s+/).join('.')}` : 
      selectedLocation.tag;

    // Fuente de verdad: El CSS actual del editor
    const allParsedStyles = parseCSSToObject(state.css);

    return { 
      selectedLocation,
      elementStyles: allParsedStyles[selector] || {} // Solo lo que hay en el CSS
    };
  }),
  updateStyles: (newStyles) => set((state) => {
    // Comprobamos si realmente hay un cambio para evitar el bucle infinito
    const hasChanged = Object.entries(newStyles).some(
      ([key, value]) => state.elementStyles[key] !== value
    );

    if (!hasChanged) return state;

    return {
      elementStyles: { ...state.elementStyles, ...newStyles }
    };
  }),
  //resetStyles: (elementStyles) => set({ elementStyles })
}));

// Atomic hooks for performance as requested in the PDF
export const useHtml = () => usePlaygroundStore((state) => state.html);
export const useSetHtml = () => usePlaygroundStore((state) => state.setHtml);
export const useCss = () => usePlaygroundStore((state) => state.css);
export const useSetCss = () => usePlaygroundStore((state) => state.setCss);
export const useSelectedLocation = () => usePlaygroundStore((state) => state.selectedLocation);
export const useSetSelectedLocation = () => usePlaygroundStore((state) => state.setSelectedLocation);
export const useElementStyles = () => usePlaygroundStore((state) => state.elementStyles);
export const useUpdateStyles = () => usePlaygroundStore((state) => state.updateStyles);