import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Palette, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

const AI_STYLES = [
  "Doodle", "Sketch", "Monoline", "Line art", "Icon art", "Geometric",
  "Pixel art", "Hand-drawn", "Cartoon", "Kawaii & anime", "Comics",
  "Watercolor", "Hyperreal", "3D art", "Glow", "Dither", "Scrapbook", "Mixed-media"
];

interface StyleSelectorProps {
  selectedStyle: string;
  onSelectStyle: (style: string) => void;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyle, onSelectStyle }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        title="Choose Style"
        className={`flex items-center justify-center p-2.5 rounded-xl border transition-all cursor-pointer shadow-[0_0_15px_rgba(46,255,255,0.1)] ${
          selectedStyle
            ? 'bg-[#171226] border-[#bc13fe] text-[#d8b4fe] hover:bg-[#231a38]'
            : 'bg-[#171226] border-[#a855f7]/40 text-[#2effff] hover:bg-[#231a38] hover:border-[#2effff]'
        }`}
      >
        <Palette className="w-4 h-4" />
      </button>
      
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {isOpen && (
            <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-[#0f0b1a] border border-[#a855f7]/40 rounded-3xl w-full max-w-2xl overflow-hidden shadow-[0_0_40px_rgba(168,85,247,0.2)]"
              >
                <div className="flex items-center justify-between p-4 border-b border-white/10">
                  <div className="flex items-center gap-2 text-white">
                    <Palette className="w-5 h-5 text-[#bc13fe]" />
                    <h3 className="font-syne font-bold text-lg uppercase tracking-wide">Styles</h3>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-4 sm:p-6 max-h-[70vh] overflow-y-auto no-scrollbar">
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    <button
                      onClick={() => {
                        onSelectStyle('');
                        setIsOpen(false);
                      }}
                      className={`p-3 rounded-2xl border text-xs font-bold font-mono-code transition-all text-center ${
                        !selectedStyle
                          ? 'bg-[#bc13fe] border-[#bc13fe] text-black shadow-[0_0_15px_#bc13fe]'
                          : 'bg-[#120d22] border-white/10 text-slate-400 hover:border-[#2effff] hover:text-white'
                      }`}
                    >
                      None (Default)
                    </button>
                    {AI_STYLES.map((style) => (
                      <button
                        key={style}
                        onClick={() => {
                          onSelectStyle(style);
                          setIsOpen(false);
                        }}
                        className={`p-3 rounded-2xl border text-xs font-bold font-mono-code transition-all text-center ${
                          selectedStyle === style
                            ? 'bg-[#bc13fe] border-[#bc13fe] text-black shadow-[0_0_15px_#bc13fe]'
                            : 'bg-[#120d22] border-white/10 text-[#e0e0e6] hover:border-[#2effff] hover:text-white'
                        }`}
                      >
                        {style}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
};
