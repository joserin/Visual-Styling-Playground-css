import React from 'react';
import { ControlField } from '../controls/ControlField'; // Ajusta la ruta

interface ButtonGroupProps {
    label: string;
    property: string; // El nombre de la propiedad CSS
    value: string;    // El valor actual (desde el objeto styles)
    options: string[];
    onChange: (property: string, value: string) => void;
    columns?: number; // Opcional: para forzar un número de columnas
}

const ButtonGroup = ({ 
    label, 
    property, 
    value, 
    options, 
    onChange, 
    columns 
}: ButtonGroupProps) => {
    
    // Si no se pasan columnas, usa el largo de las opciones
    const gridCols = columns || options.length;

    return (
        <ControlField label={label}>
            <div 
                className="grid gap-1" 
                style={{ gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))` }}
            >
                {options.map((opt) => (
                    <button
                        key={opt}
                        type="button"
                        onClick={() => onChange(property, opt)}
                        className={`py-1 text-[10px] rounded border truncate transition-colors ${
                            value === opt 
                                ? 'bg-blue-600 border-blue-500 text-white' 
                                : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500'
                        }`}
                    >
                        {opt}
                    </button>
                ))}
            </div>
        </ControlField>
    );
};

export default ButtonGroup;