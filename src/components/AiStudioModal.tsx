import { StyleSelector } from './StyleSelector';
import React, { useState } from 'react';
import { NavThemeConfig, PromptBlocks, SynthesizedShape } from '../types';
import { Wand2, Sparkles, Loader2, X, Check, Copy, AlertCircle, RefreshCw } from 'lucide-react';

interface AiStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyTheme: (theme: Partial<NavThemeConfig>) => void;
  currentConfig: NavThemeConfig;
  registerSynthesizedShape: (shape: SynthesizedShape) => void;
}

export const AiStudioModal: React.FC<AiStudioModalProps> = ({
  isOpen,
  onClose,
  onApplyTheme,
  currentConfig,
  registerSynthesizedShape,
}) => {
  const [prompt, setPrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedTheme, setGeneratedTheme] = useState<Partial<NavThemeConfig> | null>(null);
  const [promptBlocks, setPromptBlocks] = useState<PromptBlocks | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGenerate = async (customPrompt?: string) => {
    const textToUse = customPrompt || prompt;
    if (!textToUse.trim()) return;
    const finalPrompt = selectedStyle ? `${textToUse} in the style of ${selectedStyle}` : textToUse;

    setLoading(true);
    setError(null);
    setGeneratedTheme(null);
    setPromptBlocks(null);

    try {
      const res = await fetch('/api/ai/generate-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: finalPrompt }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to generate theme.');
      }

      setGeneratedTheme(data.theme);

      if (
        data.theme.backShape === 'custom-ai' &&
        data.theme.customBackPath &&
        data.theme.customHomePath &&
        data.theme.customRecentsPath
      ) {
        registerSynthesizedShape({
          id: `custom-${Date.now()}`,
          name: data.theme.customShapeName || data.theme.name || textToUse,
          prompt: textToUse,
          customBackPath: data.theme.customBackPath,
          customHomePath: data.theme.customHomePath,
          customRecentsPath: data.theme.customRecentsPath,
          customKeyboardPath: data.theme.customKeyboardPath || 'M6 9L12 15L18 9',
        });
      }

      // Optionally fetch prompt blocks
      const pbRes = await fetch('/api/ai/generate-prompt-blocks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ themeConfig: data.theme }),
      });
      const pbData = await pbRes.json();
      if (pbData.success) {
        setPromptBlocks(pbData.promptBlocks);
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An error occurred while calling the AI Synthesizer.');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = () => {
    if (generatedTheme) {
      if (
        generatedTheme.backShape === 'custom-ai' &&
        generatedTheme.customBackPath &&
        generatedTheme.customHomePath &&
        generatedTheme.customRecentsPath
      ) {
        registerSynthesizedShape({
          id: `custom-${Date.now()}`,
          name: generatedTheme.customShapeName || generatedTheme.name || prompt,
          prompt: prompt,
          customBackPath: generatedTheme.customBackPath,
          customHomePath: generatedTheme.customHomePath,
          customRecentsPath: generatedTheme.customRecentsPath,
        });
      }
      onApplyTheme(generatedTheme);
      onClose();
    }
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#141417] border border-[#bc13fe] p-6 shadow-[0_0_30px_rgba(188,19,254,0.3)] space-y-5">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#2effff]/30 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#bc13fe] text-black font-bold shadow-[0_0_10px_#bc13fe]">
              <Wand2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-syne text-lg font-bold text-white uppercase">AI Shape Synthesizer</h3>
              <p className="text-xs text-[#e0e0e6]/60">
                Describe your desired navigation style and AI will generate custom shapes & colors.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 bg-[#0a0a0c] border border-white/20 text-[#e0e0e6] hover:text-white hover:border-[#2effff] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Inspiration Chips */}
        <div>
          <label className="block text-xs font-mono-code font-bold text-[#2effff] uppercase tracking-wider mb-2">
            AI_SUGGESTIONS
          </label>
          <div className="flex flex-wrap gap-2">
            {[
              'Cyberpunk neon orange & gold with diamond buttons',
              'Minimalist pastel lavender with pill home button',
              'Retro 8-bit green arcade HUD with sharp square lines',
              'Glassmorphic frosted glass with cyan soft ambient glow',
            ].map((qp, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setPrompt(qp);
                  handleGenerate(qp);
                }}
                className="px-3 py-1.5 bg-[#0a0a0c] border border-white/10 text-[#e0e0e6] hover:border-[#2effff] hover:text-white text-xs font-mono-code transition-all cursor-pointer text-left"
              >
                ⚡ {qp}
              </button>
            ))}
          </div>
        </div>

        {/* Input Form */}
        <div className="space-y-2">
          <label className="block text-xs font-mono-code font-bold text-white uppercase">
            CUSTOM_PROMPT_STRING
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <StyleSelector selectedStyle={selectedStyle} onSelectStyle={setSelectedStyle} />
            <input
              type="text"
              placeholder="e.g. Minimalist ceramic white with soft gold ring home button..."
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleGenerate()}
              className="flex-1 bg-[#120d22] border border-white/20 focus:border-[#bc13fe] rounded-xl text-white text-xs px-3.5 py-2.5 outline-none transition-all placeholder:text-slate-500"
            />
            <div className="flex gap-2">
              <button
                onClick={() => handleGenerate()}
                disabled={loading || !prompt.trim()}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#bc13fe] to-[#8b5cf6] hover:from-[#d8b4fe] hover:to-[#bc13fe] text-white font-bold text-xs transition-all cursor-pointer shadow-[0_0_15px_rgba(188,19,254,0.4)] disabled:opacity-40"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Wand2 className="w-4 h-4" />
                )}
                <span>SYNTHESIZE</span>
              </button>
              <button
                onClick={() => handleGenerate()}
                disabled={loading || !prompt.trim()}
                title="Retry with same prompt"
                className="flex items-center justify-center p-2.5 rounded-xl bg-[#171226] border border-[#a855f7]/40 text-[#2effff] hover:bg-[#231a38] hover:border-[#2effff] transition-all cursor-pointer disabled:opacity-40 shadow-[0_0_15px_rgba(46,255,255,0.1)]"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="p-3 bg-rose-950/60 border border-rose-800 text-rose-300 text-xs font-mono-code flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Generated Theme Preview Card */}
        {generatedTheme && (
          <div className="p-4 bg-[#0a0a0c] border border-[#bc13fe] space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <strong className="block text-sm font-bold text-white font-syne uppercase">
                  {generatedTheme.name || 'AI Generated Theme'}
                </strong>
                <p className="text-xs text-[#e0e0e6]/60">{generatedTheme.description}</p>
              </div>
              <button
                onClick={handleApply}
                className="px-4 py-2 bg-[#bc13fe] hover:bg-[#a00ee0] text-black font-mono-code font-bold text-xs uppercase flex items-center gap-1.5 shadow-[2px_2px_0px_#2effff] cursor-pointer transition-all"
              >
                <Check className="w-4 h-4" />
                <span>APPLY SUGGESTION</span>
              </button>
            </div>

            {/* Parameter Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono-code text-[#e0e0e6]">
              <div className="p-2 bg-[#141417] border border-white/10">
                <span className="text-[#e0e0e6]/50 block text-[9px]">BACK_SHAPE</span>
                <span className="text-[#2effff] font-bold">{generatedTheme.backShape}</span>
              </div>
              <div className="p-2 bg-[#141417] border border-white/10">
                <span className="text-[#e0e0e6]/50 block text-[9px]">HOME_SHAPE</span>
                <span className="text-[#2effff] font-bold">{generatedTheme.homeShape}</span>
              </div>
              <div className="p-2 bg-[#141417] border border-white/10">
                <span className="text-[#e0e0e6]/50 block text-[9px]">RECENTS_SHAPE</span>
                <span className="text-[#2effff] font-bold">{generatedTheme.recentsShape}</span>
              </div>
              <div className="p-2 bg-[#141417] border border-white/10 flex items-center gap-2">
                <div
                  className="w-4 h-4 border border-white/30"
                  style={{ backgroundColor: generatedTheme.iconColor }}
                />
                <span className="text-white font-bold">{generatedTheme.iconColor}</span>
              </div>
            </div>
          </div>
        )}

        {/* Prompt Blocks */}
        {promptBlocks && (
          <div className="space-y-3 border-t border-white/10 pt-3">
            <h4 className="text-xs font-mono-code font-bold uppercase tracking-wider text-[#2effff]">
              GENERATED_PROMPT_BUFFERS
            </h4>
            <div className="space-y-2">
              {[
                { title: 'Vector AI / Figma Prompt', key: 'vector', text: promptBlocks.vectorPrompt },
                { title: 'Midjourney / DALL-E Render Prompt', key: 'image', text: promptBlocks.imagePrompt },
                { title: 'LLM App Generator Block', key: 'llm', text: promptBlocks.llmPrompt },
              ].map(block => (
                <div
                  key={block.key}
                  className="p-3 bg-[#0a0a0c] border border-white/10 text-xs text-[#e0e0e6] space-y-1 font-mono-code"
                >
                  <div className="flex items-center justify-between text-[11px] font-bold text-[#2effff]">
                    <span>{block.title}</span>
                    <button
                      onClick={() => handleCopy(block.text, block.key)}
                      className="hover:text-white flex items-center gap-1 cursor-pointer"
                    >
                      {copiedKey === block.key ? (
                        <Check className="w-3 h-3 text-[#2effff]" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </button>
                  </div>
                  <p className="font-mono-code text-[11px] text-[#e0e0e6]/80 leading-relaxed">
                    {block.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
