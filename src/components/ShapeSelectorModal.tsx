import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { X, Shapes, ChevronDown, Search } from 'lucide-react';
import { NavThemeConfig } from '../types';
import { NavSvgIcon } from './NavSvgIcon';

export interface ShapeItem<T> {
  id: T;
  label: string;
  category: string;
}

interface ShapeSelectorModalProps<T extends string> {
  title: string;
  iconType: 'back' | 'home' | 'recents' | 'keyboard';
  accentColor: string;
  selectedId: T;
  options: ShapeItem<T>[];
  config: NavThemeConfig;
  onSelect: (id: T) => void;
}

export function ShapeSelectorModal<T extends string>({
  title,
  iconType,
  accentColor,
  selectedId,
  options,
  config,
  onSelect,
}: ShapeSelectorModalProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const selectedOption = options.find(o => o.id === selectedId);

  const filteredOptions = options.filter(o =>
    o.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
    o.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const thumbConfig = (shapeId: T): NavThemeConfig => ({
    ...config,
    iconSize: 22,
    strokeWidth: 2,
    enableGlow: false,
    useGradient: false,
    iconColor: selectedId === shapeId ? '#ffffff' : accentColor,
    [`${iconType}Shape`]: shapeId,
  });

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="w-full h-[46px] lg:h-[52px] bg-[#080611] border border-white/10 text-white rounded-xl px-3.5 lg:px-4 text-xs sm:text-sm lg:text-base focus:border-[#bc13fe] outline-none transition-all cursor-pointer flex items-center justify-between gap-2 hover:border-[#bc13fe] group shadow-sm hover:shadow-[0_0_12px_rgba(188,19,254,0.2)] min-w-0"
      >
        <div className="flex items-center gap-2 lg:gap-2.5 min-w-0 flex-1">
          <div className="w-5 h-5 lg:w-6 lg:h-6 flex items-center justify-center shrink-0">
            <NavSvgIcon type={iconType} config={thumbConfig(selectedId)} />
          </div>
          <span className="font-semibold truncate text-left text-slate-100 group-hover:text-white text-xs sm:text-sm lg:text-base">
            {selectedOption ? selectedOption.label : selectedId}
          </span>
        </div>
        <ChevronDown className="w-4 h-4 lg:w-5 lg:h-5 text-white/50 group-hover:text-white shrink-0 transition-transform group-hover:translate-y-0.5" />
      </button>

      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {isOpen && (
            <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md overflow-y-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative bg-[#0d0918] border border-[#a855f7]/50 rounded-3xl w-full max-w-xl sm:max-w-2xl overflow-hidden shadow-[0_0_45px_rgba(188,19,254,0.35)] flex flex-col max-h-[85vh] my-auto"
              >
                {/* Header */}
                <div className="flex items-center justify-between p-4 sm:p-5 border-b border-white/10 shrink-0 bg-[#120d22]">
                  <div className="flex items-center gap-2.5 text-white">
                    <div
                      className="p-1.5 rounded-lg border border-white/10 bg-black/40 flex items-center justify-center"
                      style={{ color: accentColor }}
                    >
                      <Shapes className="w-5 h-5" />
                    </div>
                    <h3 className="font-syne font-bold text-base sm:text-lg uppercase tracking-wider text-white">
                      {title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/15 text-slate-300 hover:text-white transition-colors cursor-pointer"
                    title="Close"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Search Bar */}
                <div className="p-4 pb-2 shrink-0 border-b border-white/5 bg-[#0a0714]">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      placeholder={`Search ${title.toLowerCase()}...`}
                      className="w-full bg-[#080611] border border-white/15 focus:border-[#bc13fe] rounded-xl text-white text-xs pl-10 pr-3 py-2.5 outline-none transition-all placeholder:text-slate-500 font-mono"
                    />
                  </div>
                </div>

                {/* Options Grid */}
                <div className="p-4 sm:p-6 overflow-y-auto flex-1">
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 sm:gap-3">
                    {filteredOptions.map((opt) => {
                      const isSelected = selectedId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          onClick={() => {
                            onSelect(opt.id);
                            setIsOpen(false);
                          }}
                          className={`p-3 rounded-2xl border text-xs font-bold font-mono transition-all text-center flex flex-col items-center justify-center gap-2 min-h-[82px] cursor-pointer ${
                            isSelected
                              ? 'bg-gradient-to-r from-[#bc13fe] to-[#a855f7] border-[#bc13fe] text-white shadow-[0_0_20px_rgba(188,19,254,0.6)] font-extrabold'
                              : 'bg-[#120d22] border-white/10 text-[#e0e0e6] hover:border-[#2effff] hover:text-white hover:bg-[#1a1330]'
                          }`}
                        >
                          <div className="w-6 h-6 flex items-center justify-center shrink-0">
                            <NavSvgIcon
                              type={iconType}
                              config={thumbConfig(opt.id)}
                            />
                          </div>
                          <span className="truncate w-full text-[11px] leading-tight">
                            {opt.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {filteredOptions.length === 0 && (
                    <div className="py-12 text-center text-slate-400 text-xs font-mono">
                      No shapes found matching "{searchQuery}"
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
