export type BackIconShape =
  | 'chevron'
  | 'triangle'
  | 'arrow'
  | 'curved-back'
  | 'minimal-dot'
  | 'diamond'
  | 'custom-bar'
  | 'cyber-chevron'
  | 'hexagon-arrow'
  | 'organic-blob-back'
  | 'tech-arc'
  | 'polygon-back'
  | 'quadrant-back'
  | 'neon-cross-back'
  | 'classic-arrow'
  | 'minimal-chevron'
  | 'curved-hook'
  | 'scifi-crosshair'
  | 'arrowhead'
  | 'swoosh'
  | 'pixel-pointer'
  | 'custom-ai';

export type HomeIconShape =
  | 'circle'
  | 'square'
  | 'rounded-square'
  | 'house'
  | 'diamond'
  | 'pill'
  | 'ring'
  | 'hexagon'
  | 'cyber-ring'
  | 'starburst'
  | 'organic-blob-home'
  | 'portal'
  | 'capsule-home'
  | 'cross-home'
  | 'heart'
  | 'star'
  | 'arch'
  | 'galaxy-orbit'
  | 'abstract-dot'
  | 'custom-ai';

export type RecentsIconShape =
  | 'square'
  | 'rounded-square'
  | 'cards'
  | 'lines'
  | 'pill-grid'
  | 'circle-dot'
  | 'dual-bar'
  | 'rounded-rect'
  | 'tri-stack'
  | 'cyber-frame'
  | 'organic-blob-recents'
  | 'portal-recents'
  | 'tech-grid'
  | 'cross-recents'
  | 'stack'
  | 'grid-of-dots'
  | 'double-chevron'
  | 'infinity-symbol'
  | 'gaming-dpad'
  | 'wave-squiggle'
  | 'custom-ai';

export type KeyboardIconShape =
  | 'chevron-down'
  | 'keyboard-arrow'
  | 'cross'
  | 'arrow-down'
  | 'arrow-down-bar'
  | 'triangle-down'
  | 'minimal-arrow-down'
  | 'chevron-double-down'
  | 'keyboard-keys'
  | 'keyboard-grid'
  | 'cyber-arrow-down'
  | 'dash-down'
  | 'drop-arrow'
  | 'scifi-down'
  | 'curved-arrow-down'
  | 'collapse-arrow'
  | 'minimize-arrows'
  | 'box-arrow-down'
  | 'swoosh-down'
  | 'x-circle'
  | 'dot-arrow-down'
  | 'custom-ai';

export type ShapeCategory = 'all' | 'classic' | 'geometric' | 'organic' | 'cyberpunk' | 'futuristic' | 'custom-ai';

export type FillMode = 'outline' | 'solid' | 'gradient' | 'duotone';

export type PhoneWallpaper =
  | 'cyberpunk'
  | 'abstract'
  | 'amoled'
  | 'light'
  | 'sunset'
  | 'neon'
  | 'mesh';

export interface SynthesizedShape {
  id: string;
  name: string;
  prompt: string;
  customBackPath: string;
  customHomePath: string;
  customRecentsPath: string;
  customKeyboardPath?: string;
  interactionAnimation?: 'pulse-solid' | 'pulse-ring' | 'pulse-double' | 'pulse-square' | 'pulse-burst' | 'pulse-diamond' | 'pulse-glow' | 'pulse-sonar' | 'pulse-hexagon' | 'pulse-triangle' | 'pulse-shockwave' | 'pulse-cross';
}

export interface NavThemeConfig {
  name: string;
  description: string;
  backShape: BackIconShape;
  homeShape: HomeIconShape;
  recentsShape: RecentsIconShape;
  keyboardShape: KeyboardIconShape;
  iconSize: number; // 16 - 48

  strokeWidth: number; // 1 - 6
  strokeLinecap: 'round' | 'square' | 'butt';
  strokeLinejoin: 'round' | 'miter' | 'bevel';
  fillMode: FillMode;
  iconColor: string;
  secondaryColor: string;
  activeIconColor: string;
  useGradient: boolean;
  gradientStart: string;
  gradientEnd: string;
  gradientAngle: number;
  enableGlow: boolean;
  glowColor: string;
  glowBlur: number;
  glowSpread: number;
  rotationAngle: number;
  iconGap: number; // 20 - 80
  barBgColor: string;
  barBorderColor: string;
  barBlur: number; // 0 - 30
  barRadius: number; // 0 - 32
  barFloating: boolean;
  barHeight: number; // 36 - 64
  barPaddingHorizontal: number; // 12 - 32
  phoneWallpaper: PhoneWallpaper;
  orientation: 'portrait' | 'landscape';
  exportPadding?: number; // 0 - 45 (percentage margin for Samsung NavStar, default 10)
  customBackPath?: string;
  customHomePath?: string;
  customRecentsPath?: string;
  customKeyboardPath?: string;
  customShapeName?: string;
  interactionAnimation?: 'pulse-solid' | 'pulse-ring' | 'pulse-double' | 'pulse-square' | 'pulse-burst' | 'pulse-diamond' | 'pulse-glow' | 'pulse-sonar' | 'pulse-hexagon' | 'pulse-triangle' | 'pulse-shockwave' | 'pulse-cross';
}

export interface SavedPreset {
  id: string;
  timestamp: number;
  config: NavThemeConfig;
}

export interface PromptBlocks {
  vectorPrompt: string;
  imagePrompt: string;
  llmPrompt: string;
}
