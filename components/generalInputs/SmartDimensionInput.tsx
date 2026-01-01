import React, { useState, useEffect } from 'react';

interface Option {
    label: string;
    value: string;
}

interface SmartDimensionInputProps {
    label: string;
    value: string;
    onChange: (val: string) => void;
    keywords?: Option[]; // Ej: xx-small, small, etc.
    units?: string[];    // Ej: ['px', 'rem', '%']
    placeholder?: string;
}

const SmartDimensionInput = ({ 
    label, 
    value, 
    onChange, 
    keywords = [], 
    units = [], 
    placeholder = "0" 
}: SmartDimensionInputProps) => {

    // Función para determinar si el valor actual es una Keyword o una combinación Num+Unidad
    const getParts = (val: string) => {
        const sValue = String(val || "");
        
        // Verificar si es una keyword
        const isKeyword = keywords.some(k => k.value === sValue);
        if (isKeyword) {
            return { mode: 'keyword', num: "", unit: units[0] || "", keyword: sValue };
        }

        // Si no es keyword, intentar separar número y unidad
        const numMatch = sValue.match(/^(\d*\.?\d*)/);
        const num = numMatch ? numMatch[0] : "";
        const unit = sValue.replace(num, "") || units[0] || "";
        
        return { mode: 'manual', num, unit, keyword: "" };
    };

    const [state, setState] = useState(getParts(value));

    useEffect(() => {
        setState(getParts(value));
    }, [value]);

    const handleKeywordChange = (newKey: string) => {
        if (newKey === "manual") {
            // Al pasar a manual, intentamos construir con el último número/unidad guardado
            onChange(`${state.num || '0'}${state.unit}`);
        } else {
            onChange(newKey);
        }
    };

    const handleManualChange = (num: string, unit: string) => {
        if (num === "") {
            onChange(""); // O un valor por defecto
        } else {
            onChange(`${num}${unit}`);
        }
    };

    const isManualMode = state.mode === 'manual';
    const hasKeywords = keywords.length > 0;

    return (
        <div className="space-y-1">
            <label className="text-[10px] text-slate-500 uppercase font-semibold tracking-wider">
                {label}
            </label>
            
            <div className="flex gap-2 items-center">
                {/* 1. Selector de Keywords (Solo si existen props) */}
                {keywords.length > 0 && (
                    <select 
                        value={isManualMode ? "manual" : state.keyword}
                        onChange={(e) => handleKeywordChange(e.target.value)}
                        className="flex-1 bg-slate-800 border border-slate-700 rounded px-1 py-1 text-[10px] text-slate-300 outline-none focus:border-blue-500 cursor-pointer"
                    >
                        <option value="manual">Manual...</option>
                        <optgroup label="Predefined">
                            {keywords.map((k, index) => (
                                <option key={`${label}-${k.value}-${index}`} value={k.value}>{k.label}</option>
                            ))}
                        </optgroup>
                    </select>
                )}

                {/* 2. Input Numérico (Solo si hay unidades o no hay keywords) */}
                <input 
                    type="number" 
                    disabled={!isManualMode}
                    value={isManualMode ? state.num : ""}
                    placeholder={placeholder}
                    onChange={(e) => handleManualChange(e.target.value, state.unit)}
                    className={`w-20 bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none transition-all
                        ${hasKeywords ? 'w-20' : 'flex-1'}
                        ${!isManualMode ? 'opacity-20 cursor-not-allowed' : 'focus:border-blue-500'}`}
                />

                {/* 3. Selector de Unidades (Solo si se pasan unidades) */}
                {units.length > 0 && (
                    <select 
                        disabled={!isManualMode}
                        value={state.unit}
                        onChange={(e) => handleManualChange(state.num, e.target.value)}
                        className={`bg-slate-800 border border-slate-700 rounded px-1 py-1 text-[10px] text-slate-400 outline-none cursor-pointer
                            ${!isManualMode ? 'opacity-20 cursor-not-allowed' : 'focus:border-blue-500'}`}
                    >
                        {units.map(u => <option key={u} value={u}>{u}</option>)}
                    </select>
                )}
            </div>
        </div>
    );
};

export default SmartDimensionInput;