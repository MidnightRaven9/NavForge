import React, { useState } from 'react';
import { NavThemeConfig } from '../types';
import {
  generateSvgCode,
  generateReactJsxCode,
  generateAndroidXmlCode,
  generateCssCode,
  generatePromptBlock,
} from '../utils/codeGenerators';
import { Download, Copy, Check, Code, FileText, Image as ImageIcon, Sparkles, Sliders } from 'lucide-react';
import ExportButton from './ExportButton';

interface ExportPanelProps {
  config: NavThemeConfig;
  onChangeConfig?: (updates: Partial<NavThemeConfig>) => void;
}

export const ExportPanel: React.FC<ExportPanelProps> = ({ config, onChangeConfig }) => {
  const [activeTab, setActiveTab] = useState<'svg' | 'jsx' | 'xml' | 'css' | 'prompt'>('svg');
  const [copied, setCopied] = useState(false);

  const getCode = () => {
    switch (activeTab) {
      case 'svg':
        return generateSvgCode(config);
      case 'jsx':
        return generateReactJsxCode(config);
      case 'xml':
        return generateAndroidXmlCode(config);
      case 'css':
        return generateCssCode(config);
      case 'prompt':
        return generatePromptBlock(config);
    }
  };

  const handleCopy = () => {
    const code = getCode();
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadSvg = () => {
    const svgData = generateSvgCode(config);
    const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${config.name.toLowerCase().replace(/\s+/g, '_')}_nav_icons.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadPng = () => {
    const svgString = generateSvgCode(config);
    const img = new Image();
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1200;
      canvas.height = 400;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 100, 100, 1000, 200);
        const pngUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = pngUrl;
        link.download = `${config.name.toLowerCase().replace(/\s+/g, '_')}_nav_icons.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  return (
    <div id="prompt-blocks" className="w-full my-6 sm:my-8 p-4 sm:p-6 lg:p-8 rounded-3xl bg-[#0f0b1a]/90 border border-[#a855f7]/30 space-y-4 sm:space-y-5 shadow-[0_0_30px_rgba(168,85,247,0.1)] backdrop-blur-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <Code className="w-5 h-5 text-[#bc13fe]" />
            <span>Export Code & Assets</span>
          </h3>
          <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5">
            Export production vectors, React components, Jetpack Compose XML, and PNG images.
          </p>
        </div>

        {/* Action Downloads */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
          <button
            onClick={handleDownloadSvg}
            className="flex items-center justify-center gap-1.5 px-4 py-2.5 lg:px-5 lg:py-3 rounded-xl bg-[#171226] hover:bg-[#231a38] border border-[#2effff]/40 text-xs lg:text-sm font-bold text-[#2effff] transition-all cursor-pointer shadow-[0_0_12px_rgba(46,255,255,0.15)] min-h-[44px] lg:min-h-[48px]"
          >
            <Download className="w-4 h-4 lg:w-5 lg:h-5 text-[#2effff]" />
            <span>Export SVG</span>
          </button>
          <button
            onClick={handleDownloadPng}
            className="flex items-center justify-center gap-1.5 px-4 py-2.5 lg:px-5 lg:py-3 rounded-xl bg-gradient-to-r from-[#bc13fe] to-[#8b5cf6] hover:from-[#d8b4fe] hover:to-[#bc13fe] text-xs lg:text-sm font-bold text-white transition-all cursor-pointer shadow-[0_0_15px_rgba(188,19,254,0.3)] min-h-[44px] lg:min-h-[48px]"
            title="Download full bar as PNG"
          >
            <ImageIcon className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
            <span>Download Bar PNG</span>
          </button>
        </div>
      </div>

      {/* Individual Icon PNG Exports Grid */}
      <div className="p-4 lg:p-6 rounded-2xl bg-[#080611] border border-white/10 space-y-3 lg:space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-2.5 lg:pb-3.5">
          <div>
            <span className="text-[11px] sm:text-xs lg:text-sm font-bold text-[#2effff] uppercase tracking-wider block">
              Individual Glyph PNG Exports
            </span>
            <span className="text-[10px] sm:text-[11px] lg:text-xs text-slate-400">
              Export isolated icon PNGs for Samsung NavStar & custom launchers
            </span>
          </div>

          {/* Export Padding Slider */}
          {onChangeConfig && (
            <div className="flex items-center gap-2.5 bg-[#120d22] px-3 py-1.5 lg:px-4 lg:py-2 rounded-xl border border-white/10 text-xs lg:text-sm">
              <Sliders className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#2effff] shrink-0" />
              <div className="flex items-center gap-2">
                <span className="text-slate-300 text-[11px] lg:text-xs font-medium whitespace-nowrap">Export Padding:</span>
                <input
                  type="range"
                  min="0"
                  max="45"
                  step="1"
                  value={config.exportPadding ?? 10}
                  onChange={e => onChangeConfig({ exportPadding: Number(e.target.value) })}
                  className="w-20 sm:w-28 lg:w-36 accent-[#bc13fe] cursor-pointer"
                />
                <span className="font-mono text-[#2effff] font-bold text-[11px] lg:text-xs min-w-[32px] text-right">
                  {config.exportPadding ?? 10}%
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 lg:gap-4">
          <ExportButton
            svgId="icon-back"
            label="Export Back"
            fileName={`${config.name.toLowerCase().replace(/\s+/g, '_')}_icon_back.png`}
            pixelRatio={4}
            exportPadding={config.exportPadding ?? 10}
            className="flex items-center justify-center gap-2 px-4 py-3 lg:px-5 lg:py-3.5 rounded-xl bg-[#120d22] hover:bg-[#1d1633] border border-[#2effff]/60 text-xs lg:text-sm font-bold text-[#2effff] transition-all cursor-pointer shadow-[0_0_12px_rgba(46,255,254,0.15)] min-h-[44px] lg:min-h-[48px]"
          />
          <ExportButton
            svgId="icon-home"
            label="Export Home"
            fileName={`${config.name.toLowerCase().replace(/\s+/g, '_')}_icon_home.png`}
            pixelRatio={4}
            exportPadding={config.exportPadding ?? 10}
            className="flex items-center justify-center gap-2 px-4 py-3 lg:px-5 lg:py-3.5 rounded-xl bg-[#120d22] hover:bg-[#1d1633] border border-[#bc13fe]/60 text-xs lg:text-sm font-bold text-[#d8b4fe] transition-all cursor-pointer shadow-[0_0_12px_rgba(188,19,254,0.2)] min-h-[44px] lg:min-h-[48px]"
          />
          <ExportButton
            svgId="icon-recents"
            label="Export Recents"
            fileName={`${config.name.toLowerCase().replace(/\s+/g, '_')}_icon_recents.png`}
            pixelRatio={4}
            exportPadding={config.exportPadding ?? 10}
            className="flex items-center justify-center gap-2 px-4 py-3 lg:px-5 lg:py-3.5 rounded-xl bg-[#120d22] hover:bg-[#1d1633] border border-[#2effff]/60 text-xs lg:text-sm font-bold text-[#2effff] transition-all cursor-pointer shadow-[0_0_12px_rgba(46,255,254,0.15)] min-h-[44px] lg:min-h-[48px]"
          />
          <ExportButton
            svgId="icon-keyboard"
            label="Export Keyboard"
            fileName={`${config.name.toLowerCase().replace(/\s+/g, '_')}_icon_keyboard.png`}
            pixelRatio={4}
            exportPadding={config.exportPadding ?? 10}
            className="flex items-center justify-center gap-2 px-4 py-3 lg:px-5 lg:py-3.5 rounded-xl bg-[#120d22] hover:bg-[#1d1633] border border-[#bc13fe]/60 text-xs lg:text-sm font-bold text-[#d8b4fe] transition-all cursor-pointer shadow-[0_0_12px_rgba(188,19,254,0.2)] min-h-[44px] lg:min-h-[48px]"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="no-scrollbar overflow-x-auto flex flex-nowrap sm:flex-wrap items-center gap-2 lg:gap-3 pb-1.5">
        {[
          { id: 'svg', label: 'Raw SVG Bundle', icon: FileText },
          { id: 'jsx', label: 'React Component', icon: Code },
          { id: 'xml', label: 'Android Vector XML', icon: Code },
          { id: 'css', label: 'CSS Stylesheet', icon: Code },
          { id: 'prompt', label: 'AI Prompt Block', icon: Sparkles },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center justify-center gap-2 px-3.5 py-2.5 lg:px-5 lg:py-3 rounded-xl border text-xs lg:text-sm font-semibold transition-all cursor-pointer shrink-0 min-h-[40px] lg:min-h-[48px] ${
              activeTab === tab.id
                ? 'bg-[#bc13fe] border-[#bc13fe] text-white shadow-[0_0_15px_rgba(188,19,254,0.4)]'
                : 'bg-[#080611] border-white/10 text-slate-300 hover:text-white hover:border-[#2effff]'
            }`}
          >
            <tab.icon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Code Viewer Container */}
      <div className="rounded-2xl bg-[#080611] border border-[#bc13fe]/50 overflow-hidden shadow-[0_0_20px_rgba(188,19,254,0.15)] font-mono text-xs lg:text-sm text-[#2effff]">
        {/* Top bar header for code box */}
        <div className="flex items-center justify-between px-4 py-2.5 lg:px-6 lg:py-3.5 bg-[#120d22] border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="text-[11px] lg:text-xs text-slate-300 font-mono font-semibold uppercase tracking-wider">
              {activeTab === 'svg' ? 'navigation-bar.svg' : activeTab === 'jsx' ? 'NavigationBar.tsx' : activeTab === 'xml' ? 'nav_bar_vector.xml' : activeTab === 'css' ? 'nav-bar.css' : 'prompt-block.txt'}
            </span>
          </div>

          <button
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 lg:px-4 lg:py-2 rounded-lg bg-[#bc13fe] text-white hover:bg-[#a855f7] transition-all cursor-pointer text-xs lg:text-sm font-bold shadow-[0_0_10px_#bc13fe] shrink-0 whitespace-nowrap tracking-normal leading-none"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-white shrink-0" />
                <span className="leading-none">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 lg:w-4 lg:h-4 shrink-0" />
                <span className="leading-none">Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Code Output Area */}
        <div className="p-4 lg:p-6">
          <pre className="max-h-64 lg:max-h-80 overflow-auto leading-relaxed whitespace-pre custom-scrollbar text-xs lg:text-sm">
            {getCode()}
          </pre>
        </div>
      </div>
    </div>
  );
};
