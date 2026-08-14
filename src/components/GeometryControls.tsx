import React, { useState } from 'react';
import { NavThemeConfig, FillMode, PhoneWallpaper } from '../types';
import { Sliders, Palette, Layers, Sun, Moon, Sparkles, Layout, RotateCcw } from 'lucide-react';
import { DEFAULT_THEME } from '../data/presets';

interface GeometryControlsProps {
  config: NavThemeConfig;
  onChangeConfig: (updates: Partial<NavThemeConfig>) => void;
  onResetCustomShapes?: () => void;
}

export const GeometryControls: React.FC<GeometryControlsProps> = ({
  config,
  onChangeConfig,
  onResetCustomShapes,
}) => {
  const [activeTargetColor, setActiveTargetColor] = useState<'primary' | 'accent' | 'pressed'>('primary');

  const handleResetGeometry = () => {
    onChangeConfig({
      iconSize: DEFAULT_THEME.iconSize,
      strokeWidth: DEFAULT_THEME.strokeWidth,
      iconGap: DEFAULT_THEME.iconGap,
      rotationAngle: DEFAULT_THEME.rotationAngle,
      exportPadding: DEFAULT_THEME.exportPadding,
      fillMode: DEFAULT_THEME.fillMode,
      backShape: DEFAULT_THEME.backShape,
      homeShape: DEFAULT_THEME.homeShape,
      recentsShape: DEFAULT_THEME.recentsShape,
      keyboardShape: DEFAULT_THEME.keyboardShape,
    });
    if (onResetCustomShapes) {
      onResetCustomShapes();
    }
  };

  const handleResetColors = () => {
    onChangeConfig({
      iconColor: DEFAULT_THEME.iconColor,
      secondaryColor: DEFAULT_THEME.secondaryColor,
      activeIconColor: DEFAULT_THEME.activeIconColor,
      useGradient: DEFAULT_THEME.useGradient,
      gradientStart: DEFAULT_THEME.gradientStart,
      gradientEnd: DEFAULT_THEME.gradientEnd,
      enableGlow: DEFAULT_THEME.enableGlow,
      glowColor: DEFAULT_THEME.glowColor,
      glowBlur: DEFAULT_THEME.glowBlur,
      glowSpread: DEFAULT_THEME.glowSpread,
      backShape: DEFAULT_THEME.backShape,
      homeShape: DEFAULT_THEME.homeShape,
      recentsShape: DEFAULT_THEME.recentsShape,
      keyboardShape: DEFAULT_THEME.keyboardShape,
    });
    if (onResetCustomShapes) {
      onResetCustomShapes();
    }
  };

  const handleResetBar = () => {
    onChangeConfig({
      barHeight: DEFAULT_THEME.barHeight,
      barRadius: DEFAULT_THEME.barRadius,
      barBlur: DEFAULT_THEME.barBlur,
      barFloating: DEFAULT_THEME.barFloating,
      barBgColor: DEFAULT_THEME.barBgColor,
      barBorderColor: DEFAULT_THEME.barBorderColor,
      barPaddingHorizontal: DEFAULT_THEME.barPaddingHorizontal,
      backShape: DEFAULT_THEME.backShape,
      homeShape: DEFAULT_THEME.homeShape,
      recentsShape: DEFAULT_THEME.recentsShape,
      keyboardShape: DEFAULT_THEME.keyboardShape,
    });
    if (onResetCustomShapes) {
      onResetCustomShapes();
    }
  };
  const interactionModes: { id: any; label: string }[] = [
    { id: 'pulse-solid', label: 'Solid Circle' },
    { id: 'pulse-ring', label: 'Hollow Ring' },
    { id: 'pulse-double', label: 'Double Ring' },
    { id: 'pulse-square', label: 'Square Pulse' },
    { id: 'pulse-burst', label: 'Burst Ring' },
    { id: 'pulse-diamond', label: 'Diamond' },
    { id: 'pulse-glow', label: 'Soft Glow' },
    { id: 'pulse-sonar', label: 'Sonar' },
    { id: 'pulse-hexagon', label: 'Hexagon' },
    { id: 'pulse-triangle', label: 'Triangle' },
    { id: 'pulse-shockwave', label: 'Shockwave' },
    { id: 'pulse-cross', label: 'Cross' },
  ];

  const fillModes: { id: FillMode; label: string }[] = [
    { id: 'outline', label: 'Outline' },
    { id: 'solid', label: 'Solid Fill' },
    { id: 'gradient', label: 'Gradient' },
    { id: 'duotone', label: 'Duotone' },
  ];

  const wallpapers: { id: PhoneWallpaper; label: string; colorClass: string }[] = [
    { id: 'cyberpunk', label: 'Cyberpunk', colorClass: 'from-purple-900 to-black' },
    { id: 'abstract', label: 'Indigo Abstract', colorClass: 'from-indigo-900 to-slate-950' },
    { id: 'sunset', label: 'Magenta Sunset', colorClass: 'from-pink-900 to-purple-950' },
    { id: 'neon', label: 'Cyan Neon', colorClass: 'from-cyan-900 to-black' },
    { id: 'mesh', label: 'Dark Mesh', colorClass: 'from-purple-950 to-slate-950' },
    { id: 'amoled', label: 'AMOLED Black', colorClass: 'from-black to-slate-950' },
    { id: 'light', label: 'Clean Light', colorClass: 'from-slate-100 to-slate-300' },
  ];

  const quickSwatches = [
    '#bc13fe', // Vibrant Purple
    '#a855f7', // Material Purple
    '#2effff', // Cyber Cyan
    '#ff007f', // Neon Magenta
    '#7ee081', // Emerald
    '#ffd166', // Gold
    '#ffffff', // White
  ];

  return (
    <div className="space-y-6 lg:space-y-8 text-slate-200 text-xs lg:text-sm">
      {/* 1. Geometry & Dimensions */}
      <div className="p-5 lg:p-7 rounded-2xl bg-[#080611] border border-white/10 space-y-4 lg:space-y-5 shadow-inner">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 lg:pb-4">
          <div className="flex items-center gap-2 text-sm lg:text-base font-bold text-white">
            <Sliders className="w-4 h-4 lg:w-5 lg:h-5 text-[#2effff]" />
            <span>Geometry & Dimensions</span>
          </div>
          <button
            type="button"
            onClick={handleResetGeometry}
            className="flex items-center gap-1.5 px-3 py-1.5 lg:px-4 lg:py-2 rounded-xl bg-[#120d22] border border-white/10 hover:border-[#2effff] hover:text-[#2effff] text-slate-300 text-xs lg:text-sm font-mono transition-all cursor-pointer shadow-sm hover:shadow-[0_0_10px_rgba(46,255,255,0.2)]"
            title="Reset Geometry & Dimensions and icons to default state"
          >
            <RotateCcw className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#2effff]" />
            <span>Reset</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Icon Size */}
          <div>
            <div className="flex justify-between mb-1 text-slate-300 font-medium">
              <span>Icon Size</span>
              <span className="font-mono text-[#2effff] font-bold">{config.iconSize}px</span>
            </div>
            <input
              type="range"
              min="16"
              max="44"
              value={config.iconSize}
              onChange={e => onChangeConfig({ iconSize: Number(e.target.value) })}
              className="w-full accent-[#bc13fe] cursor-pointer"
            />
          </div>

          {/* Stroke Width */}
          <div>
            <div className="flex justify-between mb-1 text-slate-300 font-medium">
              <span>Stroke Weight</span>
              <span className="font-mono text-[#2effff] font-bold">{config.strokeWidth}px</span>
            </div>
            <input
              type="range"
              min="1.0"
              max="5.0"
              step="0.5"
              value={config.strokeWidth}
              onChange={e => onChangeConfig({ strokeWidth: Number(e.target.value) })}
              className="w-full accent-[#bc13fe] cursor-pointer"
            />
          </div>

          {/* Icon Gap / Spacing */}
          <div>
            <div className="flex justify-between mb-1 text-slate-300 font-medium">
              <span>Icon Gap Spacing</span>
              <span className="font-mono text-[#2effff] font-bold">{config.iconGap}px</span>
            </div>
            <input
              type="range"
              min="20"
              max="70"
              value={config.iconGap}
              onChange={e => onChangeConfig({ iconGap: Number(e.target.value) })}
              className="w-full accent-[#bc13fe] cursor-pointer"
            />
          </div>

          {/* Rotation Angle */}
          <div>
            <div className="flex justify-between mb-1 text-slate-300 font-medium">
              <span>Rotation Angle</span>
              <span className="font-mono text-[#2effff] font-bold">{config.rotationAngle}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="360"
              step="15"
              value={config.rotationAngle}
              onChange={e => onChangeConfig({ rotationAngle: Number(e.target.value) })}
              className="w-full accent-[#bc13fe] cursor-pointer"
            />
          </div>

          {/* Export Padding (Samsung NavStar Fix) */}
          <div className="sm:col-span-2 p-3 rounded-xl bg-[#120d22] border border-white/10 space-y-1.5">
            <div className="flex justify-between items-center text-slate-300 font-medium">
              <span className="flex items-center gap-1.5 font-bold text-white">
                Export Padding (Samsung NavStar Fix)
              </span>
              <span className="font-mono text-[#2effff] font-bold">{config.exportPadding ?? 10}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="45"
              step="1"
              value={config.exportPadding ?? 10}
              onChange={e => onChangeConfig({ exportPadding: Number(e.target.value) })}
              className="w-full accent-[#bc13fe] cursor-pointer"
            />
            <p className="text-[11px] text-slate-400">
              Adds transparent margin around exported PNG icons so they display properly scaled without clipping in Samsung Good Lock NavStar.
            </p>
          </div>
        </div>

        {/* Fill Mode */}
        <div>
          <label className="block mb-2 font-semibold text-white text-xs lg:text-sm">Fill Mode</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 lg:gap-3">
            {fillModes.map(fm => (
              <button
                key={fm.id}
                onClick={() => onChangeConfig({ fillMode: fm.id })}
                className={`py-2.5 px-3 lg:py-3 lg:px-4 rounded-xl border font-semibold text-center transition-all cursor-pointer min-h-[44px] lg:min-h-[48px] flex items-center justify-center text-xs lg:text-sm ${
                  config.fillMode === fm.id
                    ? 'bg-[#bc13fe] border-[#bc13fe] text-white shadow-[0_0_12px_rgba(188,19,254,0.4)]'
                    : 'bg-[#120d22] border-white/10 text-slate-300 hover:border-[#2effff] hover:text-white'
                }`}
              >
                {fm.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Color Palette & Glow */}
      <div className="p-5 lg:p-7 rounded-2xl bg-[#080611] border border-white/10 space-y-4 lg:space-y-5 shadow-inner">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 lg:pb-4">
          <div className="flex items-center gap-2 text-sm lg:text-base font-bold text-white">
            <Palette className="w-4 h-4 lg:w-5 lg:h-5 text-[#bc13fe]" />
            <span>Colors & Neon Glow</span>
          </div>
          <button
            type="button"
            onClick={handleResetColors}
            className="flex items-center gap-1.5 px-3 py-1.5 lg:px-4 lg:py-2 rounded-xl bg-[#120d22] border border-white/10 hover:border-[#bc13fe] hover:text-[#bc13fe] text-slate-300 text-xs lg:text-sm font-mono transition-all cursor-pointer shadow-sm hover:shadow-[0_0_10px_rgba(188,19,254,0.2)]"
            title="Reset Colors & Glow and icons to default state"
          >
            <RotateCcw className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#bc13fe]" />
            <span>Reset</span>
          </button>
        </div>

        {/* Quick Color Swatches */}
        <div className="bg-[#120d22] p-4 rounded-xl border border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-slate-300 font-bold text-xs tracking-wide">Quick Swatches</label>
            <span className="text-[11px] text-slate-400 font-mono">
              Target: <span className="text-[#2effff] font-semibold capitalize">{activeTargetColor === 'accent' ? 'Accent / Gradient' : activeTargetColor}</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 py-1">
            {quickSwatches.map(hex => (
              <button
                key={hex}
                type="button"
                onClick={() => {
                  if (activeTargetColor === 'primary') {
                    onChangeConfig({ iconColor: hex, gradientStart: hex, glowColor: hex });
                  } else if (activeTargetColor === 'accent') {
                    onChangeConfig({ secondaryColor: hex, gradientEnd: hex });
                  } else {
                    onChangeConfig({ activeIconColor: hex });
                  }
                }}
                className="w-8 h-8 rounded-full border border-white/30 transition-transform hover:scale-110 cursor-pointer shadow-md shrink-0"
                style={{ backgroundColor: hex }}
                title={`Apply ${hex} to ${activeTargetColor}`}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {/* Primary Color Card */}
          <div
            onClick={() => setActiveTargetColor('primary')}
            className={`p-3.5 rounded-xl border transition-all cursor-pointer relative flex flex-col justify-between gap-2.5 ${
              activeTargetColor === 'primary'
                ? 'bg-[#150f28] border-[#bc13fe] shadow-[0_0_12px_rgba(188,19,254,0.3)] ring-1 ring-[#bc13fe]/40'
                : 'bg-[#120d22] border-white/10 hover:border-white/20'
            }`}
          >
            <div className="flex items-center justify-between gap-2 min-w-0">
              <span className="font-bold text-white text-xs sm:text-sm tracking-wide truncate">Primary</span>
              {activeTargetColor === 'primary' && (
                <div className="flex items-center gap-1.5 shrink-0 px-2 py-0.5 rounded-full bg-[#bc13fe]/10 border border-[#bc13fe]/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#bc13fe] animate-pulse" />
                  <span className="text-[10px] text-[#bc13fe] font-mono font-bold uppercase tracking-wider">Active</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/5" onClick={e => e.stopPropagation()}>
              <input
                type="text"
                value={config.iconColor}
                onChange={e =>
                  onChangeConfig({
                    iconColor: e.target.value,
                    gradientStart: e.target.value,
                  })
                }
                placeholder="#bc13fe"
                className="w-20 sm:w-24 bg-[#080611] border border-white/20 focus:border-[#bc13fe] rounded-lg px-2 py-1 text-xs font-mono font-bold text-[#2effff] uppercase outline-none text-center"
              />
              <div className="relative w-8 h-8 rounded-lg overflow-hidden border border-white/20 shrink-0 cursor-pointer hover:scale-105 transition-transform">
                <input
                  type="color"
                  value={config.iconColor && config.iconColor.startsWith('#') && config.iconColor.length === 7 ? config.iconColor : '#bc13fe'}
                  onChange={e =>
                    onChangeConfig({
                      iconColor: e.target.value,
                      gradientStart: e.target.value,
                    })
                  }
                  className="absolute -inset-2 w-12 h-12 cursor-pointer bg-transparent border-0 p-0"
                />
              </div>
            </div>
          </div>

          {/* Secondary / Gradient Color Card */}
          <div
            onClick={() => setActiveTargetColor('accent')}
            className={`p-3.5 rounded-xl border transition-all cursor-pointer relative flex flex-col justify-between gap-2.5 ${
              activeTargetColor === 'accent'
                ? 'bg-[#150f28] border-[#2effff] shadow-[0_0_12px_rgba(46,255,255,0.3)] ring-1 ring-[#2effff]/40'
                : 'bg-[#120d22] border-white/10 hover:border-white/20'
            }`}
          >
            <div className="flex items-center justify-between gap-2 min-w-0">
              <span className="font-bold text-white text-xs sm:text-sm tracking-wide truncate" title="Accent / Gradient">Accent / Gradient</span>
              {activeTargetColor === 'accent' && (
                <div className="flex items-center gap-1.5 shrink-0 px-2 py-0.5 rounded-full bg-[#2effff]/10 border border-[#2effff]/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2effff] animate-pulse" />
                  <span className="text-[10px] text-[#2effff] font-mono font-bold uppercase tracking-wider">Active</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/5" onClick={e => e.stopPropagation()}>
              <input
                type="text"
                value={config.secondaryColor}
                onChange={e =>
                  onChangeConfig({
                    secondaryColor: e.target.value,
                    gradientEnd: e.target.value,
                  })
                }
                placeholder="#2effff"
                className="w-20 sm:w-24 bg-[#080611] border border-white/20 focus:border-[#2effff] rounded-lg px-2 py-1 text-xs font-mono font-bold text-[#2effff] uppercase outline-none text-center"
              />
              <div className="relative w-8 h-8 rounded-lg overflow-hidden border border-white/20 shrink-0 cursor-pointer hover:scale-105 transition-transform">
                <input
                  type="color"
                  value={config.secondaryColor && config.secondaryColor.startsWith('#') && config.secondaryColor.length === 7 ? config.secondaryColor : '#2effff'}
                  onChange={e =>
                    onChangeConfig({
                      secondaryColor: e.target.value,
                      gradientEnd: e.target.value,
                    })
                  }
                  className="absolute -inset-2 w-12 h-12 cursor-pointer bg-transparent border-0 p-0"
                />
              </div>
            </div>
          </div>

          {/* Active / Pressed Color Card */}
          <div
            onClick={() => setActiveTargetColor('pressed')}
            className={`p-3.5 rounded-xl border transition-all cursor-pointer relative flex flex-col justify-between gap-2.5 ${
              activeTargetColor === 'pressed'
                ? 'bg-[#150f28] border-white shadow-[0_0_12px_rgba(255,255,255,0.3)] ring-1 ring-white/40'
                : 'bg-[#120d22] border-white/10 hover:border-white/20'
            }`}
          >
            <div className="flex items-center justify-between gap-2 min-w-0">
              <span className="font-bold text-white text-xs sm:text-sm tracking-wide truncate">Pressed Color</span>
              {activeTargetColor === 'pressed' && (
                <div className="flex items-center gap-1.5 shrink-0 px-2 py-0.5 rounded-full bg-white/10 border border-white/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  <span className="text-[10px] text-white font-mono font-bold uppercase tracking-wider">Active</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/5" onClick={e => e.stopPropagation()}>
              <input
                type="text"
                value={config.activeIconColor}
                onChange={e => onChangeConfig({ activeIconColor: e.target.value })}
                placeholder="#ffffff"
                className="w-20 sm:w-24 bg-[#080611] border border-white/20 focus:border-[#bc13fe] rounded-lg px-2 py-1 text-xs font-mono font-bold text-[#2effff] uppercase outline-none text-center"
              />
              <div className="relative w-8 h-8 rounded-lg overflow-hidden border border-white/20 shrink-0 cursor-pointer hover:scale-105 transition-transform">
                <input
                  type="color"
                  value={config.activeIconColor && config.activeIconColor.startsWith('#') && config.activeIconColor.length === 7 ? config.activeIconColor : '#ffffff'}
                  onChange={e => onChangeConfig({ activeIconColor: e.target.value })}
                  className="absolute -inset-2 w-12 h-12 cursor-pointer bg-transparent border-0 p-0"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Gradient Toggle */}
        <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#120d22] border border-white/10">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#bc13fe]" />
            <span className="font-semibold text-white">Color Gradient</span>
          </div>
          <input
            type="checkbox"
            checked={config.useGradient}
            onChange={e => onChangeConfig({ useGradient: e.target.checked })}
            className="w-4 h-4 accent-[#bc13fe] cursor-pointer"
          />
        </div>

        {/* Glow Toggle & Slider */}
        <div className="p-3.5 rounded-xl bg-[#120d22] border border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-white">Atmospheric Glow</span>
            <input
              type="checkbox"
              checked={config.enableGlow}
              onChange={e => onChangeConfig({ enableGlow: e.target.checked })}
              className="w-4 h-4 accent-[#bc13fe] cursor-pointer"
            />
          </div>
          {config.enableGlow && (
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Glow Intensity</span>
                <span className="font-mono text-[#2effff] font-bold">{config.glowBlur}px</span>
              </div>
              <input
                type="range"
                min="2"
                max="24"
                value={config.glowBlur}
                onChange={e => onChangeConfig({ glowBlur: Number(e.target.value) })}
                className="w-full accent-[#bc13fe] cursor-pointer"
              />
            </div>
          )}
        </div>
      </div>

      {/* 3. Bar Styling & Floating Container */}
      <div className="p-5 rounded-2xl bg-[#080611] border border-white/10 space-y-4 shadow-inner">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Layers className="w-4 h-4 text-[#2effff]" />
            <span>Floating Glass Bar Styling</span>
          </div>
          <button
            type="button"
            onClick={handleResetBar}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#120d22] border border-white/10 hover:border-[#2effff] hover:text-[#2effff] text-slate-300 text-xs font-mono transition-all cursor-pointer shadow-sm hover:shadow-[0_0_10px_rgba(46,255,255,0.2)]"
            title="Reset Floating Bar Styling and icons to default state"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#2effff]" />
            <span>Reset</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Bar Height */}
          <div>
            <div className="flex justify-between mb-1 text-slate-300 font-medium">
              <span>Bar Height</span>
              <span className="font-mono text-[#2effff] font-bold">{config.barHeight}px</span>
            </div>
            <input
              type="range"
              min="36"
              max="64"
              value={config.barHeight}
              onChange={e => onChangeConfig({ barHeight: Number(e.target.value) })}
              className="w-full accent-[#bc13fe] cursor-pointer"
            />
          </div>

          {/* Bar Corner Radius */}
          <div>
            <div className="flex justify-between mb-1 text-slate-300 font-medium">
              <span>Bar Corner Radius</span>
              <span className="font-mono text-[#2effff] font-bold">{config.barRadius}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="32"
              value={config.barRadius}
              onChange={e => onChangeConfig({ barRadius: Number(e.target.value) })}
              className="w-full accent-[#bc13fe] cursor-pointer"
            />
          </div>

          {/* Background Backdrop Blur */}
          <div>
            <div className="flex justify-between mb-1 text-slate-300 font-medium">
              <span>Frosted Glass Blur</span>
              <span className="font-mono text-[#2effff] font-bold">{config.barBlur}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="30"
              value={config.barBlur}
              onChange={e => onChangeConfig({ barBlur: Number(e.target.value) })}
              className="w-full accent-[#bc13fe] cursor-pointer"
            />
          </div>

          {/* Floating Pill Toggle */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-[#120d22] border border-white/10">
            <span className="font-semibold text-white">Floating Pill Bar</span>
            <input
              type="checkbox"
              checked={config.barFloating}
              onChange={e => onChangeConfig({ barFloating: e.target.checked })}
              className="w-4 h-4 accent-[#bc13fe] cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* 4. Phone Wallpaper Selection */}
      <div className="p-5 rounded-2xl bg-[#080611] border border-white/10 space-y-3 shadow-inner">
        <label className="block text-sm font-bold text-white">
          Phone Stage Wallpaper Surface
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {wallpapers.map(wp => (
            <button
              key={wp.id}
              onClick={() => onChangeConfig({ phoneWallpaper: wp.id })}
              className={`p-2.5 rounded-xl border flex items-center gap-2 transition-all cursor-pointer text-left ${
                config.phoneWallpaper === wp.id
                  ? 'bg-[#bc13fe] border-[#bc13fe] text-white shadow-[0_0_12px_rgba(188,19,254,0.4)]'
                  : 'bg-[#120d22] border-white/10 text-slate-300 hover:text-white hover:border-[#2effff]'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-gradient-to-br ${wp.colorClass} border border-white/20`}
              />
              <span className="text-[11px] font-semibold truncate">{wp.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
