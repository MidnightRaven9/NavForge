import React from 'react';
import { motion } from 'motion/react';
import { NavThemeConfig } from '../types';

interface Props {
  config: NavThemeConfig;
}

export const InteractionRipple: React.FC<Props> = ({ config }) => {
  const type = config.interactionAnimation || 'pulse-solid';
  const mainColor = config.activeIconColor || '#bc13fe';
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '188, 19, 254';
  };
  const rgb = hexToRgb(mainColor);

  switch (type) {
    case 'pulse-ring':
      return <motion.span initial={{ scale: 0.5, opacity: 1 }} animate={{ scale: 2.5, opacity: 0 }} transition={{ duration: 0.4 }} className="absolute w-8 h-8 rounded-full border-[3px] pointer-events-none" style={{ borderColor: mainColor }} />;
    case 'pulse-square':
      return <motion.span initial={{ scale: 0.5, opacity: 1 }} animate={{ scale: 2.2, opacity: 0, rotate: 180 }} transition={{ duration: 0.5 }} className="absolute w-8 h-8 rounded-lg border-[3px] pointer-events-none" style={{ borderColor: mainColor }} />;
    case 'pulse-glow':
      return <motion.span initial={{ scale: 0.8, opacity: 0.8 }} animate={{ scale: 1.8, opacity: 0 }} transition={{ duration: 0.6 }} className="absolute w-12 h-12 rounded-full blur-lg pointer-events-none" style={{ backgroundColor: mainColor }} />;
    case 'pulse-double':
      return (
        <>
          <motion.span initial={{ scale: 0.5, opacity: 1 }} animate={{ scale: 2.5, opacity: 0 }} transition={{ duration: 0.4 }} className="absolute w-8 h-8 rounded-full border-[2px] pointer-events-none" style={{ borderColor: mainColor }} />
          <motion.span initial={{ scale: 0.5, opacity: 1 }} animate={{ scale: 2.0, opacity: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="absolute w-8 h-8 rounded-full border-[2px] pointer-events-none" style={{ borderColor: mainColor }} />
        </>
      );
    case 'pulse-diamond':
      return <motion.span initial={{ scale: 0.5, opacity: 1, rotate: 45 }} animate={{ scale: 2.2, opacity: 0, rotate: 45 }} transition={{ duration: 0.4 }} className="absolute w-8 h-8 rounded-sm border-[2px] pointer-events-none" style={{ borderColor: mainColor }} />;
    case 'pulse-burst':
      return <motion.span initial={{ scale: 0.5, opacity: 1, rotate: 0 }} animate={{ scale: 2.5, opacity: 0, rotate: 90 }} transition={{ duration: 0.5 }} className="absolute w-8 h-8 rounded-full border-[3px] border-dashed pointer-events-none" style={{ borderColor: mainColor }} />;
    case 'pulse-sonar':
      return (
        <>
          <motion.span initial={{ scale: 0.2, opacity: 0.8 }} animate={{ scale: 3.0, opacity: 0 }} transition={{ duration: 0.6, ease: "easeOut" }} className="absolute w-8 h-8 rounded-full border-[1.5px] pointer-events-none" style={{ borderColor: mainColor }} />
          <motion.span initial={{ scale: 0.2, opacity: 0.8 }} animate={{ scale: 3.0, opacity: 0 }} transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }} className="absolute w-8 h-8 rounded-full border-[1.5px] pointer-events-none" style={{ borderColor: mainColor }} />
          <motion.span initial={{ scale: 0.2, opacity: 0.8 }} animate={{ scale: 3.0, opacity: 0 }} transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }} className="absolute w-8 h-8 rounded-full border-[1.5px] pointer-events-none" style={{ borderColor: mainColor }} />
        </>
      );
    case 'pulse-hexagon':
      return <motion.span initial={{ scale: 0.5, opacity: 0.6, rotate: 0 }} animate={{ scale: 2.5, opacity: 0, rotate: 30 }} transition={{ duration: 0.5 }} className="absolute w-8 h-8 pointer-events-none" style={{ backgroundColor: mainColor, clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' }} />;
    case 'pulse-triangle':
      return <motion.span initial={{ scale: 0.5, opacity: 0.6, rotate: 0 }} animate={{ scale: 2.8, opacity: 0, rotate: -60 }} transition={{ duration: 0.5 }} className="absolute w-8 h-8 pointer-events-none" style={{ backgroundColor: mainColor, clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }} />;
    case 'pulse-shockwave':
      return <motion.span initial={{ scale: 0.2, opacity: 1, borderWidth: '12px' }} animate={{ scale: 3.5, opacity: 0, borderWidth: '0px' }} transition={{ duration: 0.4, ease: "easeOut" }} className="absolute w-8 h-8 rounded-full pointer-events-none border-solid" style={{ borderColor: mainColor }} />;
    case 'pulse-cross':
      return (
        <>
          <motion.span initial={{ scale: 0.5, opacity: 1, rotate: 45 }} animate={{ scale: 2.5, opacity: 0, rotate: 135 }} transition={{ duration: 0.5 }} className="absolute w-8 h-1 pointer-events-none" style={{ backgroundColor: mainColor }} />
          <motion.span initial={{ scale: 0.5, opacity: 1, rotate: 45 }} animate={{ scale: 2.5, opacity: 0, rotate: 135 }} transition={{ duration: 0.5 }} className="absolute w-1 h-8 pointer-events-none" style={{ backgroundColor: mainColor }} />
        </>
      );
    case 'pulse-solid':
    default:
      return <motion.span initial={{ scale: 0, opacity: 0.6 }} animate={{ scale: 2.5, opacity: 0 }} transition={{ duration: 0.35 }} className="absolute w-8 h-8 rounded-full pointer-events-none shadow-lg" style={{ backgroundColor: `rgba(${rgb}, 0.5)`, boxShadow: `0 0 15px ${mainColor}` }} />;
  }
};
