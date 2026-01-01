import { Type } from 'lucide-react';
import { ControlField } from './ControlField';
import SmartDimensionInput from '../generalInputs/SmartDimensionInput';
import ButtonGroup from '../generalInputs/ButtonGroup';
import ColorInput from '../generalInputs/ColorInput';

export const TypographySection = ({ styles, onStyleChange }: any) => {

    const FONT_SIZES = [
        { label: "Small", value: "small" },
        { label: "XX Small", value: "xx-small" },
        { label: "X Small", value: "x-small" },
        { label: "Medium", value: "medium" },
        { label: "Large", value: "large" },
        { label: "X Large", value: "x-large" },
        { label: "XX Large", value: "xx-large" },
        { label: "XXX Large", value: "xxx-large" },
        { label: "Math", value: "math" },
        { label: "Smaller", value: "smaller" },
        { label: "Larger", value: "larger" },
    ];
    const FONT_STRETCH = [
        { label: "Normal", value: "normal" },
        { label: "Ultra Condensed", value: "ultra-condensed" },
        { label: "Extra Condensed", value: "extra-condensed" },
        { label: "Condensed", value: "condensed" },
        { label: "Semi Condensed", value: "semi-condensed" },
        { label: "Semi Expanded", value: "semi-expanded" },
        { label: "Expanded", value: "expanded" },
        { label: "Extra Expanded", value: "extra-expanded" },
        { label: "Ultra Expanded", value: "ultra-expanded" },
    ];
    const TEXT_DECORATION_COLOR = [
        { label: "Current Color", value: "currentColor" },
        { label: "Transparent", value: "transparent" },
    ];

    
    return (
        <section className="space-y-3">
            <div className="flex items-center gap-2 text-slate-300 text-xs font-bold">
                <Type size={14} /> TYPOGRAPHY
            </div>
            <div className="space-y-4 ml-2">
                <ControlField label="font Family">
                    <select name="font-family" id="font-family" 
                        value={styles.fontFamily}
                        onChange={(e) => onStyleChange('fontFamily', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 
                        py-1 text-xs text-slate-300 outline-none focus:border-blue-500"
                    >
                        <option value="">None</option>
                        <option value="sans-serif">Sans Serif</option>
                        <option value="serif">Serif</option>
                        <option value="monospace">Monospace</option>
                        <option value="cursive">Cursive</option>
                        <option value="fantasy">Fantasy</option>
                        <option value="system-ui">System UI</option>
                        <option value="ui-sans-serif">UI Sans Serif</option>
                        <option value="ui-serif">UI Serif</option>
                        <option value="ui-monospace">UI Monospace</option>
                        <option value="ui-rounded">UI Rounded</option>
                        <option value="math">Math</option>
                        <option value="fangsong">Fangsong</option>
                        
                    </select>

                </ControlField>
                {/* Control de Tamaño de Fuente */}
                <SmartDimensionInput 
                    label="Font Size"
                    value={styles.fontSize}
                    keywords={FONT_SIZES}
                    units={['px', 'rem', 'em', '%']}
                    onChange={(val) => onStyleChange('fontSize', val)}
                />
                <ControlField label="Font Weight">
                    <select 
                        value={styles.fontWeight} 
                        onChange={(e) => onStyleChange('fontWeight', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 
                        py-1 text-xs text-slate-300 outline-none focus:border-blue-500"
                    >
                            <option value="">None</option>
                            <option value="normal">Normal</option>
                            <option value="bold">Bold</option>
                            <option value="100">Thin (100)</option>
                            <option value="300">Light (300)</option>
                            <option value="500">Medium (500)</option>
                            <option value="700">Bold (700)</option>
                            <option value="900">Black (900)</option>
                            <optgroup label="Relative to the parent">
                                <option value="lighter">Lighter</option>
                                <option value="bolder">Bolder</option>
                            </optgroup>
                            
                    </select>
                </ControlField>

                <ButtonGroup 
                    label="font style"
                    property="fontStyle"
                    value={styles.fontStyle}
                    options={['normal', 'italic', 'oblique']}
                    onChange={onStyleChange}
                />

                <SmartDimensionInput 
                    label="font Stretch"
                    value={styles.fontStretch}
                    keywords={FONT_STRETCH}
                    units={['%']}
                    onChange={(val) => onStyleChange('fontStretch', val)}
                />

                <ButtonGroup 
                    label="font Variant"
                    property="fontVariant"
                    value={styles.fontVariant}
                    options={['normal', 'small-caps']}
                    onChange={onStyleChange}
                />

                <ButtonGroup 
                    label="font kerning"
                    property="fontKerning"
                    value={styles.fontKerning}
                    options={['auto', 'normal', 'none']}
                    onChange={onStyleChange}
                />

                {/* Control de Line Height independiente */}
                <SmartDimensionInput 
                    label="Line Height"
                    value={styles.lineHeight}
                    units={['px', 'rem', 'em', '%']}
                    onChange={(val) => onStyleChange('lineHeight', val)}
                />
                {/* Control de Letter Spacing independiente */}
                <SmartDimensionInput 
                    label="Letter Spacing"
                    value={styles.letterSpacing}
                    units={['px', 'rem', 'em']}
                    onChange={(val) => onStyleChange('letterSpacing', val)}
                />
                {/* Control de Word Spacing independiente */}
                <SmartDimensionInput 
                    label="Word Spacing"
                    value={styles.wordSpacing}
                    units={['px', 'rem', 'em']}
                    onChange={(val) => onStyleChange('wordSpacing', val)}
                />

                <ControlField label="Text Align">
                    <select name="text-align" id="text-align"
                        value={styles.textAlign} 
                        onChange={(e) => onStyleChange('textAlign', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 
                        py-1 text-xs text-slate-300 outline-none focus:border-blue-500"
                    >
                        <option value="">None</option>
                        <option value="left">Left</option>
                        <option value="center">Center</option>
                        <option value="right">Right</option>
                        <option value="justify">Justify</option>
                        <option value="start">Start</option>
                        <option value="end">End</option>
                        <option value="match-parent">Match Parent</option>
                        <optgroup label="Block alignment values">
                            <option value="-moz-center">Moz center</option>
                            <option value="-webkit-center">Webkit Center</option>
                        </optgroup>
                    </select>
                </ControlField>
                <ControlField label="Text Align Last">
                    <select name="align-last" id="align-last"
                        value={styles.textAlignLast} 
                        onChange={(e) => onStyleChange('textAlignLast', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 
                        py-1 text-xs text-slate-300 outline-none focus:border-blue-500"
                    >
                        <option value="">None</option>
                        <option value="auto">Auto</option>
                        <option value="left">Left</option>
                        <option value="right">Right</option>
                        <option value="center">Center</option>
                        <option value="justify">Justify</option>
                        <option value="start">Start</option>
                        <option value="end">End</option>
                    </select>

                </ControlField>
                <ControlField label="Text decoration line">
                    <select name="decoration-line" id="decoration-line"
                        value={styles.textDecorationLine} 
                        onChange={(e) => onStyleChange('textDecorationLine', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 
                        py-1 text-xs text-slate-300 outline-none focus:border-blue-500"
                    >
                        <option value="">None</option>
                        <option value="underline">Underline</option>
                        <option value="line-through">Line Through</option>
                        <option value="overline">Overline</option>
                        <option value="blink">Blink</option>
                        <option value="spelling-error">Spelling Error</option>
                        <option value="grammar-error">Grammar Error</option>
                        <optgroup label="Multiple keywords">
                            <option value="underline overline">Decoration Lines</option>
                            <option value="overline underline line-through">Multiple decoration lines</option>
                        </optgroup>
                    </select>
                </ControlField>
                <ControlField label="Text decoration style">
                    <select name="decoration-style" id="decoration-style"
                        value={styles.textDecorationStyle} 
                        onChange={(e) => onStyleChange('textDecorationStyle', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 
                        py-1 text-xs text-slate-300 outline-none focus:border-blue-500"
                    >
                        <option value="">None</option>
                        <option value="solid">Solid</option>
                        <option value="double">Double</option>
                        <option value="dotted">Dotted</option>
                        <option value="dashed">Dashed</option>
                        <option value="wavy">Wavy</option>
                    </select>
                </ControlField>

                <ColorInput 
                    label="Text decoration color"
                    value={styles.textDecorationColor}
                    keywords={TEXT_DECORATION_COLOR}
                    onChange={(val) => onStyleChange('textDecorationColor', val)}
                />

                <ButtonGroup 
                    label="Text transform"
                    property="textTransform"
                    value={styles.textTransform}
                    options={['none', 'capitalize', 'uppercase', 'lowercase']}
                    onChange={onStyleChange}
                />

                {/* Control de Text Indent independiente */}
                <SmartDimensionInput 
                    label="Text Indent"
                    value={styles.textIndent}
                    units={['px', 'rem', 'em', '%', 'mm']}
                    onChange={(val) => onStyleChange('textIndent', val)}
                />

                <ButtonGroup 
                    label="Text overflow"
                    property="textOverflow"
                    value={styles.textOverflow}
                    options={['clip', 'ellipsis']}
                    onChange={onStyleChange}
                />

                <ControlField label="White Space">
                    <select name="white-space" id="white-space"
                        value={styles.whiteSpace} 
                        onChange={(e) => onStyleChange('whiteSpace', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 
                        py-1 text-xs text-slate-300 outline-none focus:border-blue-500"
                    >
                        <option value="">None</option>
                        <option value="normal">Normal</option>
                        <option value="pre">Pre</option>
                        <option value="pre-line">Pre Line</option>
                        <option value="pre-wrap">Pre Wrap</option>
                        
                        <optgroup label="white-space-collapse and text-wrap-mode">
                            <option value="nowrap">No Wrap</option>
                            <option value="wrap">Wrap</option>
                            <option value="break-spaces">Break Spaces</option>
                            <option value="collapse">Collapse</option>
                            <option value="preserve nowrap">Preserve Nowrap</option>
                        </optgroup>
                    </select>

                </ControlField>

                <ButtonGroup 
                    label="Word Break"
                    property="wordBreak"
                    value={styles.wordBreak}
                    options={['normal', 'break-all', 'keep-all']}
                    onChange={onStyleChange}
                />

                <ControlField label="Writing Mode">
                    <select name="writing-mode" id="writing-mode"
                        value={styles.writingMode} 
                        onChange={(e) => onStyleChange('writingMode', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 
                        py-1 text-xs text-slate-300 outline-none focus:border-blue-500"
                    >
                        <option value="">None</option>
                        <option value="horizontal-tb">Horizontal TB</option>
                        <option value="vertical-rl">Vertical RL</option>
                        <option value="vertical-lr">Vertical LR</option>
                        <option value="sideways-rl">Vertical TB</option>
                        <option value="sideways-lr">Vertical BT</option>
                    </select>
                </ControlField>

                <ButtonGroup 
                    label="Direction"
                    property="direction"
                    value={styles.direction}
                    options={['ltr', 'rtl']}
                    onChange={onStyleChange}
                />

                <ButtonGroup 
                    label="Hyphens"
                    property="hyphens"
                    value={styles.hyphens}
                    options={['none', 'manual', 'auto']}
                    onChange={onStyleChange}
                />
            </div>
        </section>
    )
};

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