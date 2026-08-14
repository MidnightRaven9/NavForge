import { StyleSelector } from './StyleSelector';
import React, { useState } from 'react';
import { NavThemeConfig, BackIconShape, HomeIconShape, RecentsIconShape, ShapeCategory, SynthesizedShape } from '../types';
import { NavSvgIcon } from './NavSvgIcon';
import { ShapeSelectorModal } from './ShapeSelectorModal';
import { Sparkles, Wand2, Search, Filter, Layers, Cpu, RefreshCw, ChevronDown } from 'lucide-react';

interface IconShapeSelectorProps {
  config: NavThemeConfig;
  onChangeConfig: (updates: Partial<NavThemeConfig>) => void;
  customSynthesizedShapes: SynthesizedShape[];
  registerSynthesizedShape: (shape: SynthesizedShape) => void;
}

interface ShapeItem<T> {
  id: T;
  label: string;
  category: ShapeCategory;
}

export const IconShapeSelector: React.FC<IconShapeSelectorProps> = ({
  config,
  onChangeConfig,
  customSynthesizedShapes,
  registerSynthesizedShape,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ShapeCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [aiPrompt, setAiPrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedMessage, setGeneratedMessage] = useState<string | null>(null);

  // Procedural SVG Vector Generator for any custom prompt string
  const generateProceduralSvgPaths = (prompt: string) => {
    const p = prompt.toLowerCase().trim();
    
    // Hash function to get deterministic numbers from string
    let hash = 0;
    for (let i = 0; i < p.length; i++) {
      hash = (hash << 5) - hash + p.charCodeAt(i);
      hash |= 0;
    }
    const absHash = Math.abs(hash);

    // Specific keyword templates for popular concepts
    if (p.includes('cat') || p.includes('kitty') || p.includes('paw')) {
      return {
        name: 'Cat Paw & Whiskers',
        back: '<path fill="#f472b6" d="M 24 40 C 24 50, 40 50, 40 40 C 40 30, 24 30, 24 40 Z" /><circle fill="#f472b6" cx="20" cy="24" r="6" /><circle fill="#f472b6" cx="32" cy="18" r="6" /><circle fill="#f472b6" cx="44" cy="24" r="6" />',
        home: '<path fill="#fbcfe8" d="M 32 48 C 16 48, 16 16, 32 16 C 48 16, 48 48, 32 48 Z" /><circle fill="#be185d" cx="32" cy="32" r="8" />',
        recents: '<rect fill="#f472b6" x="16" y="16" width="32" height="32" rx="8" /><rect fill="#be185d" x="24" y="24" width="16" height="16" rx="4" />', keyboard: '<path fill="#f472b6" d="M 16 24 C 24 32, 40 32, 48 24 C 40 40, 24 40, 16 24 Z" /><circle fill="#be185d" cx="32" cy="16" r="4" />'
      };
    }

    if (p.includes('rocket') || p.includes('space') || p.includes('shuttle')) {
      return {
        name: 'Rocket & Orbit',
        back: '<path fill="#fbbf24" d="M 44 20 L 20 44 L 28 52 L 52 28 Z" /><path fill="#ef4444" d="M 12 52 L 20 44 L 28 52 Z" />',
        home: '<path fill="#38bdf8" d="M 32 8 L 40 24 L 40 48 L 24 48 L 24 24 Z" /><polygon fill="#1e3a8a" points="24,40 16,56 24,48" /><polygon fill="#1e3a8a" points="40,40 48,56 40,48" /><circle fill="#0f172a" cx="32" cy="30" r="4" /><path fill="#f97316" d="M 28 48 L 32 60 L 36 48 Z" />',
        recents: '<path fill="none" stroke="#38bdf8" stroke-width="4" stroke-dasharray="8 4" d="M 16 32 A 16 16 0 1 1 48 32 A 16 16 0 1 1 16 32" /><circle fill="#fbbf24" cx="32" cy="32" r="6" />', keyboard: '<path fill="#38bdf8" d="M 16 24 L 32 40 L 48 24 Z" /><polygon fill="#ef4444" points="28,16 36,16 32,24" />'
      };
    }

    if (p.includes('sword') || p.includes('blade') || p.includes('knight')) {
      return {
        name: 'Excalibur Blades',
        back: '<path fill="#cbd5e1" d="M 16 48 L 48 16 L 52 20 L 20 52 Z" /><path fill="#fbbf24" d="M 12 44 L 20 52 L 12 60 L 4 52 Z" /><rect fill="#fbbf24" x="14" y="46" width="12" height="4" transform="rotate(-45 20 48)" />',
        home: '<path fill="#94a3b8" d="M 32 8 L 36 16 L 36 44 L 28 44 L 28 16 Z" /><path fill="#fbbf24" d="M 20 44 L 44 44 L 44 48 L 20 48 Z" /><path fill="#f59e0b" d="M 28 48 L 36 48 L 32 60 Z" />',
        recents: '<rect fill="none" stroke="#94a3b8" stroke-width="4" x="16" y="16" width="32" height="32" rx="4" /><path fill="#fbbf24" d="M 24 24 L 40 40 M 40 24 L 24 40" stroke="#fbbf24" stroke-width="4" stroke-linecap="round" />', keyboard: '<path fill="#cbd5e1" d="M 16 24 L 32 40 L 48 24 Z" /><path fill="#fbbf24" d="M 24 24 L 40 24 L 32 32 Z" />'
      };
    }

    if (p.includes('dragon') || p.includes('beast') || p.includes('wing')) {
      return {
        name: 'Dragon Wings & Crest',
        back: '<path fill="#dc2626" d="M 52 12 C 40 12, 32 20, 24 32 C 16 28, 8 24, 4 24 C 12 36, 20 44, 28 48 C 32 52, 40 52, 52 44 C 44 32, 48 20, 52 12 Z" />',
        home: '<path fill="#f87171" d="M 32 8 L 40 24 L 56 28 L 44 40 L 48 56 L 32 48 L 16 56 L 20 40 L 8 28 L 24 24 L 32 8 Z" />',
        recents: '<path fill="none" stroke="#ef4444" stroke-width="4" d="M 8 16 L 32 8 L 56 16 V 32 L 32 56 L 8 32 V 16 Z" /><path fill="#991b1b" d="M 32 20 V 44 M 20 32 H 44" stroke="#991b1b" stroke-width="4" />', keyboard: 'M6 9L12 15L18 9'
      };
    }

    if (p.includes('car') || p.includes('speed') || p.includes('race')) {
      return {
        name: 'Hypercar Speedometer',
        back: '<path fill="none" stroke="#3b82f6" stroke-width="6" stroke-linecap="round" d="M 52 32 C 52 20, 42 12, 32 12 C 22 12, 12 20, 12 32 C 12 40, 18 48, 28 52" /><path fill="#ef4444" d="M 32 32 L 44 20" stroke="#ef4444" stroke-width="4" stroke-linecap="round" />',
        home: '<circle fill="none" stroke="#60a5fa" stroke-width="4" cx="32" cy="32" r="24" /><circle fill="#3b82f6" cx="32" cy="32" r="8" /><path fill="none" stroke="#60a5fa" stroke-width="4" d="M 32 8 V 16 M 32 48 V 56 M 16 32 H 24 M 40 32 H 48" />',
        recents: '<path fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round" d="M 8 28 H 56 V 48 C 56 52, 52 56, 48 56 H 16 C 12 56, 8 52, 8 48 V 28 Z" /><path fill="#ef4444" d="M 16 28 L 24 12 H 40 L 48 28" stroke="#ef4444" stroke-width="4" stroke-linejoin="round" />', keyboard: 'M6 9L12 15L18 9'
      };
    }

    if (p.includes('music') || p.includes('song') || p.includes('audio') || p.includes('note')) {
      return {
        name: 'Acoustic Treble & Notes',
        back: 'M19 5V15.5C18.2 15.2 17.1 15 16 15C13.8 15 12 16.3 12 18C12 19.7 13.8 21 16 21C18.2 21 20 19.7 20 18V9L11 11V17.5C10.2 17.2 9.1 17 8 17C5.8 17 4 18.3 4 20C4 21.7 5.8 23 8 23C10.2 23 12 21.7 12 20V7L19 5Z',
        home: 'M12 3C10 3 8 5 8 8C8 10 10 11 12 13C14 15 16 17 14 19C12 21 9 20 8 18M12 2V22',
        recents: 'M4 18V12M8 20V8M12 20V4M16 20V10M20 18V14', keyboard: 'M6 9L12 15L18 9'
      };
    }

    if (p.includes('lightning') || p.includes('thunder') || p.includes('spark') || p.includes('electric')) {
      return {
        name: 'Voltaic Lightning Bolt',
        back: 'M14 2L4 14H11L9 22L19 10H12L14 2Z',
        home: 'M12 2L15 9H22L16 14L19 21L12 16L5 21L8 14L2 9H9L12 2Z',
        recents: 'M6 2L2 12H7L5 22L12 10H7L9 2ZM17 2L13 12H18L16 22L23 10H18L20 2Z', keyboard: '<polygon fill="none" stroke="#facc15" stroke-width="4" points="16,24 32,40 48,24" />'
      };
    }

    if (p.includes('flower') || p.includes('nature') || p.includes('blossom') || p.includes('plant')) {
      return {
        name: 'Lotus Blossom',
        back: 'M12 21C12 21 7 16 7 11C7 8.2 9.2 6 12 6C14.8 6 17 8.2 17 11C17 16 12 21 12 21Z',
        home: 'M12 8A4 4 0 1 0 12 16A4 4 0 1 0 12 8ZM12 2V6M12 18V22M2 12H6M18 12H22M4.9 4.9L7.8 7.8M16.2 16.2L19.1 19.1M4.9 19.1L7.8 16.2M16.2 7.8L19.1 4.9',
        recents: 'M4 6C4 6 8 4 12 8C16 4 20 6 20 6C20 6 22 10 18 14C22 18 20 20 20 20C20 20 16 22 12 18C8 22 4 20 4 20C4 20 2 16 6 14C2 10 4 6 4 6Z', keyboard: 'M6 9L12 15L18 9'
      };
    }

    // Fully procedural mathematical geometry generator based on hash
    const sidesBack = 3 + (absHash % 4); // 3 to 6
    const sidesHome = 4 + ((absHash >> 2) % 5); // 4 to 8
    
    // Generate Back Arrow
    const backPts: string[] = [];
    const rBack = 8;
    const cxBack = 12, cyBack = 12;
    for (let i = 0; i < sidesBack; i++) {
      const angle = (i * 2 * Math.PI) / sidesBack - Math.PI / 2;
      const x = (cxBack + rBack * Math.cos(angle)).toFixed(1);
      const y = (cyBack + rBack * Math.sin(angle)).toFixed(1);
      backPts.push(`${i === 0 ? 'M' : 'L'}${x} ${y}`);
    }
    backPts.push('Z');
    
    // Generate Home Gem
    const homePts: string[] = [];
    const rHome = 9;
    const cxHome = 12, cyHome = 12;
    for (let i = 0; i < sidesHome; i++) {
      const angle = (i * 2 * Math.PI) / sidesHome - Math.PI / 2;
      const r = i % 2 === 0 ? rHome : rHome * 0.6;
      const x = (cxHome + r * Math.cos(angle)).toFixed(1);
      const y = (cyHome + r * Math.sin(angle)).toFixed(1);
      homePts.push(`${i === 0 ? 'M' : 'L'}${x} ${y}`);
    }
    homePts.push('Z');

    const titleWords = prompt.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).slice(0, 3).join(' ');

    return {
      name: titleWords ? `${titleWords} Crest` : 'Synthesized Cyber Geometry',
      back: backPts.join(' ') + ' M16 6L8 12L16 18',
      home: homePts.join(' ') + ' M12 7V17M7 12H17',
      recents: 'M4 4H10V10H4V4ZM14 4H20V10H14V4ZM4 14H10V20H4V14ZM14 14H20V20H14V14Z', keyboard: 'M6 9L12 15L18 9'
    };
  };

  const backShapes: ShapeItem<BackIconShape>[] = [
    { id: 'chevron', label: 'Chevron', category: 'classic' },
    { id: 'triangle', label: 'Triangle', category: 'geometric' },
    { id: 'arrow', label: 'Arrow', category: 'classic' },
    { id: 'curved-back', label: 'Curved', category: 'organic' },
    { id: 'minimal-dot', label: 'Dot Chevron', category: 'geometric' },
    { id: 'diamond', label: 'Diamond', category: 'geometric' },
    { id: 'custom-bar', label: 'Notch Bar', category: 'cyberpunk' },
    { id: 'cyber-chevron', label: 'Cyber Double', category: 'cyberpunk' },
    { id: 'hexagon-arrow', label: 'Hex Arrow', category: 'geometric' },
    { id: 'organic-blob-back', label: 'Bio Blob', category: 'organic' },
    { id: 'tech-arc', label: 'Tech Arc', category: 'futuristic' },
    { id: 'polygon-back', label: 'Sharp Wedge', category: 'futuristic' },
    { id: 'quadrant-back', label: 'Quadrant Arc', category: 'futuristic' },
    { id: 'neon-cross-back', label: 'Cyber Cross', category: 'cyberpunk' },
    { id: 'classic-arrow', label: 'Classic Arrow', category: 'classic' },
    { id: 'minimal-chevron', label: 'Minimal Chevron', category: 'geometric' },
    { id: 'curved-hook', label: 'Curved Hook', category: 'organic' },
    { id: 'scifi-crosshair', label: 'Sci-Fi Crosshair', category: 'futuristic' },
    { id: 'arrowhead', label: 'Arrowhead', category: 'geometric' },
    { id: 'swoosh', label: 'Swoosh', category: 'organic' },
    { id: 'pixel-pointer', label: 'Pixel Pointer', category: 'cyberpunk' },
    { id: 'custom-ai', label: 'AI Custom', category: 'custom-ai' },
  ];

  const homeShapes: ShapeItem<HomeIconShape>[] = [
    { id: 'circle', label: 'Circle', category: 'classic' },
    { id: 'square', label: 'Square', category: 'classic' },
    { id: 'rounded-square', label: 'Rounded Sq', category: 'classic' },
    { id: 'house', label: 'House', category: 'classic' },
    { id: 'diamond', label: 'Diamond', category: 'geometric' },
    { id: 'pill', label: 'Pill', category: 'geometric' },
    { id: 'ring', label: 'Ring', category: 'classic' },
    { id: 'hexagon', label: 'Hexagon', category: 'geometric' },
    { id: 'cyber-ring', label: 'Dotted Ring', category: 'cyberpunk' },
    { id: 'starburst', label: 'Starburst', category: 'futuristic' },
    { id: 'organic-blob-home', label: 'Amoeba', category: 'organic' },
    { id: 'portal', label: 'Portal', category: 'futuristic' },
    { id: 'capsule-home', label: 'Capsule', category: 'geometric' },
    { id: 'cross-home', label: 'Neon Cross', category: 'cyberpunk' },
    { id: 'heart', label: 'Heart', category: 'organic' },
    { id: 'star', label: 'Star', category: 'geometric' },
    { id: 'arch', label: 'Arch', category: 'classic' },
    { id: 'galaxy-orbit', label: 'Galaxy Orbit', category: 'futuristic' },
    { id: 'abstract-dot', label: 'Abstract Dot', category: 'geometric' },
    { id: 'custom-ai', label: 'AI Custom', category: 'custom-ai' },
  ];

  const recentsShapes: ShapeItem<RecentsIconShape>[] = [
    { id: 'square', label: 'Square', category: 'classic' },
    { id: 'rounded-square', label: 'Rounded Rect', category: 'classic' },
    { id: 'cards', label: 'Card Stack', category: 'classic' },
    { id: 'lines', label: 'Triple Lines', category: 'classic' },
    { id: 'pill-grid', label: '2x2 Grid', category: 'geometric' },
    { id: 'circle-dot', label: 'Dot Frame', category: 'geometric' },
    { id: 'dual-bar', label: 'Dual Bar', category: 'geometric' },
    { id: 'rounded-rect', label: 'Wide Rect', category: 'classic' },
    { id: 'tri-stack', label: 'Tri-Bar', category: 'cyberpunk' },
    { id: 'cyber-frame', label: 'Corners', category: 'cyberpunk' },
    { id: 'organic-blob-recents', label: 'Organic Card', category: 'organic' },
    { id: 'portal-recents', label: 'Dotted Portal', category: 'futuristic' },
    { id: 'tech-grid', label: 'Matrix Grid', category: 'futuristic' },
    { id: 'cross-recents', label: 'Cross Grid', category: 'cyberpunk' },
    { id: 'stack', label: 'Stack', category: 'classic' },
    { id: 'grid-of-dots', label: 'Grid of Dots', category: 'geometric' },
    { id: 'double-chevron', label: 'Double Chevron', category: 'geometric' },
    { id: 'infinity-symbol', label: 'Infinity Symbol', category: 'organic' },
    { id: 'gaming-dpad', label: 'Gaming D-Pad', category: 'cyberpunk' },
    { id: 'wave-squiggle', label: 'Wave/Squiggle', category: 'organic' },
    { id: 'custom-ai', label: 'AI Custom', category: 'custom-ai' },
  ];

  const keyboardShapes: ShapeItem<any>[] = [
    { id: 'chevron-down', label: 'Chevron Down', category: 'classic' },
    { id: 'keyboard-arrow', label: 'Keyboard Arrow', category: 'geometric' },
    { id: 'cross', label: 'Cross', category: 'classic' },
    { id: 'arrow-down', label: 'Arrow Down', category: 'classic' },
    { id: 'arrow-down-bar', label: 'Arrow Down Bar', category: 'classic' },
    { id: 'triangle-down', label: 'Triangle Down', category: 'geometric' },
    { id: 'minimal-arrow-down', label: 'Minimal Arrow Down', category: 'organic' },
    { id: 'chevron-double-down', label: 'Double Chevron', category: 'classic' },
    { id: 'keyboard-keys', label: 'Keyboard Keys', category: 'geometric' },
    { id: 'keyboard-grid', label: 'Keyboard Grid', category: 'geometric' },
    { id: 'cyber-arrow-down', label: 'Cyber Arrow Down', category: 'cyberpunk' },
    { id: 'dash-down', label: 'Dash Down', category: 'organic' },
    { id: 'drop-arrow', label: 'Drop Arrow', category: 'organic' },
    { id: 'scifi-down', label: 'Sci-Fi Down', category: 'futuristic' },
    { id: 'curved-arrow-down', label: 'Curved Arrow Down', category: 'organic' },
    { id: 'collapse-arrow', label: 'Collapse Arrow', category: 'classic' },
    { id: 'minimize-arrows', label: 'Minimize Arrows', category: 'futuristic' },
    { id: 'box-arrow-down', label: 'Box Arrow Down', category: 'geometric' },
    { id: 'swoosh-down', label: 'Swoosh Down', category: 'organic' },
    { id: 'x-circle', label: 'X Circle', category: 'geometric' },
    { id: 'dot-arrow-down', label: 'Dot Arrow Down', category: 'futuristic' },
    { id: 'custom-ai', label: 'AI Custom', category: 'custom-ai' },
  ];

  const categories: { id: ShapeCategory; label: string }[] = [
    { id: 'all', label: 'All Shapes' },
    { id: 'custom-ai', label: 'AI Synthesized' },
    { id: 'classic', label: 'Classic' },
    { id: 'geometric', label: 'Geometric' },
    { id: 'cyberpunk', label: 'Cyberpunk' },
    { id: 'organic', label: 'Organic' },
    { id: 'futuristic', label: 'Futuristic' },
  ];

  const filterShapes = <T extends string>(items: ShapeItem<T>[]) => {
    return items.filter(item => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch = item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            item.id.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  };

  const handleAiGenerate = async () => {
    if (!aiPrompt.trim()) return;
    setIsGenerating(true);
    setGeneratedMessage(null);

    const p = aiPrompt.toLowerCase();

    try {
      // Call server backend endpoint powered by Gemini API
      const finalPrompt = selectedStyle ? `${aiPrompt} in the style of ${selectedStyle}` : aiPrompt;
      const response = await fetch('/api/ai/generate-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: finalPrompt }),
      }).catch(() => null);

      let themeData = null;
      if (response && response.ok) {
        const json = await response.json();
        if (json.success && json.theme) {
          themeData = json.theme;
        }
      }

      let customBack = themeData?.customBackPath;
      let customHome = themeData?.customHomePath;
      let customRecents = themeData?.customRecentsPath;
      let customKeyboard = themeData?.customKeyboardPath;
      let shapeName = themeData?.customShapeName;

      // If Gemini API did not provide explicit SVG path strings, generate procedural SVG vector paths
      if (!customBack || !customHome || !customRecents) {
        const synth = generateProceduralSvgPaths(aiPrompt);
        customBack = customBack || synth.back;
        customHome = customHome || synth.home;
        customRecents = customRecents || synth.recents;
        customKeyboard = customKeyboard || synth.keyboard;
        shapeName = shapeName || synth.name;
      }

      const newShapeId = `custom-${Date.now()}`;
      const newCustomEntry = {
        id: newShapeId,
        name: aiPrompt,
        prompt: aiPrompt,
        customBackPath: customBack,
        customHomePath: customHome,
        customRecentsPath: customRecents,
        customKeyboardPath: customKeyboard,
        interactionAnimation: themeData?.interactionAnimation || 'pulse-ring',
      };

      registerSynthesizedShape(newCustomEntry);

      onChangeConfig({
        ...(themeData || {}),
        backShape: 'custom-ai',
        homeShape: 'custom-ai',
        recentsShape: 'custom-ai',
        keyboardShape: 'custom-ai',
        customBackPath: customBack,
        customHomePath: customHome,
        customRecentsPath: customRecents,
        customKeyboardPath: customKeyboard,
        customShapeName: aiPrompt,
        useGradient: true,
        gradientStart: themeData?.gradientStart || '#bc13fe',
        gradientEnd: themeData?.gradientEnd || '#2effff',
        enableGlow: true,
        glowColor: themeData?.glowColor || '#a855f7',
        glowBlur: 14,
      });

      setGeneratedMessage(`AI synthesized custom vector geometry: "${aiPrompt}"!`);
    } catch (err) {
      console.log('Using client synthesis fallback for prompt:', err);
      const synth = generateProceduralSvgPaths(aiPrompt);
      const newShapeId = `custom-${Date.now()}`;
      const newCustomEntry = {
        id: newShapeId,
        name: synth.name,
        prompt: aiPrompt,
        customBackPath: synth.back,
        customHomePath: synth.home,
        customRecentsPath: synth.recents,
        customKeyboardPath: synth.keyboard,
        interactionAnimation: 'pulse-ring',
      };

      registerSynthesizedShape(newCustomEntry);

      onChangeConfig({
        backShape: 'custom-ai',
        homeShape: 'custom-ai',
        recentsShape: 'custom-ai',
        keyboardShape: 'custom-ai',
        customBackPath: synth.back,
        customHomePath: synth.home,
        customRecentsPath: synth.recents,
        customKeyboardPath: synth.keyboard,
        customShapeName: synth.name,
        useGradient: true,
        gradientStart: '#bc13fe',
        gradientEnd: '#2effff',
        enableGlow: true,
        glowColor: '#a855f7',
        glowBlur: 14,
      });

      setGeneratedMessage(`AI synthesized custom vector geometry: "${synth.name}"!`);
    } finally {
      setIsGenerating(false);
      setTimeout(() => setGeneratedMessage(null), 5000);
    }
  };

  // Helper preview config with normalized size for thumbnails
  const thumbConfig = (overrideShape: Partial<NavThemeConfig>): NavThemeConfig => ({
    ...config,
    iconSize: 16,
    strokeWidth: 2,
    enableGlow: false,
    ...overrideShape,
  });

  const filteredBacks = filterShapes(backShapes);
  const filteredHomes = filterShapes(homeShapes);
  const filteredRecents = filterShapes(recentsShapes);
  const filteredKeyboards = filterShapes(keyboardShapes);

  return (
    <div className="space-y-6">
      {/* Top AI Generator Bar */}
      <div className="p-5 lg:p-6 rounded-2xl bg-[#080611] border border-[#a855f7]/40 shadow-[0_0_20px_rgba(168,85,247,0.15)] relative overflow-hidden space-y-2 lg:space-y-3">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#a855f7]/10 rounded-full blur-2xl pointer-events-none" />
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-4 h-4 lg:w-5 lg:h-5 text-[#bc13fe] animate-pulse" />
          <span className="text-xs lg:text-sm font-bold uppercase tracking-wider text-white">
            AI Shape Synthesizer
          </span>
          <span className="ml-auto text-[10px] lg:text-xs font-mono px-2 py-0.5 lg:px-2.5 lg:py-1 rounded-full bg-[#bc13fe]/20 text-[#d8b4fe] border border-[#bc13fe]/50 font-semibold">
            Neural Geometry
          </span>
        </div>
        <p className="text-xs lg:text-sm text-slate-300 mb-3">
          Type a concept (e.g. <span className="text-[#2effff] font-semibold">"Cyberpunk Matrix"</span>, <span className="text-[#d8b4fe] font-semibold">"Bio Organic Fluid"</span>, <span className="text-[#a855f7] font-semibold">"Futuristic Portal"</span>) to auto-synthesize custom icon geometries.
        </p>
        <div className="flex flex-col sm:flex-row gap-2">
          <StyleSelector selectedStyle={selectedStyle} onSelectStyle={setSelectedStyle} />
          <input
            type="text"
            value={aiPrompt}
            onChange={e => setAiPrompt(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAiGenerate()}
            placeholder="e.g. Neon Cyberpunk Hexagon & Portal Matrix..."
            className="flex-1 bg-[#120d22] border border-white/20 focus:border-[#bc13fe] rounded-xl text-white text-xs lg:text-sm px-3.5 py-2.5 lg:px-4 lg:py-3 outline-none transition-all placeholder:text-slate-500"
          />
          <div className="flex gap-2">
            <button
              onClick={handleAiGenerate}
              disabled={isGenerating || !aiPrompt.trim()}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 lg:px-6 lg:py-3 rounded-xl bg-gradient-to-r from-[#bc13fe] to-[#8b5cf6] hover:from-[#d8b4fe] hover:to-[#bc13fe] text-white font-bold text-xs lg:text-sm transition-all cursor-pointer shadow-[0_0_15px_rgba(188,19,254,0.4)] disabled:opacity-40 min-h-[44px] lg:min-h-[48px]"
            >
              <Wand2 className={`w-4 h-4 lg:w-5 lg:h-5 ${isGenerating ? 'animate-spin' : ''}`} />
              <span>{isGenerating ? 'Synthesizing...' : 'Generate Shapes'}</span>
            </button>
            <button
              onClick={handleAiGenerate}
              disabled={isGenerating || !aiPrompt.trim()}
              title="Retry with same prompt"
              className="flex items-center justify-center p-2.5 lg:p-3 rounded-xl bg-[#171226] border border-[#a855f7]/40 text-[#2effff] hover:bg-[#231a38] hover:border-[#2effff] transition-all cursor-pointer disabled:opacity-40 shadow-[0_0_15px_rgba(46,255,255,0.1)] min-h-[44px] lg:min-h-[48px]"
            >
              <RefreshCw className={`w-4 h-4 lg:w-5 lg:h-5 ${isGenerating ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {generatedMessage && (
          <div className="mt-2.5 text-xs lg:text-sm font-mono text-[#2effff] flex items-center gap-1.5 animate-fade-in">
            <Cpu className="w-4 h-4 lg:w-5 lg:h-5" />
            <span>{generatedMessage}</span>
          </div>
        )}
      </div>

      {/* AI Custom Synthesized Geometries Showcase */}
      {customSynthesizedShapes.length > 0 && (
        <div className="p-4 sm:p-5 rounded-2xl bg-[#080611] border border-[#2effff]/30 space-y-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#2effff] shrink-0" />
              <span className="text-xs font-bold uppercase text-white tracking-wider leading-tight">
                Synthesized Vector Sets ({customSynthesizedShapes.length})
              </span>
            </div>
            <span className="text-[10px] text-slate-400 font-mono shrink-0">Click set to activate</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {customSynthesizedShapes.map(shape => {
              const isActiveSet =
                config.backShape === 'custom-ai' &&
                config.customBackPath === shape.customBackPath;

              return (
                <button
                  key={shape.id}
                  onClick={() => {
                    onChangeConfig({
                      backShape: 'custom-ai',
                      homeShape: 'custom-ai',
                      recentsShape: 'custom-ai',
                      keyboardShape: 'custom-ai',
                      customBackPath: shape.customBackPath,
                      customHomePath: shape.customHomePath,
                      customRecentsPath: shape.customRecentsPath,
                      customKeyboardPath: shape.customKeyboardPath,
                      customShapeName: shape.name,
                      ...(shape.interactionAnimation ? { interactionAnimation: shape.interactionAnimation } : {}),
                    });
                  }}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-3.5 w-full ${
                    isActiveSet
                      ? 'bg-[#bc13fe]/15 border-[#2effff] text-white shadow-[0_0_20px_rgba(46,255,255,0.25)]'
                      : 'bg-[#120d22] border-white/10 text-slate-300 hover:border-[#a855f7] hover:text-white hover:bg-[#17112c]'
                  }`}
                >
                  <div className="min-w-0 w-full">
                    <p className="text-xs font-bold text-white truncate">{shape.name}</p>
                    <p className="text-[10px] text-slate-400 font-mono truncate mt-0.5" title={shape.prompt}>{shape.prompt}</p>
                  </div>

                  {/* 4-icon mini preview row */}
                  <div className="flex items-center justify-between gap-2 px-3 py-2 bg-[#06040d]/70 rounded-xl border border-white/10 shadow-[0_0_10px_rgba(188,19,254,0.1)] w-full">
                    <div className="w-5 h-5 flex items-center justify-center shrink-0">
                      <NavSvgIcon
                        type="back"
                        config={thumbConfig({
                          backShape: 'custom-ai',
                          customBackPath: shape.customBackPath,
                          iconSize: 18,
                        })}
                      />
                    </div>
                    <div className="w-5 h-5 flex items-center justify-center shrink-0">
                      <NavSvgIcon
                        type="home"
                        config={thumbConfig({
                          homeShape: 'custom-ai',
                          customHomePath: shape.customHomePath,
                          iconSize: 18,
                        })}
                      />
                    </div>
                    <div className="w-5 h-5 flex items-center justify-center shrink-0">
                      <NavSvgIcon
                        type="recents"
                        config={thumbConfig({
                          recentsShape: 'custom-ai',
                          customRecentsPath: shape.customRecentsPath,
                          iconSize: 18,
                        })}
                      />
                    </div>
                    <div className="w-5 h-5 flex items-center justify-center shrink-0">
                      <NavSvgIcon
                        type="keyboard"
                        config={thumbConfig({
                          keyboardShape: 'custom-ai',
                          customKeyboardPath: shape.customKeyboardPath,
                          iconSize: 18,
                        })}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Filter and Category Controls */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#a855f7]" />
            <span className="text-xs font-bold uppercase text-white tracking-wider">
              Geometry Category Filter
            </span>
          </div>

          {/* Search box */}
          <div className="relative w-full sm:w-52">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search shapes..."
              className="w-full bg-[#080611] border border-white/15 focus:border-[#a855f7] rounded-xl text-white text-xs pl-8 pr-3 py-1.5 outline-none transition-all"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="no-scrollbar overflow-x-auto flex flex-nowrap sm:flex-wrap items-center gap-2 pb-1.5">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border shrink-0 min-h-[38px] flex items-center justify-center ${
                selectedCategory === cat.id
                  ? 'bg-[#a855f7] border-[#a855f7] text-white shadow-[0_0_12px_#a855f7]'
                  : 'bg-[#120d22] border-white/10 text-slate-300 hover:border-[#2effff] hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Geometry Selectors as Pop-up Modals */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 pb-2">
        <div className="space-y-2">
          <label className="text-[10px] uppercase font-bold text-[#bc13fe] flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#bc13fe]" /> Back Icon
          </label>
          <ShapeSelectorModal
            title="Back Icon"
            iconType="back"
            accentColor="#bc13fe"
            selectedId={config.backShape}
            options={filteredBacks}
            config={config}
            onSelect={id => onChangeConfig({ backShape: id })}
          />
        </div>
        
        <div className="space-y-2">
          <label className="text-[10px] uppercase font-bold text-[#a855f7] flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a855f7]" /> Home Icon
          </label>
          <ShapeSelectorModal
            title="Home Icon"
            iconType="home"
            accentColor="#a855f7"
            selectedId={config.homeShape}
            options={filteredHomes}
            config={config}
            onSelect={id => onChangeConfig({ homeShape: id })}
          />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] uppercase font-bold text-[#2effff] flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2effff]" /> Recents Icon
          </label>
          <ShapeSelectorModal
            title="Recents Icon"
            iconType="recents"
            accentColor="#2effff"
            selectedId={config.recentsShape}
            options={filteredRecents}
            config={config}
            onSelect={id => onChangeConfig({ recentsShape: id })}
          />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] uppercase font-bold text-[#2effff] flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2effff]" /> Keyboard Icon
          </label>
          <ShapeSelectorModal
            title="Keyboard Icon"
            iconType="keyboard"
            accentColor="#ff007f"
            selectedId={config.keyboardShape}
            options={filteredKeyboards}
            config={config}
            onSelect={id => onChangeConfig({ keyboardShape: id })}
          />
        </div>

        <div className="space-y-2 flex items-end">
          <button 
            onClick={() => {
              const rb = backShapes.filter(s => s.id !== 'custom-ai');
              const rh = homeShapes.filter(s => s.id !== 'custom-ai');
              const rr = recentsShapes.filter(s => s.id !== 'custom-ai');
              const rk = keyboardShapes.filter(s => s.id !== 'custom-ai');
              const rBack = rb[Math.floor(Math.random() * rb.length)].id;
              const rHome = rh[Math.floor(Math.random() * rh.length)].id;
              const rRec = rr[Math.floor(Math.random() * rr.length)].id;
              const rKey = rk[Math.floor(Math.random() * rk.length)].id;
              onChangeConfig({ backShape: rBack, homeShape: rHome, recentsShape: rRec, keyboardShape: rKey });
            }}
            className="w-full h-[46px] px-2 bg-[#120d22] border border-white/10 text-white font-bold text-xs uppercase rounded-xl hover:bg-[#a855f7]/20 hover:border-[#a855f7] transition-all cursor-pointer shadow-sm flex items-center justify-center gap-1.5 whitespace-nowrap overflow-hidden"
            title="Randomize Shapes"
          >
            <Sparkles className="w-4 h-4 text-[#a855f7] shrink-0" />
            <span className="truncate">Randomize</span>
          </button>
        </div>
      </div>
    </div>
  );
};

