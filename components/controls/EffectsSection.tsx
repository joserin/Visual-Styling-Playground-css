import { ControlField } from './ControlField';
import { Sparkles } from 'lucide-react';
import ButtonGroup from '../generalInputs/ButtonGroup';
import SmartDimensionInput from '../generalInputs/SmartDimensionInput';
import PatternInput from '../generalInputs/PatternInput';

export const EffectsSection = ({ styles, onStyleChange }: any) => {

    const STYLE_TRANSFORM = [
        { label: "Rotate", value: "rotate", isFunction: true },
        { label: "RotateX", value: "rotateX", isFunction: true },
        { label: "RotateY", value: "rotateY", isFunction: true },
        { label: "RotateZ", value: "rotateZ", isFunction: true },
        { label: "Translate", value: "translate", isFunction: true },
        { label: "TranslateX", value: "translateX", isFunction: true },
        { label: "TranslateY", value: "translateY", isFunction: true },
        { label: "TranslateZ", value: "translateZ", isFunction: true },
        { label: "Skew", value: "skew", isFunction: true },
        { label: "SkewX", value: "skewX", isFunction: true },
        { label: "SkewY", value: "skewY", isFunction: true },
        { label: "Matrix", value: "matrix", isFunction: true },
        { label: "Matrix3d", value: "matrix3d", isFunction: true },
        { label: "Scale", value: "scale", isFunction: true },
        { label: "ScaleX", value: "scaleX", isFunction: true },
        { label: "ScaleY", value: "scaleY", isFunction: true },
        { label: "ScaleZ", value: "scaleZ", isFunction: true },
    ];
    const STYLE_FILTER = [
        { label: "Rotate", value: "url", isFunction: true },
        { label: "Rotate", value: "blur", isFunction: true },
        { label: "RotateX", value: "brightness", isFunction: true },
        { label: "RotateY", value: "contrast", isFunction: true },
        { label: "RotateZ", value: "grayscale", isFunction: true },
        { label: "Translate", value: "hue-rotate", isFunction: true },
        { label: "Translate", value: "invert", isFunction: true },
        { label: "Translate", value: "opacity", isFunction: true },
        { label: "Translate", value: "saturate", isFunction: true },
        { label: "Translate", value: "sepia", isFunction: true },
    ];

    return(
        <section className="space-y-3">
            <div className="flex items-center gap-2 text-slate-300 text-xs font-bold">
                <Sparkles size={14} /> EFFECTS
            </div>
            <div className="space-y-4 ml-2">

                {/* --- TRANSITIONS --- */}
                <div className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">Transitions</div>
                <ControlField label="Property">
                    <input type="text" placeholder="all, opacity, transform..." value={styles.transitionProperty}
                        onChange={(e) => onStyleChange('transitionProperty', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none" />
                </ControlField>
                
                <div className="grid grid-cols-2 gap-2">
                    <SmartDimensionInput 
                        label="Duration"
                        value={styles.transitionDuration}
                        units={["s", "ms"]}
                        onChange={(val) => onStyleChange('transitionDuration', val)}
                    />
                    <SmartDimensionInput 
                        label="Delay"
                        value={styles.transitionDelay}
                        units={["s", "ms"]}
                        onChange={(val) => onStyleChange('transitionDelay', val)}
                    />
                </div>

                <ControlField label="Timing Function">
                    <select value={styles.transitionTimingFunction} onChange={(e) => onStyleChange('transitionTimingFunction', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none">
                        {['ease', 'linear', 'ease-in', 'ease-out', 'ease-in-out', 'step-start', 'step-end'].map(t => 
                            <option key={t} value={t}>{t}</option>
                        )}
                    </select>
                </ControlField>

                <hr className="border-slate-800" />

                {/* --- ANIMATIONS --- */}
                <div className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">Animations</div>
                <ControlField label="Animation Name">
                    <input type="text" placeholder="kf-name" value={styles.animationName}
                        onChange={(e) => onStyleChange('animationName', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none" />
                </ControlField>

                <div className="grid grid-cols-2 gap-2">
                    <SmartDimensionInput 
                        label="Duration"
                        value={styles.animationDuration}
                        units={["s", "ms"]}
                        onChange={(val) => onStyleChange('animationDuration', val)}
                    />
                    <ControlField label="Iteration Count">
                        <input type="text" placeholder="1 or infinite" value={styles.animationIterationCount}
                            onChange={(e) => onStyleChange('animationIterationCount', e.target.value)}
                            className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none" />
                    </ControlField>
                </div>

                <ControlField label="Direction">
                    <select value={styles.animationDirection} onChange={(e) => onStyleChange('animationDirection', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none">
                        <option value="normal">Normal</option>
                        <option value="reverse">Reverse</option>
                        <option value="alternate">Alternate</option>
                        <option value="alternate-reverse">Alternate Reverse</option>
                    </select>
                </ControlField>

                <ButtonGroup 
                    label="Fill Mode"
                    property="animationFillMode"
                    value={styles.animationFillMode}
                    options={["none", "forwards", "backwards", "both"]}
                    onChange={onStyleChange}
                />

                <ButtonGroup 
                    label="Play State"
                    property="animationPlayState"
                    value={styles.animationPlayState}
                    options={["running", "paused"]}
                    onChange={onStyleChange}
                />

                <hr className="border-slate-800" />

                {/* --- TRANSFORMS & FILTERS --- */}
                <div className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">Visual Filters</div>

                <PatternInput 
                    label="Transform"
                    value={styles.transform}
                    options={STYLE_TRANSFORM}
                    defaultContent="none"
                    onChange={(val) => onStyleChange('transform', val)}
                />

                <PatternInput 
                    label="Filter"
                    value={styles.filter}
                    options={STYLE_FILTER}
                    defaultContent="none"
                    onChange={(val) => onStyleChange('filter', val)}
                />

                <PatternInput 
                    label="Backdrop Filter"
                    value={styles.backdropFilter}
                    options={STYLE_FILTER}
                    defaultContent="none"
                    onChange={(val) => onStyleChange('backdropFilter', val)}
                />

                <ControlField label="Box Shadow">
                    <input type="text" placeholder="0 4px 6px rgba(0,0,0,0.1)" value={styles.boxShadow}
                        onChange={(e) => onStyleChange('boxShadow', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-[10px] text-slate-300 outline-none" />
                </ControlField>

                <ControlField label="Mix Blend Mode">
                    <select value={styles.mixBlendMode} onChange={(e) => onStyleChange('mixBlendMode', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300 outline-none">
                        {['normal', 'multiply', 'screen', 'overlay', 'darken', 'lighten', 'color-dodge', 
                            'color-burn', 'hard-light', 'soft-light', 'difference', 'exclusion', 
                            'hue', 'saturation', 'color', 'luminosity', 'plus-darker', 'plus-lighter'].map(m => 
                            <option key={m} value={m}>{m}</option>
                        )}
                    </select>
                </ControlField>

            </div>
        </section>
    )
}