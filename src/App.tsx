import React, { useState } from 'react';
import { NavThemeConfig, SynthesizedShape } from './types';
import { DEFAULT_THEME, DEFAULT_CUSTOM_SHAPES } from './data/presets';
import { Header } from './components/Header';
import { PresetBar } from './components/PresetBar';
import { IconShapeSelector } from './components/IconShapeSelector';
import { GeometryControls } from './components/GeometryControls';
import { PhoneMockup } from './components/PhoneMockup';
import { InteractionRipple } from './components/InteractionRipple';
import { ExportPanel } from './components/ExportPanel';
import { HowItWorks } from './components/HowItWorks';
import { FaqSection } from './components/FaqSection';
import { AiStudioModal } from './components/AiStudioModal';
import { NavSvgIcon } from './components/NavSvgIcon';
import { Sparkles, Wand2, RefreshCw, Layers, ShieldCheck, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [config, setConfig] = useState<NavThemeConfig>(DEFAULT_THEME);
  const [activeButton, setActiveButton] = useState<'back' | 'home' | 'recents' | 'keyboard' | null>(null);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [studioTab, setStudioTab] = useState<'shapes' | 'geometry'>('shapes');
  const [customSynthesizedShapes, setCustomSynthesizedShapes] = useState<SynthesizedShape[]>(DEFAULT_CUSTOM_SHAPES);

  const handleUpdateConfig = (updates: Partial<NavThemeConfig>) => {
    setConfig(prev => ({ ...prev, ...updates }));
  };

  const registerSynthesizedShape = (shape: SynthesizedShape) => {
    setCustomSynthesizedShapes(prev => {
      // Prevent duplicates by checking name and paths
      const exists = prev.find(s => 
        s.name === shape.name && 
        s.customBackPath === shape.customBackPath && 
        s.customHomePath === shape.customHomePath
      );
      if (exists) return prev;
      return [shape, ...prev];
    });
  };

  const handlePressButton = (button: 'back' | 'home' | 'recents' | 'keyboard') => {
    setActiveButton(button);
    setTimeout(() => setActiveButton(null), 300);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#07050d] text-slate-100 font-sans relative overflow-x-hidden selection:bg-[#bc13fe] selection:text-white">
      {/* Ambient purple & cyan background glows */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#bc13fe]/15 blur-[120px]" />
        <div className="absolute top-1/3 -right-32 w-96 h-96 rounded-full bg-[#2effff]/10 blur-[140px]" />
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 rounded-full bg-[#8b5cf6]/10 blur-[130px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Header */}
        <Header
          onOpenAiModal={() => setIsAiModalOpen(true)}
          onScrollToSection={scrollToSection}
        />

        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch my-4 sm:my-8">
          {/* Hero Copy Left */}
          <div className="lg:col-span-7 flex flex-col justify-between p-5 sm:p-8 lg:p-10 rounded-3xl bg-[#0f0b1a]/90 border border-[#a855f7]/30 backdrop-blur-xl shadow-[0_0_40px_rgba(168,85,247,0.15)] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#bc13fe]/10 to-transparent rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 lg:px-4 lg:py-2 rounded-full bg-[#bc13fe]/15 border border-[#bc13fe]/40 text-[#d8b4fe] text-[11px] sm:text-xs lg:text-sm font-semibold tracking-wide mb-4 sm:mb-6 lg:mb-8 shadow-[0_0_12px_rgba(188,19,254,0.2)]">
                <Sparkles className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#2effff] animate-pulse" />
                <span>NavForge 2.0 // Android Navigation Studio</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-[1.08] lg:leading-[1.08]">
                Design Iconic <br />
                <span className="text-[#2effff]">
                  Navigation Bars
                </span>
              </h1>

              <p className="mt-3 sm:mt-5 lg:mt-6 text-slate-300 text-xs sm:text-base lg:text-lg xl:text-xl leading-relaxed max-w-2xl">
                Create custom, high-fidelity Android 4-button navigation icons. Customize shapes, stroke metrics, colors, and neon glows with real-time interactive previews and instant code exports.
              </p>
            </div>

            {/* Hero CTAs & Metrics */}
            <div className="relative z-10 mt-6 sm:mt-8 lg:mt-10 pt-5 sm:pt-6 lg:pt-8 border-t border-white/10 space-y-4 sm:space-y-6">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 lg:gap-4">
                <button
                  onClick={() => setIsAiModalOpen(true)}
                  className="flex items-center justify-center gap-2.5 px-6 py-3.5 lg:px-8 lg:py-4.5 rounded-2xl bg-gradient-to-r from-[#bc13fe] to-[#8b5cf6] hover:from-[#d8b4fe] hover:to-[#bc13fe] text-white font-bold text-xs sm:text-sm lg:text-base shadow-[0_0_20px_rgba(188,19,254,0.4)] hover:shadow-[0_0_30px_rgba(188,19,254,0.6)] min-h-[44px] lg:min-h-[52px] transition-all cursor-pointer"
                >
                  <Wand2 className="w-4 h-4 lg:w-5 lg:h-5 text-white shrink-0" />
                  <span>AI Shape Synthesizer</span>
                </button>
                <button
                  onClick={() => scrollToSection('presets')}
                  className="flex items-center justify-center gap-2.5 px-6 py-3.5 lg:px-8 lg:py-4.5 rounded-2xl bg-[#171226] hover:bg-[#231a38] border border-[#a855f7]/40 text-[#2effff] font-semibold text-xs sm:text-sm lg:text-base transition-all cursor-pointer shadow-[0_0_15px_rgba(46,255,255,0.1)] hover:border-[#2effff] min-h-[44px] lg:min-h-[52px]"
                >
                  <Sparkles className="w-4 h-4 lg:w-5 lg:h-5 text-[#2effff] shrink-0" />
                  <span>Browse Presets</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 lg:gap-4 pt-2">
                <div className="p-3 sm:p-4 lg:p-5 rounded-2xl bg-[#140f24]/80 border border-white/10 text-center sm:text-left">
                  <strong className="block text-lg sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-[#2effff]">100+</strong>
                  <span className="text-[11px] sm:text-xs lg:text-sm text-slate-400">Custom Shapes</span>
                </div>
                <div className="p-3 sm:p-4 lg:p-5 rounded-2xl bg-[#140f24]/80 border border-white/10 text-center sm:text-left">
                  <strong className="block text-lg sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-[#bc13fe]">SVG & XML</strong>
                  <span className="text-[11px] sm:text-xs lg:text-sm text-slate-400">Vector Exports</span>
                </div>
                <div className="p-3 sm:p-4 lg:p-5 rounded-2xl bg-[#140f24]/80 border border-white/10 text-center sm:text-left">
                  <strong className="block text-lg sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-[#2effff]">Gemini AI</strong>
                  <span className="text-[11px] sm:text-xs lg:text-sm text-slate-400">Prompt Blocks</span>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Stage Right - Live Phone Preview */}
          <div className="lg:col-span-5 p-5 sm:p-8 lg:p-10 rounded-3xl bg-[#0f0b1a]/90 border border-[#a855f7]/30 shadow-[0_0_40px_rgba(168,85,247,0.15)] flex flex-col justify-center items-center relative overflow-hidden backdrop-blur-xl">
            <div className="w-full flex justify-between items-center mb-4 sm:mb-6 lg:mb-8 px-1 sm:px-2">
              <span className="text-[11px] sm:text-xs lg:text-sm font-semibold text-[#d8b4fe] flex items-center gap-2">
                <span className="w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-full bg-[#2effff] animate-ping" />
                Live Interactive Stage
              </span>
              <span className="text-[10px] sm:text-xs lg:text-sm font-mono text-[#2effff] bg-[#2effff]/10 px-2.5 py-1 lg:px-3.5 lg:py-1.5 rounded-full border border-[#2effff]/30 font-semibold">
                60 FPS
              </span>
            </div>
            <PhoneMockup
              config={config}
              activeButton={activeButton}
              onPressButton={handlePressButton}
              orientation={config.orientation}
              onToggleOrientation={() =>
                handleUpdateConfig({
                  orientation: config.orientation === 'portrait' ? 'landscape' : 'portrait',
                })
              }
            />
          </div>
        </section>

        {/* Preset Selector */}
        <PresetBar
          currentConfig={config}
          onSelectConfig={newConfig => setConfig(newConfig)}
        />

        {/* Main Studio Editor Section */}
        <main id="studio" className="my-6 sm:my-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Editor Controls Left (7 Cols) */}
          <div className="lg:col-span-7 p-4 sm:p-6 lg:p-8 rounded-3xl bg-[#0f0b1a]/90 border border-[#a855f7]/30 space-y-5 sm:space-y-6 lg:space-y-8 shadow-[0_0_30px_rgba(168,85,247,0.1)] backdrop-blur-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4 sm:pb-5 lg:pb-6">
              <div>
                <h3 className="text-base sm:text-lg lg:text-2xl font-bold text-white flex items-center gap-2.5">
                  <Layers className="w-5 h-5 lg:w-6 lg:h-6 text-[#bc13fe]" />
                  <span>Studio Customizer</span>
                </h3>
                <p className="text-[11px] sm:text-xs lg:text-sm text-slate-400 mt-1">
                  Select icon geometries or adjust stroke width, colors, glow, and floating bar styles.
                </p>
              </div>

              {/* Studio Tabs */}
              <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#171226] border border-white/10 w-full sm:w-auto">
                <button
                  onClick={() => setStudioTab('shapes')}
                  className={`flex-1 sm:flex-initial px-4 py-2 lg:px-6 lg:py-3 text-xs lg:text-sm font-mono-code font-bold uppercase transition-all cursor-pointer rounded-xl min-h-[44px] lg:min-h-[48px] flex items-center justify-center ${
                    studioTab === 'shapes'
                      ? 'bg-[#bc13fe] text-black shadow-[0_0_10px_#bc13fe]'
                      : 'text-[#e0e0e6]/60 hover:text-white'
                  }`}
                >
                  Glyph Shapes
                </button>
                <button
                  onClick={() => setStudioTab('geometry')}
                  className={`flex-1 sm:flex-initial px-4 py-2 lg:px-6 lg:py-3 text-xs lg:text-sm font-mono-code font-bold uppercase transition-all cursor-pointer rounded-xl min-h-[44px] lg:min-h-[48px] flex items-center justify-center ${
                    studioTab === 'geometry'
                      ? 'bg-[#bc13fe] text-black shadow-[0_0_10px_#bc13fe]'
                      : 'text-[#e0e0e6]/60 hover:text-white'
                  }`}
                >
                  Style & Matrix
                </button>
              </div>
            </div>

            {/* Studio Tab Content */}
            {studioTab === 'shapes' ? (
              <IconShapeSelector
                config={config}
                onChangeConfig={handleUpdateConfig}
                customSynthesizedShapes={customSynthesizedShapes}
                registerSynthesizedShape={registerSynthesizedShape}
              />
            ) : (
              <GeometryControls
                config={config}
                onChangeConfig={handleUpdateConfig}
                onResetCustomShapes={() => setCustomSynthesizedShapes(DEFAULT_CUSTOM_SHAPES)}
              />
            )}
          </div>

          {/* Standalone Live Bar & Quick Testing Right (5 Cols) */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-20">
            {/* Standalone Bar Canvas Card */}
            <div className="p-4 sm:p-6 lg:p-7 rounded-3xl bg-[#0f0b1a]/90 border border-[#a855f7]/30 space-y-4 lg:space-y-5 shadow-[0_0_30px_rgba(168,85,247,0.1)] backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 lg:pb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-full bg-[#2effff] animate-pulse shadow-[0_0_8px_#2effff]" />
                  <h3 className="text-xs lg:text-sm font-mono-code font-bold text-[#2effff] uppercase tracking-widest">
                    LIVE_RENDER_STAGE
                  </h3>
                </div>
                <button
                  onClick={() => setConfig(DEFAULT_THEME)}
                  className="flex items-center gap-1.5 text-xs lg:text-sm font-mono-code bg-[#171226] border border-white/10 px-3 py-1.5 lg:px-4 lg:py-2 rounded-xl text-[#e0e0e6]/80 hover:text-[#2effff] hover:border-[#2effff] transition-all cursor-pointer uppercase"
                  title="Reset to default theme"
                >
                  <RefreshCw className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                  <span>RESET</span>
                </button>
              </div>

              {/* Bar Canvas Frame */}
              <div className="relative py-8 px-2 sm:py-12 sm:px-6 lg:py-16 lg:px-8 rounded-2xl bg-[#080611] border border-white/10 flex items-center justify-center overflow-x-auto">
                {/* Live Standalone Navigation Bar */}
                <div
                  className="relative z-10 max-w-full flex items-center justify-center transition-all duration-200 shadow-[0_0_25px_rgba(188,19,254,0.3)] shrink-0"
                  style={{
                    backgroundColor: config.barBgColor,
                    borderColor: config.barBorderColor,
                    borderWidth: '1px',
                    borderStyle: 'solid',
                    backdropFilter: `blur(${config.barBlur}px)`,
                    borderRadius: `${config.barRadius}px`,
                    height: `${config.barHeight}px`,
                    paddingLeft: `clamp(8px, ${config.barPaddingHorizontal}px, 24px)`,
                    paddingRight: `clamp(8px, ${config.barPaddingHorizontal}px, 24px)`,
                    gap: `clamp(6px, ${config.iconGap}px, 40px)`,
                  }}
                >
                  {/* Back Icon */}
                  <button
                    onClick={() => handlePressButton('back')}
                    className="relative p-1.5 sm:p-2 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform active:scale-95 shrink-0 min-w-[32px] min-h-[32px] lg:min-w-[40px] lg:min-h-[40px]"
                  >
                    <NavSvgIcon
                      type="back"
                      config={config}
                      isActive={activeButton === 'back'}
                    />
                    {activeButton === 'back' && <InteractionRipple config={config} />}
                  </button>

                  {/* Home Icon */}
                  <button
                    onClick={() => handlePressButton('home')}
                    className="relative p-1.5 sm:p-2 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform active:scale-95 shrink-0 min-w-[32px] min-h-[32px] lg:min-w-[40px] lg:min-h-[40px]"
                  >
                    <NavSvgIcon
                      type="home"
                      config={config}
                      isActive={activeButton === 'home'}
                    />
                    {activeButton === 'home' && <InteractionRipple config={config} />}
                  </button>

                  {/* Recents Icon */}
                  <button
                    onClick={() => handlePressButton('recents')}
                    className="relative p-1.5 sm:p-2 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform active:scale-95 shrink-0 min-w-[32px] min-h-[32px] lg:min-w-[40px] lg:min-h-[40px]"
                  >
                    <NavSvgIcon
                      type="recents"
                      config={config}
                      isActive={activeButton === 'recents'}
                    />
                    {activeButton === 'recents' && <InteractionRipple config={config} />}
                  </button>

                  {/* Keyboard Icon */}
                  <button
                    onClick={() => handlePressButton('keyboard')}
                    className="relative p-1.5 sm:p-2 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform active:scale-95 shrink-0 min-w-[32px] min-h-[32px] lg:min-w-[40px] lg:min-h-[40px]"
                  >
                    <NavSvgIcon
                      type="keyboard"
                      config={config}
                      isActive={activeButton === 'keyboard'}
                    />
                    {activeButton === 'keyboard' && <InteractionRipple config={config} />}
                  </button>
                </div>
              </div>

              {/* Individual Icon Preview Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 lg:gap-3.5 pt-2">
                {[
                  { name: 'Back', type: 'back' as const, shape: config.backShape, id: 'icon-back' },
                  { name: 'Home', type: 'home' as const, shape: config.homeShape, id: 'icon-home' },
                  { name: 'Recents', type: 'recents' as const, shape: config.recentsShape, id: 'icon-recents' },
                  { name: 'Keyboard', type: 'keyboard' as const, shape: config.keyboardShape, id: 'icon-keyboard' },
                ].map(item => (
                  <div
                    key={item.type}
                    id={item.id}
                    className="p-2.5 sm:p-3.5 lg:p-4 rounded-2xl bg-[#080611] border border-white/10 flex flex-col items-center justify-center text-center space-y-2 lg:space-y-2.5 shadow-inner overflow-hidden min-h-[90px] lg:min-h-[110px]"
                  >
                    <div className="w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center shrink-0">
                      <NavSvgIcon type={item.type} config={config} id={`${item.id}-svg`} />
                    </div>
                    <div className="w-full min-w-0 px-1">
                      <span className="block text-[10px] sm:text-[11px] lg:text-xs font-mono-code font-bold text-[#e0e0e6] truncate">
                        {item.name}
                      </span>
                      <span className="block text-[9px] sm:text-[10px] lg:text-xs font-mono-code text-[#2effff] capitalize truncate">
                        {item.shape}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>

        {/* Code Export & Prompt Blocks */}
        <ExportPanel config={config} onChangeConfig={handleUpdateConfig} />

        {/* Workflow & FAQ */}
        <HowItWorks />
        <FaqSection />

        {/* Footer */}
        <footer className="mt-16 pt-8 pb-12 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-code text-[#e0e0e6]/60">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-[#bc13fe] to-[#2effff] flex items-center justify-center text-black font-extrabold text-xs shadow-[0_0_12px_#bc13fe]">
              N
            </div>
            <span className="font-bold text-white uppercase tracking-wider">NAVFORGE STUDIO</span>
            <span>// v2.0 NEON</span>
          </div>
          <div className="flex items-center gap-1.5 text-[#e0e0e6]/70">
            <span>Crafted for <span className="text-[#2effff] font-semibold">AI_STUDIO</span> with</span>
            <Heart className="w-3.5 h-3.5 text-[#bc13fe] fill-[#bc13fe] inline mx-0.5" />
          </div>
        </footer>
      </div>

      {/* AI Theme Studio Modal */}
      <AiStudioModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        onApplyTheme={newTheme => handleUpdateConfig(newTheme)}
        currentConfig={config}
        registerSynthesizedShape={registerSynthesizedShape}
      />
    </div>
  );
}
