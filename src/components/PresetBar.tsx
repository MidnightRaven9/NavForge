import React, { useState, useEffect } from 'react';
import { NavThemeConfig, SavedPreset } from '../types';
import { PRESETS } from '../data/presets';
import { Bookmark, Sparkles, Plus, Trash2, Check, Cloud } from 'lucide-react';
import { auth, db } from '../firebase';
import { useAuthState } from 'react-firebase-hooks/auth';
import { collection, doc, setDoc, deleteDoc, onSnapshot, query, where } from 'firebase/firestore';

interface PresetBarProps {
  currentConfig: NavThemeConfig;
  onSelectConfig: (config: NavThemeConfig) => void;
}

export const PresetBar: React.FC<PresetBarProps> = ({
  currentConfig,
  onSelectConfig,
}) => {
  const [user] = useAuthState(auth);
  const [savedPresets, setSavedPresets] = useState<SavedPreset[]>([]);
  const [savedName, setSavedName] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Load presets from Firestore when user is logged in, else localStorage
  useEffect(() => {
    if (user) {
      const q = query(collection(db, 'presets'), where('userId', '==', user.uid));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const presets: SavedPreset[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          presets.push({
            id: docSnap.id,
            timestamp: data.createdAt ? new Date(data.createdAt).getTime() : Date.now(),
            config: data.config,
          });
        });
        setSavedPresets(presets);
      }, (err) => {
        console.error('Firestore presets fetch failed:', err);
      });
      return () => unsubscribe();
    } else {
      try {
        const stored = localStorage.getItem('navforge_saved_presets');
        if (stored) {
          setSavedPresets(JSON.parse(stored));
        }
      } catch (e) {
        console.error('Failed to load saved presets:', e);
      }
    }
  }, [user]);

  const handleSaveCurrent = async () => {
    if (!savedName.trim()) return;
    const id = `preset-${Date.now()}`;
    const newConfig: NavThemeConfig = {
      ...currentConfig,
      name: savedName.trim(),
    };

    if (user) {
      try {
        await setDoc(doc(db, 'presets', id), {
          id,
          userId: user.uid,
          name: savedName.trim(),
          config: newConfig,
          createdAt: new Date().toISOString(),
        });
      } catch (err) {
        console.error('Failed to save preset to Firestore:', err);
      }
    } else {
      const newPreset: SavedPreset = {
        id,
        timestamp: Date.now(),
        config: newConfig,
      };
      const updated = [newPreset, ...savedPresets];
      setSavedPresets(updated);
      try {
        localStorage.setItem('navforge_saved_presets', JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save preset to localStorage:', e);
      }
    }
    setSavedName('');
  };

  const handleDeletePreset = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (user) {
      try {
        await deleteDoc(doc(db, 'presets', id));
      } catch (err) {
        console.error('Failed to delete preset from Firestore:', err);
      }
    } else {
      const filtered = savedPresets.filter(p => p.id !== id);
      setSavedPresets(filtered);
      try {
        localStorage.setItem('navforge_saved_presets', JSON.stringify(filtered));
      } catch (err) {
        console.error('Failed to delete preset from localStorage:', err);
      }
    }
  };

  const handleSelect = (config: NavThemeConfig, id: string) => {
    onSelectConfig(config);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div id="presets" className="w-full space-y-5 my-6 sm:my-8 p-4 sm:p-6 lg:p-8 rounded-3xl bg-[#0f0b1a]/90 border border-[#a855f7]/30 shadow-[0_0_30px_rgba(168,85,247,0.1)] backdrop-blur-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h3 className="text-base sm:text-lg lg:text-xl font-bold text-white flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 lg:w-6 lg:h-6 text-[#bc13fe] animate-pulse" />
            <span>Theme Presets</span>
            {user && (
              <span className="text-[10px] lg:text-xs px-2 py-0.5 lg:px-2.5 lg:py-1 rounded-full bg-[#2effff]/10 text-[#2effff] border border-[#2effff]/30 font-mono font-semibold flex items-center gap-1">
                <Cloud className="w-3 h-3 lg:w-3.5 lg:h-3.5" /> Cloud Synced
              </span>
            )}
          </h3>
          <p className="text-[11px] sm:text-xs lg:text-sm text-slate-400 mt-0.5">
            Load production-ready theme presets or save your custom design configurations.
          </p>
        </div>

        {/* Save Custom Preset Form */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
          <input
            type="text"
            placeholder="Preset Name..."
            value={savedName}
            onChange={e => setSavedName(e.target.value)}
            className="w-full sm:w-auto px-3.5 py-2.5 lg:px-4 lg:py-3 rounded-xl bg-[#080611] border border-white/15 text-xs lg:text-sm text-white placeholder-slate-500 font-mono focus:outline-none focus:border-[#bc13fe] min-h-[44px] lg:min-h-[48px]"
          />
          <button
            onClick={handleSaveCurrent}
            disabled={!savedName.trim()}
            className="flex items-center justify-center gap-1.5 px-4 py-2.5 lg:px-6 lg:py-3 rounded-xl bg-gradient-to-r from-[#bc13fe] to-[#8b5cf6] hover:from-[#d8b4fe] hover:to-[#bc13fe] text-xs lg:text-sm font-bold uppercase text-white disabled:opacity-40 cursor-pointer transition-all shadow-[0_0_12px_rgba(188,19,254,0.3)] min-h-[44px] lg:min-h-[48px]"
          >
            <Plus className="w-4 h-4 lg:w-5 lg:h-5" />
            <span>Save</span>
          </button>
        </div>
      </div>

      {/* Default System Presets */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3.5 lg:gap-4">
        {PRESETS.map(preset => {
          const isActive = currentConfig.name === preset.config.name;
          return (
            <button
              key={preset.id}
              onClick={() => handleSelect(preset.config, preset.id)}
              className={`relative p-3.5 sm:p-4 lg:p-5 rounded-2xl border text-left flex flex-col justify-between transition-all cursor-pointer min-h-[110px] lg:min-h-[135px] ${
                isActive
                  ? 'bg-[#bc13fe]/15 border-[#bc13fe] text-white shadow-[0_0_20px_rgba(188,19,254,0.3)] scale-[1.02]'
                  : 'bg-[#080611] border-white/10 text-slate-200 hover:border-[#a855f7] hover:bg-[#120d22]'
              }`}
            >
              <div>
                <span className="inline-block px-2.5 py-0.5 lg:px-3 lg:py-1 rounded-full bg-[#1e1533] text-[10px] lg:text-xs font-semibold text-[#2effff] mb-2.5 border border-[#2effff]/30 uppercase tracking-wide">
                  {preset.tag}
                </span>
                <strong className="block text-xs lg:text-sm font-bold text-white tracking-wide">
                  {preset.name}
                </strong>
                <span className="block text-[11px] lg:text-xs text-slate-400 line-clamp-2 mt-1 leading-snug">
                  {preset.config.description}
                </span>
              </div>

              {/* Visual Swatch Pill */}
              <div className="mt-4 pt-2.5 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div
                    className="w-3.5 h-3.5 lg:w-4 lg:h-4 rounded-full border border-white/30 shadow-sm"
                    style={{ backgroundColor: preset.config.iconColor }}
                  />
                  <div
                    className="w-3.5 h-3.5 lg:w-4 lg:h-4 rounded-full border border-white/30 shadow-sm"
                    style={{ backgroundColor: preset.config.secondaryColor }}
                  />
                </div>
                {copiedId === preset.id && (
                  <span className="text-[10px] lg:text-xs font-mono font-bold text-[#2effff] flex items-center gap-1">
                    <Check className="w-3 h-3 lg:w-3.5 lg:h-3.5" /> Loaded
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Custom Saved Presets Section */}
      {savedPresets.length > 0 && (
        <div className="mt-4 pt-4 border-t border-white/10">
          <div className="text-xs lg:text-sm font-semibold uppercase tracking-wider text-[#2effff] mb-3 flex items-center gap-2">
            <Bookmark className="w-4 h-4 lg:w-5 lg:h-5 text-[#bc13fe]" />
            <span>Saved Presets ({savedPresets.length})</span>
          </div>
          <div className="flex flex-wrap gap-2.5 lg:gap-3">
            {savedPresets.map(preset => (
              <div
                key={preset.id}
                onClick={() => handleSelect(preset.config, preset.id)}
                className="group flex items-center gap-2 px-3.5 py-2 lg:px-4 lg:py-2.5 rounded-xl lg:rounded-2xl bg-[#080611] border border-white/20 text-xs lg:text-sm text-slate-200 hover:border-[#2effff] hover:text-white cursor-pointer transition-all font-mono"
              >
                <div
                  className="w-3 h-3 lg:w-3.5 lg:h-3.5 rounded-full border border-white/30"
                  style={{ backgroundColor: preset.config.iconColor }}
                />
                <span className="font-bold">{preset.config.name}</span>
                <button
                  onClick={e => handleDeletePreset(preset.id, e)}
                  className="text-slate-400 hover:text-rose-400 transition-colors ml-1"
                  title="Delete preset"
                >
                  <Trash2 className="w-3 h-3 lg:w-3.5 lg:h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
