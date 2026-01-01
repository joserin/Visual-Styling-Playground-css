import { List } from 'lucide-react';
import { ControlField } from './ControlField';
import PatternInput from '../generalInputs/PatternInput';
import ButtonGroup from '../generalInputs/ButtonGroup';

export const ListsTablesSection = ({ styles, onStyleChange }: any) => {

    const STYLE_IMAGE_OPTIONS = [
        { label: "URL", value: "url", isFunction: true },
        { label: "Linear Gradient", value: "linear-gradient", isFunction: true },
        { label: "None", value: "none" },
    ];

    return(
        <section className="space-y-3">
            <div className="flex items-center gap-2 text-slate-300 text-xs font-bold">
                <List size={14} /> List and Tables
            </div>
            <div className="space-y-4 ml-2">

                {/* --- LIST PROPERTIES --- */}
                <div className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">Lists</div>
                
                {/* List Style Type: +4 opciones -> Select */}
                <ControlField label="List Style Type">
                    <select 
                        value={styles.listStyleType || 'disc'} 
                        onChange={(e) => onStyleChange('listStyleType', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none focus:border-blue-500"
                    >
                        {['disc', 'circle', 'square', 'decimal', 'georgian', 
                            'trad-chinese-informal', 'kannada', 'none'].map(opt => (
                            <option key={opt} value={opt}>{opt}</option>
                        ))}
                    </select>
                </ControlField>

                {/* List Style Position: 2 opciones -> Botones */}
                <ButtonGroup 
                    label="List Position"
                    property="listStylePosition"
                    value={styles.listStylePosition}
                    options={["inside", "outside"]}
                    onChange={onStyleChange}
                />

                <PatternInput 
                    label="List Style Image"
                    value={styles.listStyleImage}
                    options={STYLE_IMAGE_OPTIONS}
                    defaultContent="icon.png"
                    onChange={(val) => onStyleChange('listStyleImage', val)}
                />

                <hr className="border-slate-800" />

                {/* --- TABLE PROPERTIES --- */}
                <div className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">Tables</div>

                {/* Caption Side: 2 opciones -> Botones */}
                <ButtonGroup 
                    label="Caption Side"
                    property="captionSide"
                    value={styles.captionSide}
                    options={["top", "bottom"]}
                    onChange={onStyleChange}
                />

                {/* Empty Cells: 2 opciones -> Botones */}
                <ButtonGroup 
                    label="Empty Cells"
                    property="emptyCells"
                    value={styles.emptyCells}
                    options={["show", "hide"]}
                    onChange={onStyleChange}
                />

            </div>
        </section>
    )
}