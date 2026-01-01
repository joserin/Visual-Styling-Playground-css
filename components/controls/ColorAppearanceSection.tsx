import { Palette } from 'lucide-react';
import { ControlField } from './ControlField';
import ButtonGroup from '../generalInputs/ButtonGroup';
import PatternInput from '../generalInputs/PatternInput';
import SmartDimensionInput from '../generalInputs/SmartDimensionInput';
import ColorInput from '../generalInputs/ColorInput';

export const ColorAppearanceSection  = ({ styles, onStyleChange }: any) => { 

    const STYLE_BG_IMAGE = [
        { label: "None", value: "none" },
        { label: "URL", value: "url", isFunction: true },
        { label: "Linear Gradient", value: "linear-gradient", isFunction: true },
    ];

    const STYLE_WIDTH = [
        { label: "Thin", value: "thin" },
        { label: "Medium", value: "medium" },
        { label: "Thick", value: "thick" },
    ];
    
    return (
        <section className="space-y-3">
            <div className="flex items-center gap-2 text-slate-300 text-xs font-bold">
                <Palette size={14} /> APPEARANCE
            </div>
            <div className="space-y-4 ml-2">
                <ColorInput 
                    label="Text Color"
                    value={styles.color}
                    keywords={[{ label: "Current Color", value: "currentColor" }]}
                    onChange={(val) => onStyleChange('color', val)}
                />
                <ColorInput 
                    label="Accent Color"
                    value={styles.accentColor}
                    keywords={[{ label: "Auto", value: "auto" }]}
                    onChange={(val) => onStyleChange('accentColor', val)}
                />
                <ColorInput 
                    label="Background Color"
                    value={styles.backgroundColor}
                    onChange={(val) => onStyleChange('backgroundColor', val)}
                />

                <PatternInput 
                    label="Background Image"
                    value={styles.backgroundImage}
                    options={STYLE_BG_IMAGE}
                    defaultContent="icon.png"
                    onChange={(val) => onStyleChange('backgroundImage', val)}
                />

                <ControlField label="BG Repeat">
                    <select value={styles.backgroundRepeat} onChange={(e) => onStyleChange('backgroundRepeat', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none">
                        <option value="repeat">Repeat</option>
                        <option value="repeat-x">Repeat-X</option>
                        <option value="repeat-y">Repeat-Y</option>
                        <option value="no-repeat">No Repeat</option>
                        <option value="space">Space</option>
                        <option value="round">Round</option>
                        <optgroup label="horizontal | vertical">
                            <option value="repeat space">Repeat Space</option>
                            <option value="repeat repeat">Repeat Repeat</option>
                            <option value="round space">Round Space</option>
                            <option value="no-repeat round">No-repeat Round</option>
                        </optgroup>
                    </select>
                </ControlField>

                <ButtonGroup 
                    label="BG Attachment"
                    property="backgroundAttachment"
                    value={styles.backgroundAttachment}
                    options={["scroll", "fixed", "local"]}
                    onChange={onStyleChange}
                />

                <ControlField label="BG Position">
                    <select value={styles.backgroundPosition} onChange={(e) => onStyleChange('backgroundPosition', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none">
                        
                        <option value="center">Center</option>
                        <option value="top">Top</option>
                        <option value="bottom">Bottom</option>
                        <option value="left">Left</option>
                        <option value="right">Right</option>
                        <optgroup label="Two values">
                            <option value="left top">Left Top</option>
                            <option value="left bottom">Left Bottom</option>
                            <option value="right top">Right Top</option>
                            <option value="right bottom">Right Bottom</option>
                            <option value="center top">Center Top</option>
                            <option value="center bottom">Center Bottom</option>
                        </optgroup>
                    </select>
                </ControlField>

                <ButtonGroup 
                    label="BG Size"
                    property="backgroundSize"
                    value={styles.backgroundSize}
                    options={["auto", "cover", "contain"]}
                    onChange={onStyleChange}
                />

                <ControlField label="BG Clip">
                    <select value={styles.backgroundClip} onChange={(e) => onStyleChange('backgroundClip', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none">
                        
                        <option value="border-box">Border Box</option>
                        <option value="padding-box">Padding Box</option>
                        <option value="content-box">Content Box</option>
                        <option value="text">Text</option>
                        <option value="border-area">Border Area</option>
                    </select>
                </ControlField>

                <ButtonGroup 
                    label="BG Origin"
                    property="backgroundOrigin"
                    value={styles.backgroundOrigin}
                    options={["border-box", "padding-box", "content-box"]}
                    onChange={onStyleChange}
                />

                {/* --- SECCIÓN BORDES --- */}
                <SmartDimensionInput 
                    label="Border Width"
                    value={styles.borderWidth}
                    keywords={STYLE_WIDTH}
                    units={['px', 'rem', 'em', 'cm']}
                    onChange={(val) => onStyleChange('borderWidth', val)}
                />

                <ColorInput 
                    label="Border Color"
                    value={styles.borderColor}
                    onChange={(val) => onStyleChange('borderColor', val)}
                />

                <ControlField label="Border Style">
                    <select value={styles.borderStyle} onChange={(e) => onStyleChange('borderStyle', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none">
                        
                        <option value="none">None</option>
                        <option value="hidden">Hidden</option>
                        <option value="dotted">Dotted</option>
                        <option value="dashed">Dashed</option>
                        <option value="solid">Solid</option>
                        <option value="double">Double</option>
                        <option value="groove">Groove</option>
                        <option value="ridge">Ridge</option>
                        <option value="inset">Inset</option>
                        <option value="outset">Outset</option>
                        <optgroup label="Two values">
                            <option value="dotted solid">Dotted Solid</option>
                            <option value="dashed solid">Dashed Solid</option>
                            <option value="groove inset">Groove Inset</option>
                            <option value="dashed outset">Dashed Outset</option>
                            <option value="double inset">Double Inset</option>
                        </optgroup>
                    </select>
                </ControlField>
                
                <ControlField label="Border Radius">
                    <div className="flex gap-2 items-center">
                        <input 
                            type="range" min="0" max="100" step={1}
                            value={parseInt(styles.borderRadius) || 0 } 
                            onChange={(e) => onStyleChange('borderRadius', `${e.target.value}%`)}
                            className="flex-1 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                        />
                    </div>
                </ControlField>

                <ButtonGroup 
                    label="Border Collapse"
                    property="borderCollapse"
                    value={styles.borderCollapse}
                    options={["collapse", "separate"]}
                    onChange={onStyleChange}
                />

                {/* --- OUTLINE & VISIBILITY --- */}
                <SmartDimensionInput 
                    label="Outline Width"
                    value={styles.outlineWidth}
                    keywords={STYLE_WIDTH}
                    units={['px', 'rem', 'em', 'ex']}
                    onChange={(val) => onStyleChange('outlineWidth', val)}
                />

                <ColorInput 
                    label="Outline Color"
                    value={styles.outlineColor}
                    onChange={(val) => onStyleChange('outlineColor', val)}
                />

                <ControlField label="Outline Style">
                    <select value={styles.outlineStyle} onChange={(e) => onStyleChange('outlineStyle', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none">
                        
                        <option value="auto">Auto</option>
                        <option value="none">None</option>
                        <option value="hidden">Hidden</option>
                        <option value="dotted">Dotted</option>
                        <option value="dashed">Dashed</option>
                        <option value="solid">Solid</option>
                        <option value="double">Double</option>
                        <option value="groove">Groove</option>
                        <option value="ridge">Ridge</option>
                        <option value="inset">Inset</option>
                        <option value="outset">Outset</option>
                    </select>
                </ControlField>
                <ControlField label="Opacity">
                    <div className="flex gap-2 items-center">
                        <input type="range" min="0" max="1" step="0.1" 
                            value={styles.opacity || 1} 
                            onChange={(e) => onStyleChange('opacity', e.target.value)}
                            className="flex-1 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer" />
                        <span className="text-[10px] text-slate-400 w-4">{styles.opacity || 1}</span>
                    </div>
                </ControlField>

                <ButtonGroup 
                    label="Visibility"
                    property="visibility"
                    value={styles.visibility}
                    options={["visible", "hidden", "collapse"]}
                    onChange={onStyleChange}
                />

                <ButtonGroup 
                    label="Color Scheme"
                    property="colorScheme"
                    value={styles.colorScheme}
                    options={["normal", "light", "dark"]}
                    onChange={onStyleChange}
                />

            </div>
        </section>
    )
};
