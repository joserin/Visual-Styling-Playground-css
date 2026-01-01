import { useState, useEffect } from 'react';

interface PatternOption {
    label: string;
    value: string; // La palabra clave (ej: 'rgb', 'url', 'calc')
    isFunction?: boolean; // Si es true, añade paréntesis: value(content)
}

interface PatternInputProps {
    value: string;
    onChange: (val: string) => void;
    label: string;
    options: PatternOption[];
    defaultContent?: string;
}

const PatternInput = ({ value, onChange, label, options, defaultContent = "" }: PatternInputProps) => {
    
    // 1. Lógica para detectar qué opción de la lista coincide con el valor actual
    const getParts = (val: string) => {
        if (!val) return { selectedOpt: options[0], content: "" };

        // Buscamos si el valor empieza con alguna de las opciones marcadas como función
        const funcOpt = options.find(opt => opt.isFunction && val.startsWith(`${opt.value}(`));
        
        if (funcOpt) {
            const content = val.match(/\((.*)\)/)?.[1] || "";
            return { selectedOpt: funcOpt, content };
        }

        // Si no es función, buscamos coincidencia exacta de palabra clave (ej: 'transparent')
        const staticOpt = options.find(opt => opt.value === val);
        return { 
            selectedOpt: staticOpt || options[0], 
            content: "" 
        };
    };

    const [localState, setLocalState] = useState(getParts(value));

    useEffect(() => {
        setLocalState(getParts(value));
    }, [value, options]);

    const updateValue = (opt: PatternOption, content: string) => {
        const newValue = opt.isFunction ? `${opt.value}(${content})` : opt.value;
        onChange(newValue);
    };

    return (
        <div className="space-y-1">
            <label className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">
                {label}
            </label>
            <div className="flex gap-2 items-center">
                <select 
                    value={localState.selectedOpt.value}
                    onChange={(e) => {
                        const newOpt = options.find(o => o.value === e.target.value)!;
                        const newContent = newOpt.isFunction ? (localState.content || defaultContent) : "";
                        updateValue(newOpt, newContent);
                    }}
                    className="flex-1 bg-slate-800 border border-slate-700 rounded px-1 py-1 text-[11px] text-slate-300 outline-none cursor-pointer focus:border-blue-500 transition-colors"
                >
                    {options.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                </select>

                <input 
                    type="text" 
                    disabled={!localState.selectedOpt.isFunction}
                    value={localState.content}
                    placeholder={localState.selectedOpt.isFunction ? "Valor..." : "---"}
                    onChange={(e) => updateValue(localState.selectedOpt, e.target.value)}
                    className={`flex-2 bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none transition-all
                        ${!localState.selectedOpt.isFunction ? 'opacity-30 grayscale cursor-not-allowed' : 'focus:border-blue-500'}`}
                />
            </div>
        </div>
    );
};

export default PatternInput;