import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { NavSvgIcon } from '../components/NavSvgIcon';
import { NavThemeConfig } from '../types';

export function generateSvgCode(config: NavThemeConfig): string {
  const { iconSize, iconGap, barBgColor, barBorderColor, barRadius, barHeight } = config;
  const totalWidth = iconSize * 4 + iconGap * 3 + 40;

  const getSvgStr = (type: 'back'|'home'|'recents'|'keyboard', x: number) => {
    const markup = renderToStaticMarkup(React.createElement(NavSvgIcon, { type: type, config: config }));
    return markup.replace('<svg ', `<svg x="${x}" y="${(barHeight - iconSize) / 2}" `);
  };

  return `<svg width="${totalWidth}" height="${barHeight}" viewBox="0 0 ${totalWidth} ${barHeight}" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Navigation Bar Background -->
  <rect width="100%" height="100%" rx="${barRadius}" fill="${barBgColor}" stroke="${barBorderColor}" stroke-width="1" />
  
  <!-- Back Icon -->
  ${getSvgStr('back', 20)}
  
  <!-- Home Icon -->
  ${getSvgStr('home', 20 + iconSize + iconGap)}
  
  <!-- Recents Icon -->
  ${getSvgStr('recents', 20 + (iconSize + iconGap) * 2)}
  
  <!-- Keyboard Icon -->
  ${getSvgStr('keyboard', 20 + (iconSize + iconGap) * 3)}
</svg>`;
}

export function generateReactJsxCode(config: NavThemeConfig): string {
  const getSvgStr = (type: 'back'|'home'|'recents'|'keyboard') => {
    return renderToStaticMarkup(React.createElement(NavSvgIcon, { type: type, config: config }));
  };

  return `import React from 'react';

export const AndroidNavBar: React.FC = () => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '${config.barHeight}px',
        padding: '0 ${config.barPaddingHorizontal}px',
        backgroundColor: '${config.barBgColor}',
        borderColor: '${config.barBorderColor}',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderRadius: '${config.barRadius}px',
        backdropFilter: 'blur(${config.barBlur}px)',
      }}
    >
      {/* Back Button */}
      <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
        ${getSvgStr('back')}
      </button>

      {/* Home Button */}
      <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
        ${getSvgStr('home')}
      </button>

      {/* Recents Button */}
      <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
        ${getSvgStr('recents')}
      </button>

      {/* Keyboard Button */}
      <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
        ${getSvgStr('keyboard')}
      </button>
    </div>
  );
};`;
}

export function generateAndroidXmlCode(config: NavThemeConfig): string {
  const getPathData = (type: 'back' | 'home' | 'recents' | 'keyboard') => {
    let customPath = '';
    let shape = '';
    if (type === 'back') { shape = config.backShape; customPath = config.customBackPath || ''; }
    else if (type === 'home') { shape = config.homeShape; customPath = config.customHomePath || ''; }
    else if (type === 'recents') { shape = config.recentsShape; customPath = config.customRecentsPath || ''; }
    else if (type === 'keyboard') { shape = config.keyboardShape; customPath = config.customKeyboardPath || ''; }

    if (shape === 'custom-ai' && customPath) {
      const match = customPath.match(/d="([^"]+)"/);
      if (match) return match[1];
      if (!customPath.startsWith('<')) return customPath;
    }

    if (type === 'back') return "M15,18 L9,12 L15,6";
    if (type === 'home') return "M12,5 A7,7 0 1,0 12,19 A7,7 0 1,0 12,5 Z";
    if (type === 'recents') return "M5,5 h14 v14 h-14 z";
    return "M6,9 L12,15 L18,9";
  };

  return `<!-- res/drawable/ic_nav_bar_vector.xml -->
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="${config.iconSize}dp"
    android:height="${config.iconSize}dp"
    android:viewportWidth="${config.backShape === 'custom-ai' ? '64' : '24'}"
    android:viewportHeight="${config.backShape === 'custom-ai' ? '64' : '24'}">

    <!-- Back Button -->
    <path
        android:pathData="${getPathData('back')}"
        android:strokeColor="${config.iconColor}"
        android:strokeWidth="${config.strokeWidth}"
        android:strokeLineCap="${config.strokeLinecap}" />

    <!-- Home Button -->
    <path
        android:pathData="${getPathData('home')}"
        android:strokeColor="${config.iconColor}"
        android:strokeWidth="${config.strokeWidth}" />

    <!-- Recents Button -->
    <path
        android:pathData="${getPathData('recents')}"
        android:strokeColor="${config.iconColor}"
        android:strokeWidth="${config.strokeWidth}" />

    <!-- Keyboard Button -->
    <path
        android:pathData="${getPathData('keyboard')}"
        android:strokeColor="${config.iconColor}"
        android:strokeWidth="${config.strokeWidth}"
        android:strokeLineCap="${config.strokeLinecap}" />
</vector>`;
}

export function generateCssCode(config: NavThemeConfig): string {
  return `/* NavForge Custom Navigation Bar Styling */
.nav-bar-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: 360px;
  height: ${config.barHeight}px;
  padding: 0 ${config.barPaddingHorizontal}px;
  background: ${config.barBgColor};
  border: 1px solid ${config.barBorderColor};
  border-radius: ${config.barRadius}px;
  backdrop-filter: blur(${config.barBlur}px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4);
}

.nav-icon {
  width: ${config.iconSize}px;
  height: ${config.iconSize}px;
  stroke: ${config.iconColor};
  stroke-width: ${config.strokeWidth}px;
  transition: transform 0.15s ease, filter 0.15s ease;
}

.nav-icon:hover {
  transform: translateY(-2px);
  filter: drop-shadow(0 0 8px ${config.glowColor || config.iconColor});
}`;
}

export function generatePromptBlock(config: NavThemeConfig): string {
  return `[NavForge AI Generator Prompt Block]
A set of modern 4-button Android system navigation icons (${config.name}).
- Back Icon: ${config.backShape} shape
- Home Icon: ${config.homeShape} shape
- Recents Icon: ${config.recentsShape} shape
- Aesthetic: ${config.description}
- Color Palette: Primary ${config.iconColor}, Accent ${config.secondaryColor}, Gradient Start ${config.gradientStart} to End ${config.gradientEnd}
- Geometry Specs: Stroke width ${config.strokeWidth}px, Size ${config.iconSize}px, Fill Mode: ${config.fillMode}, Glow: ${config.enableGlow ? config.glowColor : 'None'}.
- Navigation Bar: ${config.barFloating ? 'Floating pill' : 'Edge-to-edge bar'} with ${config.barBlur}px backdrop blur and ${config.barRadius}px rounded corners.
High resolution UI asset, vector precision, isolated clean transparent background, pixel perfect UI scale.`;
}
