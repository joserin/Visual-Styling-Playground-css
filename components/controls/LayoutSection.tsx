import { ControlField } from './ControlField';
import { Layout } from 'lucide-react';
import ButtonGroup from '../generalInputs/ButtonGroup';
import SmartDimensionInput from '../generalInputs/SmartDimensionInput';

export const LayoutSection = ({ styles, onStyleChange }: any) => {

    const STYLE_WIDTH = [
        { label: "Max Content", value: "max-content" },
        { label: "Min Content", value: "min-content" },
        { label: "Fit Content", value: "fit-content" },
        { label: "Auto", value: "auto" },
        { label: "Stretch", value: "stretch" },
        { label: "Anchor Size", value: "anchor-size", isFunction: true },
    ];
    const STYLE_FLEX_BASIS_BASIC = [
        { label: "Auto", value: "auto" },
        { label: "Max Content", value: "max-content" },
        { label: "Min Content", value: "min-content" },
        { label: "Fit Content", value: "fit-content" },
    ];
    
    return (
        <section className="space-y-3">
            <div className="flex items-center gap-2 text-slate-300 text-xs font-bold">
                <Layout size={14} /> LAYOUT
            </div>
            <div className="space-y-4 ml-2">
                {/* --- DISPLAY & BOX MODEL --- */}
                <ControlField label="Display">
                    <select 
                        value={styles.display} 
                        onChange={(e) => onStyleChange('display', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs 
                            text-slate-300 outline-none focus:border-blue-500">
                        <option value="block">Block</option>
                        <option value="inline">Inline</option>
                        <option value="inline-block">Inline Block</option>
                        <option value="flex">Flex</option>
                        <option value="grid">Grid</option>
                        <option value="inline-flex">Inline Flex</option>
                        <option value="flow-root">Flow Root</option>
                        <optgroup label="Box suppression">
                            <option value="contents">Contents</option>
                            <option value="none">None</option>
                        </optgroup>
                        <optgroup label="Multi Keyword">
                            <option value="block flex">Block Flex</option>
                            <option value="block flow">Block Flow</option>
                            <option value="block grid">Block Grid</option>
                            <option value="block table">Block Table</option>
                            <option value="inline flex">Inline Flex</option>
                            <option value="inline flow">Inline Flow</option>
                        </optgroup>
                        <optgroup label="Other Values">
                            <option value="table">Table</option>
                            <option value="table-row">Table Row</option>
                            <option value="list-item">List Item</option>
                        </optgroup>
                        
                    </select>
                </ControlField>

                <ButtonGroup 
                    label="Box Sizing"
                    property="boxSizing"
                    value={styles.boxSizing}
                    options={["content-box", "border-box"]}
                    onChange={onStyleChange}
                />

                <div className="grid grid-cols-1 gap-2">
                    <SmartDimensionInput 
                        label="Width"
                        value={styles.width}
                        keywords={STYLE_WIDTH}
                        units={['px', 'rem', 'em', '%']}
                        onChange={(val) => onStyleChange('width', val)}
                    />
                    <SmartDimensionInput 
                        label="Height"
                        value={styles.height}
                        keywords={STYLE_WIDTH}
                        units={['px', 'rem', 'em', '%']}
                        onChange={(val) => onStyleChange('height', val)}
                    />
                    <SmartDimensionInput 
                        label="Min Width"
                        value={styles.minWidth}
                        keywords={STYLE_WIDTH}
                        units={['px', 'rem', 'em', '%']}
                        onChange={(val) => onStyleChange('minWidth', val)}
                    />
                    <SmartDimensionInput 
                        label="Max Width"
                        value={styles.maxWidth}
                        keywords={STYLE_WIDTH}
                        units={['px', 'rem', 'em', '%']}
                        onChange={(val) => onStyleChange('maxWidth', val)}
                    />
                    <SmartDimensionInput 
                        label="Min Height"
                        value={styles.minHeight}
                        keywords={STYLE_WIDTH}
                        units={['px', 'rem', 'em', '%']}
                        onChange={(val) => onStyleChange('minHeight', val)}
                    />
                    <SmartDimensionInput 
                        label="Max Height"
                        value={styles.maxHeight}
                        keywords={STYLE_WIDTH}
                        units={['px', 'rem', 'em', '%']}
                        onChange={(val) => onStyleChange('maxHeight', val)}
                    />
                </div>

                <ControlField label="Aspect Ratio">
                    <input type="text" value={styles.aspectRatio} placeholder="1 / 1"
                        onChange={(e) => onStyleChange('aspectRatio', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none focus:border-blue-500" />
                </ControlField>

                <div className="grid grid-cols-2 gap-2">
                    <ControlField label="Margin">
                        <input type="text" value={styles.margin || '0px'} placeholder="0px" onChange={(e) => onStyleChange('margin', e.target.value)}
                            className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none" />
                    </ControlField>
                    <ControlField label="Padding">
                        <input type="text" value={styles.padding || '0px'} placeholder="0px" onChange={(e) => onStyleChange('padding', e.target.value)}
                            className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none" />
                    </ControlField>
                </div>

                <hr className="border-slate-800" />

                {/* --- POSITIONING --- */}

                <ControlField label="Position">
                    <select value={styles.position} onChange={(e) => onStyleChange('position', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none">
                        <option value="static">Static</option>
                        <option value="relative">Relative</option>
                        <option value="absolute">Absolute</option>
                        <option value="fixed">Fixed</option>
                        <option value="sticky">Sticky</option>
                    </select>
                </ControlField>

                <div className="grid grid-cols-2 gap-2">
                    <SmartDimensionInput 
                        label="Top"
                        value={styles.top}
                        units={['px', 'rem', 'em', '%']}
                        onChange={(val) => onStyleChange('top', val)}
                    />
                    <SmartDimensionInput 
                        label="Bottom"
                        value={styles.bottom}
                        units={['px', 'rem', 'em', '%']}
                        onChange={(val) => onStyleChange('bottom', val)}
                    />
                    <SmartDimensionInput 
                        label="Left"
                        value={styles.left}
                        units={['px', 'rem', 'em', '%']}
                        onChange={(val) => onStyleChange('left', val)}
                    />
                    <SmartDimensionInput 
                        label="Right"
                        value={styles.right}
                        units={['px', 'rem', 'em', '%']}
                        onChange={(val) => onStyleChange('right', val)}
                    />
                </div>

                <ControlField label="Z-Index">
                    <input type="number" value={styles.zIndex} onChange={(e) => onStyleChange('zIndex', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none" />
                </ControlField>

                <ButtonGroup 
                    label="Table Layout"
                    property="tableLayout"
                    value={styles.tableLayout}
                    options={["auto", "fixed"]}
                    onChange={onStyleChange}
                />

                <ButtonGroup 
                    label="Float"
                    property="float"
                    value={styles.float}
                    options={["left", "right", "none"]}
                    onChange={onStyleChange}
                />

                <ControlField label="Clear">
                    <select value={styles.clear} onChange={(e) => onStyleChange('clear', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none">
                        <option value="none">None</option>
                        <option value="left">Left</option>
                        <option value="right">Right</option>
                        <option value="both">Both</option>
                        <option value="inline-start">Inline Start</option>
                        <option value="inline-end">Inline End</option>
                    </select>
                </ControlField>

                <hr className="border-slate-800" />

                {/* --- FLEXBOX & GRID --- */}

                <ControlField label="Flex Direction">
                    <select value={styles.flexDirection} onChange={(e) => onStyleChange('flexDirection', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none">
                        <option value="row">Row</option>
                        <option value="row-reverse">Row Reverse</option>
                        <option value="column">Column</option>
                        <option value="column-reverse">Column Reverse</option>
                    </select>
                </ControlField>

                <ButtonGroup 
                    label="Flex Wrap"
                    property="flexWrap"
                    value={styles.flexWrap}
                    options={["nowrap", "wrap", "wrap-reverse"]}
                    onChange={onStyleChange}
                />

                <ControlField label="Flex Grow">
                    <input type="number" value={styles.flexGrow} min={0}
                        onChange={(e) => onStyleChange('flexGrow', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none" />
                </ControlField>

                <ControlField label="Flex Shrink">
                    <input type="number" value={styles.flexShrink} min={0}
                        onChange={(e) => onStyleChange('flexShrink', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none" />
                </ControlField>

                <SmartDimensionInput 
                    label="Flex Basis"
                    value={styles.flexBasis}
                    keywords={STYLE_FLEX_BASIS_BASIC}
                    units={['px', 'rem', 'em', '%']}
                    onChange={(val) => onStyleChange('flexBasis', val)}
                />

                <ControlField label="Justify Content">
                    <select value={styles.justifyContent} onChange={(e) => onStyleChange('justifyContent', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none">
                        <option value="flex-start">Flex Start</option>
                        <option value="flex-end">Flex End</option>
                        <option value="center">Center</option>
                        <option value="start">Start</option>
                        <option value="end">End</option>
                        <option value="left">Left</option>
                        <option value="right">Right</option>

                        <optgroup label="Distributed alignment">
                            <option value="space-between">Space Between</option>
                            <option value="space-around">Space Around</option>
                            <option value="space-evenly">Space Evenly</option>
                            <option value="stretch">Stretch</option>
                        </optgroup>

                        <optgroup label="Overflow alignment">
                            <option value="safe center">Safe Center</option>
                            <option value="unsafe center">Unsafe Center</option>
                        </optgroup>
                        
                    </select>
                </ControlField>

                <ControlField label="Align Items">
                    <select value={styles.alignItems} onChange={(e) => onStyleChange('alignItems', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none">
                        <option value="stretch">Stretch</option>
                        <option value="normal">Normal</option>

                        <optgroup label="Positional alignment">
                            <option value="center">Center</option>
                            <option value="start">Start</option>
                            <option value="end">End</option>
                            <option value="flex-start">Flex Start</option>
                            <option value="flex-end">Flex End</option>
                            <option value="self-start">Self Start</option>
                            <option value="self-end">Self End</option>
                            <option value="anchor-center">Anchor Center</option>
                        </optgroup>

                        <optgroup label="Baseline alignment">
                            <option value="baseline">Baseline</option>
                            <option value="first baseline">First Baseline</option>
                            <option value="last baseline">Last Baseline</option>
                        </optgroup>

                        <optgroup label="Overflow alignment">
                            <option value="safe center">Safe Center</option>
                            <option value="unsafe center">Unsafe Center</option>
                        </optgroup>
                        
                    </select>
                </ControlField>

                <ControlField label="Align Self">
                    <select value={styles.alignSelf} onChange={(e) => onStyleChange('alignSelf', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none">
                        <option value="auto">Auto</option>
                        <option value="normal">Normal</option>

                        <optgroup label="Positional alignment">
                            <option value="center">Center</option>
                            <option value="start">Start</option>
                            <option value="end">End</option>
                            <option value="flex-start">Flex Start</option>
                            <option value="flex-end">Flex End</option>
                            <option value="self-start">Self Start</option>
                            <option value="self-end">Self End</option>
                            <option value="anchor-center">Anchor Center</option>
                        </optgroup>

                        <optgroup label="Baseline alignment">
                            <option value="baseline">Baseline</option>
                            <option value="first baseline">First Baseline</option>
                            <option value="last baseline">Last Baseline</option>
                            <option value="stretch">Stretch</option>
                        </optgroup>

                        <optgroup label="Overflow alignment">
                            <option value="safe center">Safe Center</option>
                            <option value="unsafe center">Unsafe Center</option>
                        </optgroup>
                        
                    </select>
                </ControlField>

                <ControlField label="Grid Template (Cols/Rows)">
                    <div className="space-y-2">
                        <input type="text" placeholder="Cols (e.g. 1fr 1fr)" value={styles.gridTemplateColumns} 
                            onChange={(e) => onStyleChange('gridTemplateColumns', e.target.value)}
                            className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-[10px] text-slate-300 outline-none" />
                        <input type="text" placeholder="Rows (e.g. auto 1fr)" value={styles.gridTemplateRows} 
                            onChange={(e) => onStyleChange('gridTemplateRows', e.target.value)}
                            className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-[10px] text-slate-300 outline-none" />
                    </div>
                </ControlField>

                <SmartDimensionInput 
                    label="Gap"
                    value={styles.gap}
                    units={['px', 'rem', 'em', '%']}
                    onChange={(val) => onStyleChange('gap', val)}
                />

                <hr className="border-slate-800" />

                {/* --- OTHERS --- */}
                <ControlField label="Overflow">
                    <select value={styles.overflow} onChange={(e) => onStyleChange('overflow', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none">
                        <option value="visible">Visible</option>
                        <option value="hidden">Hidden</option>
                        <option value="clip">Clip</option>
                        <option value="scroll">Scroll</option>
                        <option value="auto">Auto</option>
                        <option value="hidden visible">Hidden Visible</option>
                    </select>
                </ControlField>

                <ControlField label="Object Fit">
                    <select value={styles.objectFit} onChange={(e) => onStyleChange('objectFit', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none">
                        <option value="fill">Fill</option>
                        <option value="contain">Contain</option>
                        <option value="cover">Cover</option>
                        <option value="none">None</option>
                        <option value="scale-down">Scale Down</option>
                    </select>
                </ControlField>
            </div>
        </section>
    )
};