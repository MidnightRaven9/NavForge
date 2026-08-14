import React, { useState } from 'react';
import { NavThemeConfig } from '../types';
import { NavSvgIcon } from './NavSvgIcon';
import { motion, AnimatePresence } from 'motion/react';
import { InteractionRipple } from './InteractionRipple';
import {
  Smartphone,
  Sparkles,
  Wifi,
  Battery,
  Search,
  Camera,
  Grid,
  Music,
  Settings,
  Layers,
  RotateCcw,
  Maximize2,
  Volume2,
} from 'lucide-react';

interface PhoneMockupProps {
  config: NavThemeConfig;
  activeButton: 'back' | 'home' | 'recents' | 'keyboard' | null;
  onPressButton: (button: 'back' | 'home' | 'recents' | 'keyboard') => void;
  orientation: 'portrait' | 'landscape';
  onToggleOrientation: () => void;
}

export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  config,
  activeButton,
  onPressButton,
  orientation,
  onToggleOrientation,
}) => {
  const [activeScreen, setActiveScreen] = useState<'home' | 'app' | 'recents'>('home');
  const [activeApp, setActiveApp] = useState<string>('NavForge Studio');
  const [feedbackText, setFeedbackText] = useState<string | null>('Tap buttons to test interaction');



  const handlePress = (button: 'back' | 'home' | 'recents' | 'keyboard') => {
    onPressButton(button);
    if (button === 'home') {
      setActiveScreen('home');
    } else if (button === 'recents') {
      setActiveScreen('recents');
    } else if (button === 'back') {
      if (activeScreen === 'recents' || activeScreen === 'app') {
        setActiveScreen('home');
      } else {
        setFeedbackText('Exit App? (Simulated)');
        setTimeout(() => setFeedbackText('Tap buttons to test interaction'), 2000);
      }
    } else if (button === 'keyboard') {
      setFeedbackText('Keyboard dismissed');
      setTimeout(() => setFeedbackText('Tap buttons to test interaction'), 2000);
    }
  };

  const getWallpaperStyle = (): React.CSSProperties => {
    switch (config.phoneWallpaper) {
      case 'cyberpunk':
        return { background: 'radial-gradient(ellipse at top, rgba(124, 45, 18, 0.6), #020617, #000000)' };
      case 'abstract':
        return { background: 'radial-gradient(circle at 30% 20%, rgba(49, 46, 129, 0.7), #0f172a, #000000)' };
      case 'sunset':
        return { background: 'linear-gradient(to bottom right, rgba(131, 24, 67, 0.6), #3b0764, #020617)' };
      case 'light':
        return { background: 'linear-gradient(to bottom, #f1f5f9, #e2e8f0, #cbd5e1)', color: '#0f172a' };
      case 'neon':
        return { background: 'radial-gradient(circle at 70% 80%, rgba(6, 78, 59, 0.6), #042f2e, #000000)' };
      case 'mesh':
        return { background: 'linear-gradient(to top right, #083344, #0f172a, #020617)' };
      case 'amoled':
      default:
        return { background: '#000000' };
    }
  };

  const isLightWallpaper = config.phoneWallpaper === 'light';

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto">
      {/* Top Status & Controls */}
      <div className="w-full flex items-center justify-between mb-3 px-2 text-xs lg:text-sm text-slate-400">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Interactive Phone Frame</span>
        </div>
        <button
          onClick={onToggleOrientation}
          className="flex items-center gap-1.5 px-3 py-1 lg:px-4 lg:py-1.5 rounded-full bg-slate-800/80 border border-slate-700/60 text-slate-200 hover:bg-slate-700 hover:text-white transition-all text-xs lg:text-sm cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
          <span className="capitalize">{orientation} Mode</span>
        </button>
      </div>

      {/* Main Phone Outer Shell */}
      <div
        className={`relative transition-all duration-300 ${
          orientation === 'portrait'
            ? 'w-full max-w-[310px] sm:max-w-[340px] lg:max-w-[370px] xl:max-w-[410px] aspect-[9/18.5] rounded-[2.5rem] sm:rounded-[3rem] lg:rounded-[3.2rem]'
            : 'w-full max-w-[480px] lg:max-w-[560px] xl:max-w-[620px] aspect-[18.5/9] rounded-[28px] sm:rounded-[36px] lg:rounded-[42px]'
        } border-[6px] sm:border-[10px] lg:border-[12px] border-[#252833] bg-[#111319] shadow-2xl overflow-hidden ring-1 ring-white/10 select-none`}
      >
        {/* Dynamic Notch / Island */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 lg:w-32 h-4.5 lg:h-5 bg-black/90 rounded-full border border-white/10 z-30 flex items-center justify-between px-3 shadow-sm">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center">
            <div className="w-1 h-1 rounded-full bg-orange-500/80" />
          </div>
          <div className="w-10 lg:w-12 h-1 bg-slate-800 rounded-full" />
        </div>

        {/* Screen Area */}
        <div
          className={`relative w-full h-full transition-all duration-500 flex flex-col justify-between`}
          style={getWallpaperStyle()}
        >
          {/* Wallpaper Mesh Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

          {/* System Status Bar */}
          <div
            className={`relative z-20 flex items-center justify-between px-5 sm:px-6 pt-3 text-[10px] sm:text-xs font-medium tracking-wider ${
              isLightWallpaper ? 'text-slate-800' : 'text-slate-300'
            }`}
          >
            <span>20:56</span>
            <div className="flex items-center gap-2">
              <Wifi className="w-3 h-3 lg:w-4 lg:h-4" />
              <span className="font-bold">5G</span>
              <Battery className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
            </div>
          </div>

          {/* Screen Content View */}
          <div className="relative z-10 flex-1 p-4 lg:p-5 flex flex-col overflow-hidden">
            <AnimatePresence mode="wait">
              {activeScreen === 'home' && (
                <motion.div
                  key="home-screen"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.25 }}
                  className="flex-1 flex flex-col justify-between"
                >
                  <div className={`flex flex-1 ${orientation === 'landscape' ? 'flex-row items-center justify-around w-full' : 'flex-col'}`}>

                  <div className={`mt-4 ${orientation === 'landscape' ? 'text-left mt-0' : 'text-center'}`}>
                    <div
                      className={`${orientation === 'landscape' ? 'text-3xl lg:text-4xl' : 'text-4xl lg:text-5xl xl:text-6xl'} font-extrabold tracking-tight font-sora ${
                        isLightWallpaper ? 'text-slate-900' : 'text-white'
                      }`}
                    >
                      20:56
                    </div>
                    <div
                      className={`text-xs lg:text-sm mt-0.5 font-medium ${
                        isLightWallpaper ? 'text-slate-600' : 'text-slate-400'
                      }`}
                    >
                      Saturday, August 8
                    </div>
                  </div>

                  {/* App Grid */}
                  <div className={`grid grid-cols-4 ${orientation === 'landscape' ? 'gap-4 my-0' : 'gap-3 lg:gap-4 mt-auto mb-3'} px-1`}>
                    {[
                      { name: 'NavForge', icon: Sparkles, color: 'bg-gradient-to-tr from-orange-500 to-amber-400 text-white' },
                      { name: 'Camera', icon: Camera, color: 'bg-gradient-to-tr from-slate-700 to-slate-500 text-white' },
                      { name: 'Music', icon: Music, color: 'bg-gradient-to-tr from-emerald-500 to-teal-400 text-white' },
                      { name: 'Settings', icon: Settings, color: 'bg-gradient-to-tr from-blue-600 to-cyan-500 text-white' },
                    ].map(app => (
                      <button
                        key={app.name}
                        onClick={() => {
                          setActiveApp(app.name);
                          setActiveScreen('app');
                        }}
                        className="flex flex-col items-center gap-1.5 group cursor-pointer"
                      >
                        <div
                          className={`${orientation === 'landscape' ? 'w-9 h-9 rounded-xl' : 'w-12 h-12 lg:w-14 lg:h-14 rounded-2xl'} ${app.color} flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform`}
                        >
                          <app.icon className={`${orientation === 'landscape' ? 'w-4 h-4' : 'w-6 h-6 lg:w-7 lg:h-7'}`} />
                        </div>
                        <span
                          className={`text-[10px] sm:text-xs lg:text-xs font-semibold truncate w-full text-center ${
                            isLightWallpaper ? 'text-slate-800' : 'text-slate-200'
                          }`}
                        >
                          {app.name}
                        </span>
                      </button>
                    ))}
                  </div>

                  
                  </div>
{/* Bottom Search Bar */}
                  <div
                    className={`w-full py-2 lg:py-2.5 px-3 lg:px-4 rounded-2xl backdrop-blur-md flex items-center gap-2 text-xs lg:text-sm border ${
                      isLightWallpaper
                        ? 'bg-white/70 border-slate-300/80 text-slate-700'
                        : 'bg-white/10 border-white/10 text-slate-300'
                    }`}
                  >
                    <Search className="w-3.5 h-3.5 lg:w-4 lg:h-4 opacity-70" />
                    <span className="opacity-70">Search apps & web...</span>
                  </div>
                </motion.div>
              )}

              {activeScreen === 'app' && (
                <motion.div
                  key="app-screen"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.25 }}
                  className="flex-1 flex flex-col bg-slate-900/90 rounded-2xl border border-slate-800/80 overflow-hidden shadow-2xl"
                >
                  {/* App Titlebar */}
                  <div className="px-3 py-2 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 text-orange-400 font-semibold">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{activeApp}</span>
                    </div>
                    <span className="text-[10px] text-slate-400">Active Task</span>
                  </div>

                  {/* App Body Content */}
                  <div className="flex-1 p-3 flex flex-col justify-center items-center text-center">
                    <div className={`${orientation === 'landscape' ? 'w-8 h-8' : 'w-12 h-12'} rounded-2xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-orange-400 mb-2`}>
                      <Layers className={`${orientation === 'landscape' ? 'w-4 h-4' : 'w-6 h-6'}`} />
                    </div>
                    <div className="text-xs font-semibold text-slate-200 mb-1">
                      {activeApp} running
                    </div>
                    <p className="text-[10px] text-slate-400 max-w-[200px] leading-relaxed">
                      Use the Back, Home, or Recents buttons at the bottom to test navigation feedback.
                    </p>
                  </div>
                </motion.div>
              )}

              {activeScreen === 'recents' && (
                <motion.div
                  key="recents-screen"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  className="flex-1 flex flex-col items-center justify-center relative"
                >
                  <div className="text-[11px] text-slate-300 font-medium mb-2 uppercase tracking-wider">
                    Recent Apps
                  </div>
                  {/* App Card Stack */}
                  <div className={`relative w-full ${orientation === 'landscape' ? 'max-w-[200px] h-[140px] aspect-video' : 'max-w-[200px] aspect-[3/4]'}`}>
                    <div className="absolute inset-0 bg-slate-800/90 rounded-2xl border border-slate-700 shadow-xl transform -translate-y-2 scale-95 opacity-50 p-3">
                      <div className="text-[10px] font-bold text-slate-400">Settings</div>
                    </div>
                    <div className="absolute inset-0 bg-slate-900 rounded-2xl border border-orange-500/40 shadow-2xl p-3 flex flex-col justify-between">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-orange-400">
                          <Sparkles className="w-3 h-3" />
                          <span>NavForge Studio</span>
                        </div>
                        <button
                          onClick={() => setActiveScreen('home')}
                          className="text-slate-400 hover:text-white text-xs"
                        >
                          ✕
                        </button>
                      </div>
                      <div className="flex-1 my-2 bg-slate-950/60 rounded-lg p-2 text-[10px] text-slate-400">
                        Active navigation preview running...
                      </div>
                      <button
                        onClick={() => setActiveScreen('app')}
                        className="w-full py-1.5 bg-orange-500 hover:bg-orange-600 text-white text-[10px] font-bold rounded-lg transition-colors cursor-pointer"
                      >
                        Switch To App
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Interactive Navigation Bar Container */}
          <div className="relative z-20 p-2 flex justify-center">
            <div
              className={`w-full flex items-center justify-center transition-all duration-200 ${
                config.barFloating ? 'rounded-[24px]' : 'rounded-none'
              }`}
              style={{
                backgroundColor: config.barBgColor,
                borderColor: config.barBorderColor,
                borderWidth: '1px',
                borderStyle: 'solid',
                backdropFilter: `blur(${config.barBlur}px)`,
                borderRadius: `${config.barRadius}px`,
                height: `${config.barHeight}px`,
                paddingLeft: `${Math.min(config.barPaddingHorizontal, 20)}px`,
                paddingRight: `${Math.min(config.barPaddingHorizontal, 20)}px`,
                gap: `${Math.min(config.iconGap, 32)}px`,
              }}
            >
              {/* Back Icon Button */}
              <button
                onClick={() => handlePress('back')}
                className="group relative flex items-center justify-center h-full cursor-pointer outline-none"
                title="Back Button"
              >
                <div id="phone-icon-back" className="transition-transform duration-150 flex items-center justify-center group-active:scale-90">
                  <NavSvgIcon
                    type="back"
                    config={config}
                    isActive={activeButton === 'back'}
                  />
                </div>
                {/* Click Ripple Effect */}
                {activeButton === 'back' && <InteractionRipple config={config} />}
              </button>

              {/* Home Icon Button */}
              <button
                onClick={() => handlePress('home')}
                className="group relative flex items-center justify-center h-full cursor-pointer outline-none"
                title="Home Button"
              >
                <div id="phone-icon-home" className="transition-transform duration-150 flex items-center justify-center group-active:scale-90">
                  <NavSvgIcon
                    type="home"
                    config={config}
                    isActive={activeButton === 'home'}
                  />
                </div>
                {activeButton === 'home' && <InteractionRipple config={config} />}
              </button>

              {/* Recents Icon Button */}
              <button
                onClick={() => handlePress('recents')}
                className="group relative flex items-center justify-center h-full cursor-pointer outline-none"
                title="Recents Button"
              >
                <div id="phone-icon-recents" className="transition-transform duration-150 flex items-center justify-center group-active:scale-90">
                  <NavSvgIcon
                    type="recents"
                    config={config}
                    isActive={activeButton === 'recents'}
                  />
                </div>
                {activeButton === 'recents' && <InteractionRipple config={config} />}
              </button>

              {/* Keyboard Icon Button */}
              <button
                onClick={() => handlePress('keyboard' as any)}
                className="group relative flex items-center justify-center h-full cursor-pointer outline-none"
                title="Keyboard Button"
              >
                <div id="phone-icon-keyboard" className="transition-transform duration-150 flex items-center justify-center group-active:scale-90">
                  <NavSvgIcon
                    type="keyboard"
                    config={config}
                    isActive={activeButton === 'keyboard'}
                  />
                </div>
                {activeButton === 'keyboard' && <InteractionRipple config={config} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Toast / Feedback */}
      <AnimatePresence>
        {feedbackText && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="mt-3 px-3.5 py-1.5 lg:px-5 lg:py-2 bg-[#120e1e] border border-[#a855f7] text-[11px] lg:text-xs text-[#d8b4fe] font-mono-code shadow-[0_0_12px_rgba(168,85,247,0.3)] flex items-center gap-2 rounded-xl"
          >
            <span className="w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-full bg-[#2effff] animate-ping" />
            {feedbackText}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
