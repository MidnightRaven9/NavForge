import React from 'react';
import { NavThemeConfig, BackIconShape, HomeIconShape, RecentsIconShape } from '../types';

interface NavSvgIconProps {
  type: 'back' | 'home' | 'recents' | 'keyboard';
  config: NavThemeConfig;
  isActive?: boolean;
  className?: string;
  id?: string;
}

export const NavSvgIcon: React.FC<NavSvgIconProps> = ({
  type,
  config,
  isActive = false,
  className = '',
  id,
}) => {
  const {
    iconSize,
    strokeWidth,
    strokeLinecap,
    strokeLinejoin,
    fillMode,
    iconColor,
    secondaryColor,
    activeIconColor,
    useGradient,
    gradientStart,
    gradientEnd,
    gradientAngle,
    enableGlow,
    glowColor,
    glowBlur,
    rotationAngle,
  } = config;

  const idSuffix = React.useId().replace(/:/g, '');
  const gradientId = `nav-grad-${type}-${idSuffix}`;
  const glowFilterId = `nav-glow-${type}-${idSuffix}`;

  // Determine actual display color
  const primaryStroke = isActive
    ? activeIconColor
    : useGradient
    ? `url(#${gradientId})`
    : iconColor;

  const fill =
    fillMode === 'solid'
      ? isActive
        ? activeIconColor
        : useGradient
        ? `url(#${gradientId})`
        : iconColor
      : fillMode === 'duotone'
      ? secondaryColor
      : 'none';

  const stroke = fillMode === 'solid' ? 'none' : primaryStroke;

  const renderBackPath = (shape: BackIconShape) => {
    switch (shape) {
      case 'chevron':
        return <path d="M15 18L9 12L15 6" />;
      case 'triangle':
        return <path d="M16 6L8 12L16 18Z" />;
      case 'arrow':
        return <path d="M19 12H5M11 6L5 12L11 18" />;
      case 'curved-back':
        return <path d="M9 14L4 9L9 4 M5 9H15C18 9 20 11 20 13.5C20 16 18 18 15 18" />;
      case 'minimal-dot':
        return (
          <>
            <path d="M13 17L8 12L13 7" />
            <circle cx="17" cy="12" r="1.5" fill={primaryStroke} stroke="none" />
          </>
        );
      case 'diamond':
        return <path d="M12 4L5 12L12 20L19 12Z" />;
      case 'custom-bar':
        return <path d="M18 5H12L6 12L12 19H18V5Z" />;
      case 'cyber-chevron':
        return (
          <g>
            <path d="M17 18L10 12L17 6" />
            <path d="M11 18L4 12L11 6" opacity="0.6" />
          </g>
        );
      case 'hexagon-arrow':
        return (
          <g>
            <path d="M17 4L8 4L3 12L8 20L17 20L22 12Z" opacity="0.3" />
            <path d="M14 16L9 12L14 8" />
          </g>
        );
      case 'organic-blob-back':
        return (
          <g>
            <path d="M20 12C20 16.5 16 20 11.5 19.5C7 19 3 15 4 10.5C5 6 9.5 3 14 4C18.5 5 20 7.5 20 12Z" opacity="0.25" />
            <path d="M14 16L8 12L14 8" />
          </g>
        );
      case 'tech-arc':
        return (
          <g>
            <path d="M19 12A7 7 0 0 0 8.5 6.5" opacity="0.5" />
            <path d="M12 17L7 12L12 7" />
          </g>
        );
      case 'polygon-back':
        return <path d="M18 4L8 12L18 20L14 12Z" />;
      case 'quadrant-back':
        return (
          <g>
            <path d="M18 18A12 12 0 0 0 6 6" />
            <path d="M10 12L6 6L12 10" />
          </g>
        );
      case 'neon-cross-back':
        return (
          <g>
            <path d="M15 12H5M10 7L5 12L10 17" />
            <circle cx="17" cy="12" r="3" opacity="0.6" />
          </g>
        );
        return <path d="M20 12H4M11 5L4 12L11 19" />;
      case 'minimal-chevron':
        return <path d="M14 18L8 12L14 6" />;
      case 'curved-hook':
        return <path d="M18 12C18 15 16 18 12 18C8 18 5 15 5 12C5 9 8 6 12 6H18M5 12L10 7M5 12L10 17" />;
      case 'scifi-crosshair':
        return (
          <g>
            <circle cx="12" cy="12" r="9" opacity="0.3" strokeDasharray="2 4" />
            <path d="M12 3V7M12 17V21M3 12H7M17 12H21M14 12L9 8M14 12L9 16" />
          </g>
        );
      case 'arrowhead':
        return <path d="M17 5L5 12L17 19L13 12Z" />;
      case 'swoosh':
        return <path d="M19 6C13 6 8 9 4 12C8 15 13 18 19 18C15 15 15 9 19 6Z" />;
      case 'pixel-pointer':
        return (
          <path d="M15 6H12V9H9V12H6V15H9V18H12V21H15V18H12V15H15V12H18V9H15V6Z" />
        );
      case 'custom-ai':
        if (config.customBackPath) {
          const raw = config.customBackPath.trim();
          if (raw.startsWith('<')) {
            return <g dangerouslySetInnerHTML={{ __html: raw }} />;
          }
          return <path d={raw} />;
        }
        return <path d="M15 18L9 12L15 6" />;
      default:
        return <path d="M15 18L9 12L15 6" />;
    }
  };

  const renderHomePath = (shape: HomeIconShape) => {
    switch (shape) {
      case 'circle':
        return <circle cx="12" cy="12" r="7" />;
      case 'square':
        return <rect x="5" y="5" width="14" height="14" rx="2" />;
      case 'rounded-square':
        return <rect x="4" y="4" width="16" height="16" rx="6" />;
      case 'house':
        return <path d="M12 3L4 10V20H20V10L12 3Z" />;
      case 'diamond':
        return <path d="M12 4L20 12L12 20L4 12Z" />;
      case 'pill':
        return <rect x="4" y="9" width="16" height="6" rx="3" />;
      case 'ring':
        return (
          <>
            <circle cx="12" cy="12" r="8" />
            <circle cx="12" cy="12" r="3.5" fill={primaryStroke} stroke="none" />
          </>
        );
      case 'hexagon':
        return <path d="M12 3L19.8 7.5V16.5L12 21L4.2 16.5V7.5Z" />;
      case 'cyber-ring':
        return (
          <g>
            <circle cx="12" cy="12" r="8" strokeDasharray="3 3" />
            <circle cx="12" cy="12" r="4" fill={primaryStroke} stroke="none" />
          </g>
        );
      case 'starburst':
        return (
          <path d="M12 3L14.2 8.5L20 9L15.5 13L17 19L12 15.8L7 19L8.5 13L4 9L9.8 8.5Z" />
        );
      case 'organic-blob-home':
        return (
          <path d="M12 3C16.5 3 20 6.5 19.5 11C19 15.5 15.5 20 11 19.5C6.5 19 3.5 15.5 4 11C4.5 6.5 7.5 3 12 3Z" />
        );
      case 'portal':
        return (
          <g>
            <rect x="3" y="3" width="18" height="18" rx="9" opacity="0.4" />
            <rect x="7" y="7" width="10" height="10" rx="5" />
            <circle cx="12" cy="12" r="2" fill={primaryStroke} stroke="none" />
          </g>
        );
      case 'capsule-home':
        return <rect x="8" y="3" width="8" height="18" rx="4" />;
      case 'cross-home':
        return (
          <g>
            <rect x="5" y="10" width="14" height="4" rx="2" />
            <rect x="10" y="5" width="4" height="14" rx="2" />
          </g>
        );
      case 'heart':
        return <path d="M12 20.35L10.55 19.03C5.4 14.36 2 11.28 2 7.5C2 4.42 4.42 2 7.5 2C9.24 2 10.91 2.81 12 4.09C13.09 2.81 14.76 2 16.5 2C19.58 2 22 4.42 22 7.5C22 11.28 18.6 14.36 13.45 19.04L12 20.35Z" />;
      case 'star':
        return <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />;
      case 'arch':
        return <path d="M5 21V12C5 8.134 8.134 5 12 5C15.866 5 19 8.134 19 12V21" />;
      case 'galaxy-orbit':
        return (
          <g>
            <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-45 12 12)" />
            <circle cx="12" cy="12" r="2" fill={primaryStroke} stroke="none" />
          </g>
        );
      case 'abstract-dot':
        return (
          <g>
            <circle cx="12" cy="12" r="3" />
            <circle cx="12" cy="5" r="1.5" />
            <circle cx="12" cy="19" r="1.5" />
            <circle cx="5" cy="12" r="1.5" />
            <circle cx="19" cy="12" r="1.5" />
          </g>
        );
      case 'custom-ai':
        if (config.customHomePath) {
          if (config.customHomePath.trim().startsWith('<')) {
            return <g dangerouslySetInnerHTML={{ __html: config.customHomePath }} />;
          }
          return <path d={config.customHomePath} />;
        }
        return <circle cx="12" cy="12" r="7" />;
      default:
        return <circle cx="12" cy="12" r="7" />;
    }
  };

  const renderRecentsPath = (shape: RecentsIconShape) => {
    switch (shape) {
      case 'square':
        return <rect x="5" y="5" width="14" height="14" rx="2" />;
      case 'rounded-square':
        return <rect x="4" y="4" width="16" height="16" rx="5" />;
      case 'cards':
        return (
          <>
            <rect x="8" y="4" width="11" height="11" rx="2" opacity="0.6" />
            <rect x="5" y="8" width="11" height="11" rx="2" />
          </>
        );
      case 'lines':
        return (
          <g fill="none" stroke={primaryStroke}>
            <line x1="5" y1="7" x2="19" y2="7" />
            <line x1="5" y1="12" x2="19" y2="12" />
            <line x1="5" y1="17" x2="19" y2="17" />
          </g>
        );
      case 'pill-grid':
        return (
          <g>
            <rect x="4" y="4" width="6.5" height="6.5" rx="2" />
            <rect x="13.5" y="4" width="6.5" height="6.5" rx="2" />
            <rect x="4" y="13.5" width="6.5" height="6.5" rx="2" />
            <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2" />
          </g>
        );
      case 'circle-dot':
        return (
          <>
            <rect x="4" y="4" width="16" height="16" rx="5" />
            <circle cx="12" cy="12" r="2.5" fill={primaryStroke} stroke="none" />
          </>
        );
      case 'dual-bar':
        return (
          <g>
            <rect x="6" y="5" width="4" height="14" rx="2" />
            <rect x="14" y="5" width="4" height="14" rx="2" />
          </g>
        );
      case 'rounded-rect':
        return <rect x="3" y="6" width="18" height="12" rx="4" />;
      case 'tri-stack':
        return (
          <g>
            <rect x="4" y="4" width="16" height="4" rx="2" />
            <rect x="4" y="10" width="16" height="4" rx="2" />
            <rect x="4" y="16" width="16" height="4" rx="2" opacity="0.5" />
          </g>
        );
      case 'cyber-frame':
        return (
          <g>
            <path d="M4 8V4H8 M16 4H20V8 M20 16V20H16 M8 20H4V16" fill="none" stroke={primaryStroke} />
            <rect x="8" y="8" width="8" height="8" rx="1" />
          </g>
        );
      case 'organic-blob-recents':
        return (
          <g>
            <path d="M5 5C5 3.5 7 3 10 3.5C13 4 19 3 19 6C19 9 17 10 18 13C19 16 17 20 13 20C9 20 4 18 4 14C4 10 5 6.5 5 5Z" opacity="0.25" />
            <rect x="7" y="7" width="10" height="10" rx="3" />
          </g>
        );
      case 'portal-recents':
        return (
          <g>
            <circle cx="12" cy="12" r="9" opacity="0.4" strokeDasharray="4 2" fill="none" stroke={primaryStroke} />
            <rect x="8" y="8" width="8" height="8" rx="2" />
          </g>
        );
      case 'tech-grid':
        return (
          <g>
            <rect x="4" y="4" width="16" height="16" rx="3" />
            <line x1="12" y1="4" x2="12" y2="20" opacity="0.5" stroke={primaryStroke} />
            <line x1="4" y1="12" x2="20" y2="12" opacity="0.5" stroke={primaryStroke} />
          </g>
        );
      case 'cross-recents':
        return (
          <g>
            <path d="M4 12H20M12 4V20" fill="none" stroke={primaryStroke} />
            <rect x="7" y="7" width="10" height="10" rx="2" opacity="0.5" />
          </g>
        );
      case 'stack':
        return (
          <g>
            <rect x="4" y="14" width="16" height="6" rx="1" />
            <rect x="6" y="9" width="12" height="6" rx="1" opacity="0.7" />
            <rect x="8" y="4" width="8" height="6" rx="1" opacity="0.4" />
          </g>
        );
      case 'grid-of-dots':
        return (
          <g>
            <circle cx="6" cy="6" r="2" />
            <circle cx="12" cy="6" r="2" />
            <circle cx="18" cy="6" r="2" />
            <circle cx="6" cy="12" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="18" cy="12" r="2" />
            <circle cx="6" cy="18" r="2" />
            <circle cx="12" cy="18" r="2" />
            <circle cx="18" cy="18" r="2" />
          </g>
        );
      case 'double-chevron':
        return (
          <g>
            <path d="M7 20L13 12L7 4" />
            <path d="M13 20L19 12L13 4" opacity="0.5" />
          </g>
        );
      case 'infinity-symbol':
        return <path d="M8 16C5.5 16 4 14.5 4 12C4 9.5 5.5 8 8 8C10.5 8 12.5 10 14.5 13C16.5 16 18.5 16 20 16C22.5 16 24 14.5 24 12C24 9.5 22.5 8 20 8C17.5 8 15.5 10 13.5 13C11.5 16 9.5 16 8 16Z" />;
      case 'gaming-dpad':
        return <path d="M9 4V9H4V15H9V20H15V15H20V9H15V4H9Z" />;
      case 'wave-squiggle':
        return <path d="M3 12C5.5 16 9.5 16 12 12C14.5 8 18.5 8 21 12" />;
      case 'custom-ai':
        if (config.customRecentsPath) {
          if (config.customRecentsPath.trim().startsWith('<')) {
            return <g dangerouslySetInnerHTML={{ __html: config.customRecentsPath }} />;
          }
          return <path d={config.customRecentsPath} />;
        }
        return <rect x="5" y="5" width="14" height="14" rx="2" />;
      default:
        return <rect x="5" y="5" width="14" height="14" rx="2" />;
    }
  };

  const renderKeyboardPath = (shape: any) => {
    switch (shape) {
      case 'chevron-down':
        return <path d="M6 9L12 15L18 9" />;
      case 'keyboard-arrow':
        return (
          <g>
            <path d="M12 16L6 10H18L12 16Z" />
            <rect x="4" y="6" width="16" height="2" rx="1" />
          </g>
        );
      case 'cross':
        return <path d="M18 6L6 18M6 6L18 18" />;
      case 'arrow-down':
        return <path d="M12 4V20M12 20L5 13M12 20L19 13" />;
      case 'arrow-down-bar':
        return <path d="M12 4V16M12 16L6 10M12 16L18 10M5 20H19" />;
      case 'triangle-down':
        return <path d="M12 18L4 8H20L12 18Z" />;
      case 'minimal-arrow-down':
        return <path d="M12 6V18M8 14L12 18L16 14" />;
      case 'chevron-double-down':
        return <path d="M6 5L12 11L18 5M6 13L12 19L18 13" />;
      case 'keyboard-keys':
        return (
          <g>
            <rect x="4" y="6" width="4" height="4" rx="1" />
            <rect x="10" y="6" width="4" height="4" rx="1" />
            <rect x="16" y="6" width="4" height="4" rx="1" />
            <rect x="4" y="12" width="16" height="4" rx="1" />
          </g>
        );
      case 'keyboard-grid':
        return (
          <g>
            <rect x="4" y="4" width="16" height="12" rx="2" />
            <path d="M8 4V16M12 4V16M16 4V16" opacity="0.3" />
            <path d="M4 10H20" opacity="0.3" />
            <path d="M9 19L12 22L15 19" />
          </g>
        );
      case 'cyber-arrow-down':
        return (
          <g>
            <path d="M12 20L6 10H18L12 20Z" fill={fill !== 'none' ? primaryStroke : 'none'} stroke={fill !== 'none' ? 'none' : primaryStroke} />
            <path d="M6 6H18" />
          </g>
        );
      case 'dash-down':
        return (
          <g>
            <path d="M17 12L12 17L7 12" />
            <path d="M7 19H17" />
          </g>
        );
      case 'drop-arrow':
        return <path d="M12 20C12 20 5 13 5 8C5 4.13401 8.13401 1 12 1C15.866 1 19 4.13401 19 8C19 13 12 20 12 20Z" />;
      case 'scifi-down':
        return (
          <g>
            <path d="M4 8L12 16L20 8" />
            <circle cx="12" cy="16" r="2" fill={primaryStroke} stroke="none" />
          </g>
        );
      case 'curved-arrow-down':
        return <path d="M6 7C6 11.4183 9.5817 15 14 15H18M14 11L18 15L14 19" />;
      case 'collapse-arrow':
        return <path d="M4 14L12 20L20 14M4 10L12 16L20 10" />;
      case 'minimize-arrows':
        return <path d="M4 14L12 18L20 14M4 10L12 14L20 10M4 6L12 10L20 6" />;
      case 'box-arrow-down':
        return <path d="M20 16V18C20 19.1046 19.1046 20 18 20H6C4.89543 20 4 19.1046 4 18V16M12 4V16M12 16L8 12M12 16L16 12" />;
      case 'swoosh-down':
        return <path d="M5 8C5 8 10 14 12 18C14 14 19 8 19 8" />;
      case 'x-circle':
        return (
          <g>
            <circle cx="12" cy="12" r="9" />
            <path d="M9 9L15 15M15 9L9 15" />
          </g>
        );
      case 'dot-arrow-down':
        return (
          <g>
            <circle cx="12" cy="5" r="1.5" fill={primaryStroke} stroke="none" />
            <path d="M12 9V19M12 19L8 15M12 19L16 15" />
          </g>
        );
      case 'custom-ai':
        if (config.customKeyboardPath) {
          if (config.customKeyboardPath.trim().startsWith('<')) {
            return <g dangerouslySetInnerHTML={{ __html: config.customKeyboardPath }} />;
          }
          return <path d={config.customKeyboardPath} />;
        }
        return <path d="M6 9L12 15L18 9" />;
      default:
        return <path d="M6 9L12 15L18 9" />;
    }
  };

  const getShapeContent = () => {
    if (type === 'back') return renderBackPath(config.backShape);
    if (type === 'home') return renderHomePath(config.homeShape);
    if (type === 'keyboard') return renderKeyboardPath(config.keyboardShape);
    return renderRecentsPath(config.recentsShape);
  };

  // Convert gradient angle to x1, y1, x2, y2 coordinates
  const rad = (gradientAngle * Math.PI) / 180;
  const x1 = Math.round(50 + Math.sin(rad) * 50);
  const y1 = Math.round(50 + Math.cos(rad) * 50);
  const x2 = Math.round(50 - Math.sin(rad) * 50);
  const y2 = Math.round(50 - Math.cos(rad) * 50);

  // Determine if this is a custom AI shape
  const isCustomAi = 
    (type === 'back' && config.backShape === 'custom-ai') ||
    (type === 'home' && config.homeShape === 'custom-ai') ||
    (type === 'recents' && config.recentsShape === 'custom-ai') ||
    (type === 'keyboard' && config.keyboardShape === 'custom-ai');

  return (
    <svg
      id={id}
      width={iconSize}
      height={iconSize}
      viewBox={isCustomAi ? "0 0 64 64" : "0 0 24 24"}
      fill="none"
      style={{
        maxWidth: '100%',
        maxHeight: '100%',
        transform: rotationAngle ? `rotate(${rotationAngle}deg)` : undefined,
        filter: enableGlow ? `url(#${glowFilterId})` : undefined,
        transition: 'all 0.2s ease',
      }}
      className={`select-none ${className}`}
    >
      <defs>
        {useGradient && (
          <linearGradient
            id={gradientId}
            x1={`${x1}%`}
            y1={`${y1}%`}
            x2={`${x2}%`}
            y2={`${y2}%`}
          >
            <stop offset="0%" stopColor={gradientStart} />
            <stop offset="100%" stopColor={gradientEnd} />
          </linearGradient>
        )}

        {enableGlow && (
          <filter id={glowFilterId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={glowBlur / 2} result="coloredBlur" />
            <feFlood floodColor={glowColor} floodOpacity="0.8" result="glowColor" />
            <feComposite in="glowColor" in2="coloredBlur" operator="in" result="softGlow" />
            <feMerge>
              <feMergeNode in="softGlow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        )}
      </defs>

      <g
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap={strokeLinecap}
        strokeLinejoin={strokeLinejoin}
      >
        {getShapeContent()}
      </g>
    </svg>
  );
};
