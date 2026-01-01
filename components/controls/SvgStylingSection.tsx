import { Share2 } from 'lucide-react';
import { ControlField } from './ControlField';
import { useState, useEffect } from 'react';
import PatternInput from '../generalInputs/PatternInput';
import ColorInput from '../generalInputs/ColorInput';

const UnitInput = ({ value, onChange, label, units = ["px", "rem", "em", "%"] }: any) => {
    const getParts = (val: string) => {
        const num = parseFloat(val) || 0;
        const unit = val?.replace(num.toString(), "") || units[0];
        return { num: num.toString(), unit };
    };

    const initial = getParts(value);
    const [localNum, setLocalNum] = useState(initial.num);
    const [localUnit, setLocalUnit] = useState(initial.unit);
    
    useEffect(() => {
        const updated = getParts(value);
        setLocalNum(updated.num);
        setLocalUnit(updated.unit);
    }, [value]);

    const handleNumChange = (newNum: string) => {
        setLocalNum(newNum);
        if (newNum !== "") onChange(`${newNum}${localUnit}`);
    };

    const handleUnitChange = (newUnit: string) => {
        setLocalUnit(newUnit);
        onChange(`${localNum}${newUnit}`);
    };

    return (
        <div className="space-y-1">
            <label className="text-[10px] text-slate-500 uppercase">{label}</label>
            <div className="flex gap-2 items-center">
                <input 
                    type="number" 
                    step={localUnit === 's' || localUnit === 'ms' ? '0.1' : '1'}
                    value={localNum} 
                    onChange={(e) => handleNumChange(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none focus:border-blue-500"
                />
                <select 
                    value={localUnit}
                    onChange={(e) => handleUnitChange(e.target.value)}
                    className="bg-slate-800 border border-slate-700 rounded px-1 py-1 text-[10px] text-slate-400 outline-none cursor-pointer"
                >
                    {units.map(u => <option key={u} value={u}>{u}</option>)}
                </select>
            </div>
        </div>
    );
};

export const SvgStylingSection = ({ styles, onStyleChange }: any) => {

    const renderButtonGroup = (label: string, property: string, options: string[]) => (
        <ControlField label={label}>
            <div className={`grid gap-1`} style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
                {options.map((opt) => (
                    <button
                        key={opt}
                        onClick={() => onStyleChange(property, opt)}
                        className={`py-1 text-[10px] rounded border truncate ${styles[property] === opt ? 
                            'bg-blue-600 border-blue-500 text-white' : 'bg-slate-800 border-slate-700 text-slate-400'}`}
                    >
                        {opt}
                    </button>
                ))}
            </div>
        </ControlField>
    );

    const STROKE_OPTIONS = [
        { label: "RGB", value: "rgb", isFunction: true },
        { label: "Color Mix", value: "color-mix", isFunction: true },
        { label: "Dodger Blue", value: "dodgerblue" },
        { label: "Current Color", value: "currentColor" },
        { label: "Transparent", value: "transparent" },
        { label: "Context", value: "context-stroke" }
    ];
    const FILL_COLORS = [
        { label: "None", value: "none" },
        { label: "Context Fill", value: "context-fill" },
        { label: "Context Stroke", value: "context-stroke" }
    ];

    return(
        <section className="space-y-3">
            <div className="flex items-center gap-2 text-slate-300 text-xs font-bold">
                <Share2 size={14} /> SVG
            </div>
            <div className="space-y-4 ml-2">
                {/* --- FILL PROPERTIES --- */}
                <div className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">Fill</div>

                <ColorInput 
                    label="Fill Color"
                    value={styles.fill}
                    keywords={FILL_COLORS}
                    onChange={(val) => onStyleChange('fill', val)}
                />

                <ControlField label="Fill Opacity">
                    <input 
                        type="range" min="0" max="1" step="0.1"
                        value={styles.fillOpacity || 1} 
                        onChange={(e) => onStyleChange('fillOpacity', e.target.value)}
                        className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                    />
                </ControlField>

                <hr className="border-slate-800" />

                {/* --- STROKE PROPERTIES --- */}
                <div className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">Stroke</div>

                <PatternInput 
                    label="Stroke Color"
                    value={styles.stroke}
                    options={STROKE_OPTIONS}
                    defaultContent="153 51 102 / 1"
                    onChange={(val) => onStyleChange('stroke', val)}
                />

                <UnitInput 
                    label="Stroke Width" 
                    value={styles.strokeWidth || '1px'} 
                    onChange={(val: string) => onStyleChange('strokeWidth', val)} 
                />

                <ControlField label="Stroke Dasharray">
                    <input 
                        type="text" 
                        placeholder="e.g. 5,5" 
                        value={styles.strokeDasharray || ''}
                        onChange={(e) => onStyleChange('strokeDasharray', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none focus:border-blue-500" 
                    />
                </ControlField>

                <ControlField label="Stroke Opacity">
                    <input 
                        type="range" min="0" max="1" step="0.1"
                        value={styles.strokeOpacity || 1} 
                        onChange={(e) => onStyleChange('strokeOpacity', e.target.value)}
                        className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                    />
                </ControlField>

                {/* Stroke Linecap: 3 opciones -> Botones */}
                {renderButtonGroup("Stroke Linecap", "strokeLinecap", ["butt", "round", "square"])}

                {/* Stroke Linejoin: 3 opciones -> Botones */}
                {renderButtonGroup("Stroke Linejoin", "strokeLinejoin", ["miter", "round", "bevel"])}
                
            </div>
        </section>
    )
}

// Helper for color input
function rgbToHex(rgb: string): string {
  if (rgb.startsWith('#')) return rgb;
  const match = rgb.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
  if (!match) return '#000000';
  const r = parseInt(match[1]);
  const g = parseInt(match[2]);
  const b = parseInt(match[3]);
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}