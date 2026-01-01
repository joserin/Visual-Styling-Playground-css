import { MousePointer2 } from 'lucide-react';
import { ControlField } from './ControlField';
import PatternInput from '../generalInputs/PatternInput';
import ButtonGroup from '../generalInputs/ButtonGroup';
import ColorInput from '../generalInputs/ColorInput';

export const UserInterfaceSection = ({ styles, onStyleChange }: any) => {

    const STYLE_CURSOR_OPTIONS = [
        { label: "URL", value: "url", isFunction: true },
        { label: "Auto", value: "auto" },
        { label: "Default", value: "default" },
        { label: "None", value: "none" },
        { label: "Text", value: "text" },
        { label: "Move", value: "move" },
        { label: "Help", value: "help" },
        { label: "Not Allowed", value: "not-allowed" },
        { label: "Progress", value: "progress" },
        { label: "Crosshair", value: "crosshair" },
        { label: "Vertical Text", value: "vertical-text" },
        { label: "Cell", value: "cell" },
        { label: "ContextMenu", value: "context-menu" },
        { label: "Alias", value: "alias" },
        { label: "Copy", value: "copy" },
        { label: "ColResize", value: "col-resize" },
        { label: "RowResize", value: "row-resize" },
        { label: "Zoom In", value: "zoom-in" },
        { label: "Zoom Out", value: "zoom-out" },
    ];
    const CARET_KEYWORDS = [
        { label: "Auto", value: "auto" },
        { label: "Transparent", value: "transparent" },
        { label: "Current", value: "currentColor" }
    ];

    return(
        <section className="space-y-3">
            <div className="flex items-center gap-2 text-slate-300 text-xs font-bold">
                <MousePointer2 size={14} /> USER INTERFACE
            </div>
            <div className="space-y-4 ml-2">

                {/* Cursor: +4 opciones -> Select */}
                <PatternInput 
                    label="Cursor"
                    value={styles.cursor}
                    options={STYLE_CURSOR_OPTIONS}
                    defaultContent="hand.cur"
                    onChange={(val) => onStyleChange('cursor', val)}
                />

                {/* Pointer Events: +4 opciones -> Select */}
                <ControlField label="Pointer Events">
                    <select 
                        value={styles.pointerEvents} 
                        onChange={(e) => onStyleChange('pointerEvents', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none focus:border-blue-500"
                    >
                        <option value="auto">Auto</option>
                        <option value="none">None</option>
                        <optgroup label="Values used in SVGs">
                            <option value="visiblePainted">Visible painted</option>
                            <option value="visibleStroke">Visible stroke</option>
                            <option value="visibleFill">Visible fill</option>
                            <option value="visible">Visible</option>
                            <option value="painted">Painted</option>
                            <option value="stroke">Stroke</option>
                            <option value="fill">Fill</option>
                            <option value="all">All</option>
                        </optgroup>
                    </select>
                </ControlField>

                {/* User Select: +4 opciones -> Select */}
                <ControlField label="User Select">
                    <select 
                        value={styles.userSelect} 
                        onChange={(e) => onStyleChange('userSelect', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none focus:border-blue-500"
                    >
                        {['auto', 'text', 'none', 'contain', 'all'].map(opt => (
                            <option key={opt} value={opt}>{opt}</option>
                        ))}
                    </select>
                </ControlField>

                {/* Resize: 4 opciones -> Botones */}
                <ButtonGroup 
                    label="Resize"
                    property="resize"
                    value={styles.resize}
                    options={["none", "both", "horizontal", "vertical"]}
                    onChange={onStyleChange}
                />

                {/* Scroll Behavior: 2 opciones -> Botones */}
                <ButtonGroup 
                    label="Scroll Behavior"
                    property="scrollBehavior"
                    value={styles.scrollBehavior}
                    options={["auto", "smooth"]}
                    onChange={onStyleChange}
                />

                {/* Touch Action: +4 opciones -> Select */}
                <ControlField label="Touch Action">
                    <select 
                        value={styles.touchAction} 
                        onChange={(e) => onStyleChange('touchAction', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none focus:border-blue-500"
                    >
                        {['auto', 'none', 'pan-x', 'pan-y', 'pinch-zoom', 'manipulation',
                            'pan-left', 'pan-right', 'pan-up', 'pan-down',
                        ].map(opt => (
                            <option key={opt} value={opt}>{opt}</option>
                        ))}
                    </select>
                </ControlField>

                {/* Caret Color: Selección de color */}
                <ColorInput 
                    label="Caret Color"
                    value={styles.caretColor}
                    keywords={CARET_KEYWORDS}
                    onChange={(val) => onStyleChange('caretColor', val)}
                />

            </div>
        </section>
    )
}