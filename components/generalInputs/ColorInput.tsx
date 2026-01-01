import React from 'react';

interface ColorOption {
    label: string;
    value: string;
}

interface ColorInputProps {
    label: string;
    value: string;
    onChange: (val: string) => void;
    keywords?: ColorOption[]; // Opciones como ['auto', 'transparent', 'currentColor']
    placeholder?: string;
}

// Helper para convertir RGB a HEX (incluido dentro o importado)
const rgbToHex = (rgb: string): string => {
    if (!rgb) return '#3b82f6';
    if (rgb.startsWith('#')) return rgb;
    const match = rgb.match(/rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)(?:[,\s\/]+[\d\.]+)?\)/);
    if (!match) return '#3b82f6';
    const r = parseInt(match[1]);
    const g = parseInt(match[2]);
    const b = parseInt(match[3]);
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
};

const ColorInput = ({ 
    label, 
    value, 
    onChange, 
    keywords = [], 
    placeholder = "auto o color" 
}: ColorInputProps) => {
    
    // Determinamos si el valor actual es una palabra clave protegida
    const isKeywordSelected = keywords.some(k => k.value === value);
    const hasKeywords = keywords.length > 0;

    return (
        <div className="space-y-1 w-full">
            <label className="text-[10px] text-slate-500 uppercase font-semibold tracking-wider">
                {label}
            </label>
            
            <div className="flex gap-2 items-center w-full">
                {/* 1. Selector de Keywords (Opcional) */}
                {hasKeywords && (
                    <select 
                        value={isKeywordSelected ? value : "custom"}
                        onChange={(e) => {
                            const val = e.target.value;
                            onChange(val === "custom" ? "#3b82f6" : val);
                        }}
                        className="w-1/3 bg-slate-800 border border-slate-700 rounded px-1 py-1 text-[10px] text-slate-300 outline-none focus:border-blue-500 cursor-pointer h-8"
                    >
                        <option value="custom">Color...</option>
                        {keywords.map((k, index) => (
                            <option key={`${label}-${k.value}-${index}`} value={k.value}>
                                {k.label}
                            </option>
                        ))}
                    </select>
                )}

                {/* 2. Cuadro de Color Nativo */}
                <div className="relative">
                    <input 
                        type="color" 
                        disabled={isKeywordSelected}
                        value={isKeywordSelected ? "#334155" : rgbToHex(value)} 
                        onChange={(e) => onChange(e.target.value)}
                        className={`w-10 h-8 bg-slate-800 border border-slate-700 rounded cursor-pointer p-0.5 transition-opacity
                            ${isKeywordSelected ? 'opacity-20 cursor-not-allowed' : 'hover:border-slate-500'}`}
                    />
                </div>

                {/* 3. Input de Texto para HEX/RGB/Variables */}
                <input 
                    type="text"
                    disabled={isKeywordSelected}
                    value={value || ''}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    className={`h-8 bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none transition-all
                        ${hasKeywords ? 'flex-1' : 'flex-1'} 
                        ${isKeywordSelected ? 'opacity-20 cursor-not-allowed' : 'focus:border-blue-500'}`}
                />
            </div>
        </div>
    );
};

export default ColorInput;