import React, { useState } from 'react';
import { Wand2, Terminal, Menu, X, Sparkles, Layers, Bookmark, Code, HelpCircle } from 'lucide-react';
import { UserAuth } from './UserAuth';

interface HeaderProps {
  onOpenAiModal: () => void;
  onScrollToSection: (id: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenAiModal, onScrollToSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    onScrollToSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-2 sm:top-4 z-50 w-full mb-4 sm:mb-6">
      <nav className="h-14 sm:h-16 lg:h-20 flex items-center justify-between px-3.5 sm:px-6 lg:px-8 rounded-2xl border border-[#a855f7]/30 bg-[#0f0b1a]/90 backdrop-blur-xl shadow-[0_0_25px_rgba(168,85,247,0.15)]">
        {/* Brand identity */}
        <div
          className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group"
          onClick={() => handleNavClick('studio')}
        >
          <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-xl bg-gradient-to-tr from-[#bc13fe] to-[#8b5cf6] flex items-center justify-center shadow-[0_0_15px_#bc13fe] group-hover:scale-105 transition-transform shrink-0">
            <Terminal className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-white" />
          </div>
          <div>
            <h1 className="text-base sm:text-lg lg:text-xl font-bold tracking-tight leading-none text-white flex items-center gap-1.5">
              <span>NAVFORGE</span>
              <span className="text-[10px] sm:text-xs lg:text-sm px-1.5 py-0.5 lg:px-2 lg:py-0.5 rounded-full bg-[#bc13fe]/20 text-[#d8b4fe] border border-[#bc13fe]/40 font-mono font-semibold">
                2.0
              </span>
            </h1>
            <span className="text-[10px] sm:text-[11px] lg:text-xs text-[#2effff] font-mono tracking-wide block mt-0.5">
              Icon Studio
            </span>
          </div>
        </div>

        {/* Navigation Links (Desktop) */}
        <div className="hidden md:flex items-center gap-6 lg:gap-10 text-xs lg:text-sm font-semibold text-slate-300">
          <button
            onClick={() => handleNavClick('studio')}
            className="hover:text-[#2effff] transition-colors cursor-pointer min-h-[36px] lg:min-h-[44px] flex items-center"
          >
            Studio
          </button>
          <button
            onClick={() => handleNavClick('presets')}
            className="hover:text-[#2effff] transition-colors cursor-pointer min-h-[36px] lg:min-h-[44px] flex items-center"
          >
            Presets
          </button>
          <button
            onClick={() => handleNavClick('how-it-works')}
            className="hover:text-[#2effff] transition-colors cursor-pointer min-h-[36px] lg:min-h-[44px] flex items-center"
          >
            Workflow
          </button>
          <button
            onClick={() => handleNavClick('prompt-blocks')}
            className="hover:text-[#2effff] transition-colors cursor-pointer min-h-[36px] lg:min-h-[44px] flex items-center"
          >
            Prompts
          </button>
          <button
            onClick={() => handleNavClick('faq')}
            className="hover:text-[#2effff] transition-colors cursor-pointer min-h-[36px] lg:min-h-[44px] flex items-center"
          >
            FAQ
          </button>
        </div>

        {/* User Auth & Mobile Menu Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <UserAuth />

          {/* Mobile Navigation Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(prev => !prev)}
            className="md:hidden p-2 rounded-xl bg-[#171226] border border-white/10 text-slate-300 hover:text-white min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#2effff]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 p-4 rounded-2xl border border-[#a855f7]/30 bg-[#0f0b1a]/95 backdrop-blur-2xl shadow-[0_0_30px_rgba(168,85,247,0.2)] space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
          <button
            onClick={() => handleNavClick('studio')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-[#171226] border border-white/10 text-xs font-bold text-white hover:border-[#2effff] hover:text-[#2effff] transition-all min-h-[44px]"
          >
            <Layers className="w-4 h-4 text-[#bc13fe]" />
            <span>Studio Customizer</span>
          </button>
          <button
            onClick={() => handleNavClick('presets')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-[#171226] border border-white/10 text-xs font-bold text-white hover:border-[#2effff] hover:text-[#2effff] transition-all min-h-[44px]"
          >
            <Bookmark className="w-4 h-4 text-[#2effff]" />
            <span>Theme Presets</span>
          </button>
          <button
            onClick={() => handleNavClick('prompt-blocks')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-[#171226] border border-white/10 text-xs font-bold text-white hover:border-[#2effff] hover:text-[#2effff] transition-all min-h-[44px]"
          >
            <Code className="w-4 h-4 text-[#bc13fe]" />
            <span>Code & Prompts Terminal</span>
          </button>
          <button
            onClick={() => handleNavClick('how-it-works')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-[#171226] border border-white/10 text-xs font-bold text-white hover:border-[#2effff] hover:text-[#2effff] transition-all min-h-[44px]"
          >
            <Sparkles className="w-4 h-4 text-[#2effff]" />
            <span>Studio Workflow</span>
          </button>
          <button
            onClick={() => handleNavClick('faq')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-[#171226] border border-white/10 text-xs font-bold text-white hover:border-[#2effff] hover:text-[#2effff] transition-all min-h-[44px]"
          >
            <HelpCircle className="w-4 h-4 text-[#bc13fe]" />
            <span>Frequently Asked Questions</span>
          </button>
        </div>
      )}
    </header>
  );
};



